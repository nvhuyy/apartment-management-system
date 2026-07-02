package com.myapp.dto;

public record PieSliceDto(
        String name,
        Long value  // dùng Long vì hàm COUNT() trong JPQL
) {
}
