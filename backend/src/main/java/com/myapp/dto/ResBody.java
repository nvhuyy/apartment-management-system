package com.myapp.dto;

public record ResBody<T>(
        String message,
        T data
) {}
