package com.myapp.dto.billing;

public record InvoiceItemDto(
        String typeName,
        String typeUnitName,
        Integer quantity,
        Long moneyAmount
) {
}
