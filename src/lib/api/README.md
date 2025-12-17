# API 클라이언트 사용 가이드

## 📁 파일 구조

```
src/lib/api/
├── index.ts      # 모듈 엔트리 포인트
├── client.ts     # 핵심 API 클라이언트 (fetch 래퍼)
├── auth.ts       # 인증 관련 API
└── README.md     # 이 문서
```

---

## 🔧 환경 설정

`.env` 파일에 API 서버 URL 추가:

```env
NEXT_PUBLIC_API_URL=http://localhost:8080
```

---

## 📖 기본 사용법

### Import

```typescript
import { api, authApi, tokenStorage, ApiError } from '@/lib/api';
```

### HTTP 메서드

```typescript
// GET 요청
const users = await api.get<User[]>('/api/users');

// POST 요청
const newUser = await api.post<User>('/api/users', { name: '홍길동', email: 'hong@example.com' });

// PUT 요청
const updated = await api.put<User>('/api/users/1', { name: '김철수' });

// PATCH 요청
const patched = await api.patch<User>('/api/users/1', { name: '이영희' });

// DELETE 요청
await api.delete('/api/users/1');
```

---

## 🔐 인증 API

### OAuth 로그인

```typescript
// 카카오 로그인 예시
const user = await authApi.oauthLogin('kakao', authorizationCode);
// 토큰은 자동으로 localStorage에 저장됨
```

### 로그아웃

```typescript
await authApi.logout();
// 서버에 로그아웃 요청 + localStorage 토큰 삭제
```

### 토큰 갱신

```typescript
const newTokens = await authApi.refresh();
```

### 로그인 상태 확인

```typescript
if (authApi.isLoggedIn()) {
  // 로그인 상태
}
```

---

## 📤 FormData 전송 (파일 업로드)

```typescript
const formData = new FormData();
formData.append('file', fileInput.files[0]);
formData.append('title', '이미지 제목');

const result = await api.post<UploadResult>('/api/upload', formData);
// Content-Type은 자동으로 multipart/form-data로 설정됨
```

---

## ⚙️ 옵션

### skipAuth - 인증 토큰 미첨부

로그인 없이 호출할 수 있는 API에 사용:

```typescript
// body 없이 옵션만 전달
const data = await api.get('/api/public', { skipAuth: true });

// body와 옵션 함께 전달
const result = await api.post('/api/auth/login', loginData, { skipAuth: true });

// ⚠️ body가 없고 옵션만 있을 때는 undefined 명시 필요
const result = await api.post('/api/auth/login/kakao?code=xxx', undefined, { skipAuth: true });
```

### 커스텀 헤더

```typescript
const data = await api.get('/api/data', {
  headers: {
    'X-Custom-Header': 'custom-value',
  },
});
```

---

## ❌ 에러 핸들링

### ApiError 클래스

```typescript
import { ApiError } from '@/lib/api';

try {
  const data = await api.get('/api/users');
} catch (error) {
  if (error instanceof ApiError) {
    console.log(error.status);     // 404
    console.log(error.statusText); // "Not Found"
    console.log(error.data);       // 서버가 반환한 에러 데이터
    
    if (error.status === 404) {
      // 리소스 없음 처리
    } else if (error.status === 403) {
      // 권한 없음 처리
    }
  }
}
```

### 자동 토큰 갱신

- 401 에러 발생 시 자동으로 토큰 갱신 시도
- 갱신 성공 → 원래 요청 재시도
- 갱신 실패 → 토큰 삭제 + ApiError 발생

---

## 🆕 새 API 파일 추가 방법

### 1. 새 파일 생성

`src/lib/api/userApi.ts`:

```typescript
import { api } from './client';

// 타입 정의
export interface User {
  id: number;
  email: string;
  nickname: string;
}

export interface CreateUserRequest {
  email: string;
  nickname: string;
}

// API 함수들
export const userApi = {
  // 사용자 목록 조회
  getUsers: (): Promise<User[]> => 
    api.get('/api/users'),

  // 사용자 상세 조회
  getUser: (id: number): Promise<User> => 
    api.get(`/api/users/${id}`),

  // 사용자 생성
  createUser: (data: CreateUserRequest): Promise<User> => 
    api.post('/api/users', data),

  // 사용자 수정
  updateUser: (id: number, data: Partial<CreateUserRequest>): Promise<User> => 
    api.put(`/api/users/${id}`, data),

  // 사용자 삭제
  deleteUser: (id: number): Promise<void> => 
    api.delete(`/api/users/${id}`),
};

export default userApi;
```

### 2. index.ts에서 export 추가

```typescript
// src/lib/api/index.ts
export { api, tokenStorage, ApiError } from './client';
export { authApi } from './auth';
export { userApi } from './userApi';  // 추가
```

### 3. 사용

```typescript
import { userApi } from '@/lib/api';

const users = await userApi.getUsers();
const user = await userApi.createUser({ email: 'test@test.com', nickname: '테스트' });
```

---

## 🗂️ 토큰 관리

### tokenStorage 직접 사용

```typescript
import { tokenStorage } from '@/lib/api';

// 토큰 가져오기
const accessToken = tokenStorage.getAccessToken();
const refreshToken = tokenStorage.getRefreshToken();

// 토큰 저장
tokenStorage.setTokens('access-token', 'refresh-token');

// 토큰 삭제 (로그아웃)
tokenStorage.clearTokens();
```

### localStorage 키

| 키 | 설명 |
|---|---|
| `accessToken` | JWT Access Token |
| `refreshToken` | JWT Refresh Token |

---

## 🔍 디버깅 팁

### 네트워크 요청 확인

브라우저 개발자 도구 > Network 탭에서 확인

### 토큰 확인

```javascript
// 브라우저 콘솔에서
localStorage.getItem('accessToken')
localStorage.getItem('refreshToken')
```

### API 베이스 URL 확인

```javascript
// 브라우저 콘솔에서
process.env.NEXT_PUBLIC_API_URL
```
