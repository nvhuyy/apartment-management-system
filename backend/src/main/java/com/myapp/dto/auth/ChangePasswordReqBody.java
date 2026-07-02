package com.myapp.dto.auth;

public record ChangePasswordReqBody(
        String username,
        String currentPassword,
        String newPassword
) {}
