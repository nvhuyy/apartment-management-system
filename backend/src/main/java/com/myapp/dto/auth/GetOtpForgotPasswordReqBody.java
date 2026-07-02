package com.myapp.dto.auth;

public record GetOtpForgotPasswordReqBody(
        String username,
        String email
) {}
