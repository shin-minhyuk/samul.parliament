/**
 * 인증 관련 API
 */

import { api, tokenStorage } from './client';

// 로그인 응답 타입
export interface LoginResponse {
  id: number;
  email: string;
  nickname: string;
  profileImage: string | null;
  provider: string;
  accessToken: string;
  refreshToken: string;
}

// 인증 API
export const authApi = {
  /**
   * OAuth 로그인
   * @param provider - OAuth 제공자 (kakao, google 등)
   * @param code - OAuth 인증 코드
   */
  oauthLogin: async (provider: string, code: string): Promise<LoginResponse> => {
    const response = await api.post<LoginResponse>(
      `/api/auth/login/${provider}?code=${encodeURIComponent(code)}`,
      undefined,
      { skipAuth: true }
    );
    
    // 토큰 저장
    tokenStorage.setTokens(response.accessToken, response.refreshToken);
    
    return response;
  },
  
  /**
   * 로그아웃
   */
  logout: async (): Promise<void> => {
    try {
      await api.post('/api/auth/logout');
    } finally {
      // 요청 성공/실패 관계없이 토큰 삭제
      tokenStorage.clearTokens();
    }
  },
  
  /**
   * 토큰 갱신
   */
  refresh: async (): Promise<LoginResponse> => {
    const refreshToken = tokenStorage.getRefreshToken();
    
    if (!refreshToken) {
      throw new Error('No refresh token available');
    }
    
    const response = await api.post<LoginResponse>(
      '/api/auth/refresh',
      { refreshToken },
      { skipAuth: true }
    );
    
    tokenStorage.setTokens(response.accessToken, response.refreshToken);
    
    return response;
  },
  
  /**
   * 현재 로그인 상태 확인
   */
  isLoggedIn: (): boolean => {
    return !!tokenStorage.getAccessToken();
  },
};

export default authApi;
