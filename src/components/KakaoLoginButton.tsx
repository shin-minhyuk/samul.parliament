"use client";

import Image from "next/image";

interface KakaoLoginButtonProps {
  redirectPath?: string;
  size?: "small" | "medium";
}

export default function KakaoLoginButton({
  redirectPath = "/",
  size = "medium",
}: KakaoLoginButtonProps) {
  const handleKakaoLogin = () => {
    const kakaoClientId = process.env.NEXT_PUBLIC_KAKAO_CLIENT_ID;
    const redirectUri = `${window.location.origin}/oauth/kakao/callback`;
    const state = encodeURIComponent(redirectPath);

    const kakaoAuthUrl = `https://kauth.kakao.com/oauth/authorize?client_id=${kakaoClientId}&redirect_uri=${encodeURIComponent(redirectUri)}&response_type=code&state=${state}`;

    window.location.href = kakaoAuthUrl;
  };

  const isSmall = size === "small";

  return (
    <button
      onClick={handleKakaoLogin}
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        width: isSmall ? "auto" : "100%",
        maxWidth: isSmall ? "none" : "300px",
        height: isSmall ? "36px" : "45px",
        backgroundColor: "#FEE500",
        borderRadius: isSmall ? "4px" : "6px",
        border: "none",
        cursor: "pointer",
        gap: isSmall ? "6px" : "8px",
        padding: isSmall ? "0 10px" : "0 14px",
      }}
    >
      <Image
        src="/images/ico_kakao_logo.png"
        alt="카카오 로고"
        width={isSmall ? 16 : 18}
        height={isSmall ? 16 : 18}
      />
      <span
        style={{
          color: "rgba(0, 0, 0, 0.85)",
          fontSize: isSmall ? "13px" : "15px",
          fontWeight: 500,
          fontFamily:
            "-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif",
          whiteSpace: "nowrap",
        }}
      >
        {isSmall ? "로그인" : "카카오 로그인"}
      </span>
    </button>
  );
}
