package com.myapp.dto.billing;

import java.time.LocalDateTime;
import java.util.List;

public record BillingPeriodDto(
        Long id,
        String title,
        Integer invoiceCount,
        LocalDateTime deadline,
        Integer notifyCount,
        LocalDateTime createdAt,
        List<FeeExcelDto> feeExcels
) {
}
