package com.myapp.dto.residents;

public record CreateResidentReqBody(
        String fullname,
        String phone,
        String aptNumber
) {
}
