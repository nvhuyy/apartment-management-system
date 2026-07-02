package com.myapp.dto.billing;

import com.myapp.entity.CalculationMethod;

import java.time.LocalDateTime;

public record FeeTypeDto(
        Long id,
        CalculationMethod calcMethod,
        String code,
        String displayName,
        String unitName,
        LocalDateTime updatedAt
) {
}
