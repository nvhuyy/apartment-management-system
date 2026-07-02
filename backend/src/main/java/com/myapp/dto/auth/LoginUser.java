package com.myapp.dto.auth;

import com.myapp.entity.Role;

public record LoginUser(
        String username,
        Role role,   // springboot tự convert enum -> EnumType.STRING trong json body của res
        String avatar
) {}
