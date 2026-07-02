package com.myapp.utils;

import org.springframework.http.ResponseCookie;
import org.springframework.stereotype.Component;

@Component
public class CookieUtil {  // tránh tạo cookie trực tiếp trong controller

    public ResponseCookie buildRefreshTokenCookie(
            String refreshToken,
            long maxAgeSeconds
    ) {
        return ResponseCookie.from("refreshToken", refreshToken)
                .httpOnly(true)
                .secure(true)
                .path("/")
                .maxAge(maxAgeSeconds)
                .sameSite("Strict")
                .build();
    }
}