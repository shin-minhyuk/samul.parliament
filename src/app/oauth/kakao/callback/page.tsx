"use client";

import { useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8080";

export default function KakaoCallbackPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const handleCallback = async () => {
      const code = searchParams.get("code");
      const state = searchParams.get("state");
      const errorParam = searchParams.get("error");

      if (errorParam) {
        setError("카카오 로그인이 취소되었습니다.");
        setTimeout(() => router.push("/"), 2000);
        return;
      }

      if (!code) {
        setError("인증 코드가 없습니다.");
        setTimeout(() => router.push("/"), 2000);
        return;
      }

      try {
        // 백엔드 서버로 카카오 인증 코드 전달
        const response = await fetch(
          `${API_BASE_URL}/api/auth/login/kakao?code=${code}`,
          {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            credentials: "include",
          },
        );

        if (!response.ok) {
          throw new Error("로그인 실패");
        }

        // 로그인 성공 후 리다이렉트
        const redirectPath = state ? decodeURIComponent(state) : "/";
        router.push(redirectPath);
      } catch (err) {
        console.error("카카오 로그인 에러:", err);
        setError("로그인 처리 중 오류가 발생했습니다.");
        setTimeout(() => router.push("/"), 3000);
      }
    };

    handleCallback();
  }, [searchParams, router]);

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        minHeight: "100vh",
        gap: "16px",
      }}
    >
      {error ? (
        <>
          <p style={{ color: "#e53e3e", fontSize: "16px" }}>{error}</p>
          <p style={{ color: "#718096", fontSize: "14px" }}>
            잠시 후 메인 페이지로 이동합니다...
          </p>
        </>
      ) : (
        <>
          <div
            style={{
              width: "40px",
              height: "40px",
              border: "3px solid #FEE500",
              borderTopColor: "transparent",
              borderRadius: "50%",
              animation: "spin 1s linear infinite",
            }}
          />
          <p style={{ color: "#4a5568", fontSize: "16px" }}>
            카카오 로그인 처리 중...
          </p>
          <style jsx>{`
            @keyframes spin {
              to {
                transform: rotate(360deg);
              }
            }
          `}</style>
        </>
      )}
    </div>
  );
}
