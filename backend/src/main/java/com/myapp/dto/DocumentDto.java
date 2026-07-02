package com.myapp.dto;

import com.myapp.entity.DocumentType;

import java.time.LocalDateTime;

public record DocumentDto(
        Long id,
        String fileName,
        LocalDateTime uploadedAt,
        DocumentType type,
        Boolean verified
) {
}
