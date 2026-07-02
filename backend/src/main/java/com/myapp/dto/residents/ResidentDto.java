package com.myapp.dto.residents;

public record ResidentDto(
    Long id,
    String fullname,
    String phone,
    String aptNumber
) {}
