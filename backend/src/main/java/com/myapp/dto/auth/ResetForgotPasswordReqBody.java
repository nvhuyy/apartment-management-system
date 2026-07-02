package com.myapp.dto.auth;

public record ResetForgotPasswordReqBody(
        String username,
        String email,
        String otp,
        String newPassword
) {}
