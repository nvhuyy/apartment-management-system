package com.myapp.dto.auth;

public record LoginReqBody(
        String username,
        String password
) {}
