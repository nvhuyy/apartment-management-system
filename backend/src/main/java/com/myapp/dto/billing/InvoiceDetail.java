package com.myapp.dto.billing;

import java.time.LocalDateTime;
import java.util.List;

public record InvoiceDetail(
        LocalDateTime paidAt,
        List<InvoiceItemDto> items
) {
}
