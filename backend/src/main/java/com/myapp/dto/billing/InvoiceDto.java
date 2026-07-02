package com.myapp.dto.billing;

import com.myapp.entity.InvoiceStatus;

public record InvoiceDto(
        Long id,
        String aptNumber,
        String periodTitle,
        InvoiceStatus status,
        String qrLink,
        Long totalFee,
        String note
) {
}
