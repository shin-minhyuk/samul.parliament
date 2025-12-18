/**
 * API Client - fetch 기반 HTTP 클라이언트
 * 
 * 기능:
 * - 자동 토큰 첨부
 * - 토큰 만료 시 자동 refresh
 * - 에러 핸들링
 * - JSON 자동 변환
 */

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8080';

// 토큰 관리 유틸리티
export const tokenStorage = {
  getAccessToken: (): string | null => {
    if (typeof window === 'undefined') return null;
    return localStorage.getItem('accessToken');
  },
  
  getRefreshToken: (): string | null => {
    if (typeof window === 'undefined') return null;
    return localStorage.getItem('refreshToken');
  },
  
  setTokens: (accessToken: string, refreshToken: string): void => {
    if (typeof window === 'undefined') return;
    localStorage.setItem('accessToken', accessToken);
    localStorage.setItem('refreshToken', refreshToken);
  },
  
  clearTokens: (): void => {
    if (typeof window === 'undefined') return;
    localStorage.removeItem('accessToken');
    localStorage.removeItem('refreshToken');
  },
};

// API 에러 클래스
export class ApiError extends Error {
  constructor(
    public status: number,
    public statusText: string,
    public data?: unknown
  ) {
    super(`API Error: ${status} ${statusText}`);
    this.name = 'ApiError';
  }
}

// 요청 옵션 타입
interface RequestOptions extends Omit<RequestInit, 'body'> {
  body?: unknown;
  skipAuth?: boolean;
}

// 토큰 갱신 함수
async function refreshAccessToken(): Promise<string | null> {
  const refreshToken = tokenStorage.getRefreshToken();
  
  if (!refreshToken) {
    return null;
  }
  
  try {
    const response = await fetch(`${API_BASE_URL}/api/auth/refresh`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ refreshToken }),
    });
    
    if (!response.ok) {
      tokenStorage.clearTokens();
      return null;
    }
    
    const data = await response.json();
    tokenStorage.setTokens(data.accessToken, data.refreshToken);
    return data.accessToken;
  } catch (error) {
    console.error('Token refresh failed:', error);
    tokenStorage.clearTokens();
    return null;
  }
}

// 기본 fetch 래퍼
async function request<T>(
  endpoint: string,
  options: RequestOptions = {}
): Promise<T> {
  const { body, skipAuth = false, headers: customHeaders, ...restOptions } = options;
  
  // FormData 여부 확인
  const isFormData = body instanceof FormData;
  
  // 헤더 설정 (FormData일 경우 Content-Type 자동 설정되도록 비워둠)
  const headers: HeadersInit = {
    ...(isFormData ? {} : { 'Content-Type': 'application/json' }),
    ...customHeaders,
  };
  
  // 인증 토큰 추가
  if (!skipAuth) {
    const accessToken = tokenStorage.getAccessToken();
    if (accessToken) {
      (headers as Record<string, string>)['Authorization'] = `Bearer ${accessToken}`;
    }
  }
  
  // 요청 설정
  const config: RequestInit = {
    ...restOptions,
    headers,
    // FormData는 그대로, 일반 객체는 JSON.stringify
    body: body ? (isFormData ? body : JSON.stringify(body)) : undefined,
  };
  
  // API 요청
  let response = await fetch(`${API_BASE_URL}${endpoint}`, config);
  
  // 401 에러 시 토큰 갱신 후 재시도
  if (response.status === 401 && !skipAuth) {
    const newAccessToken = await refreshAccessToken();
    
    if (newAccessToken) {
      (headers as Record<string, string>)['Authorization'] = `Bearer ${newAccessToken}`;
      config.headers = headers;
      response = await fetch(`${API_BASE_URL}${endpoint}`, config);
    } else {
      // 토큰 갱신 실패 시 로그아웃 처리
      tokenStorage.clearTokens();
      throw new ApiError(401, 'Unauthorized', { message: '로그인이 필요합니다.' });
    }
  }
  
  // 응답 처리
  if (!response.ok) {
    let errorData;
    try {
      errorData = await response.json();
    } catch {
      errorData = null;
    }
    throw new ApiError(response.status, response.statusText, errorData);
  }
  
  // 204 No Content 처리
  if (response.status === 204) {
    return undefined as T;
  }
  
  return response.json();
}

// HTTP 메서드별 함수
export const api = {
  get: <T>(endpoint: string, options?: RequestOptions): Promise<T> =>
    request<T>(endpoint, { ...options, method: 'GET' }),
    
  post: <T>(endpoint: string, body?: unknown, options?: RequestOptions): Promise<T> =>
    request<T>(endpoint, { ...options, method: 'POST', body }),
    
  put: <T>(endpoint: string, body?: unknown, options?: RequestOptions): Promise<T> =>
    request<T>(endpoint, { ...options, method: 'PUT', body }),
    
  patch: <T>(endpoint: string, body?: unknown, options?: RequestOptions): Promise<T> =>
    request<T>(endpoint, { ...options, method: 'PATCH', body }),
    
  delete: <T>(endpoint: string, options?: RequestOptions): Promise<T> =>
    request<T>(endpoint, { ...options, method: 'DELETE' }),
};

export default api;
