package com.myapp.dto.auth;

import com.myapp.entity.Role;

public record LoginResponse(
        String accessToken,
//        String refreshToken,
        String username,
        Role role
) {
}
