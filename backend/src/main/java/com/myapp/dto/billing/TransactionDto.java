package com.myapp.dto.billing;

import com.myapp.entity.PayMethod;

import java.time.LocalDateTime;

public record TransactionDto(
        Long id,
        Long invoiceId,
        PayMethod method,
        Long moneyAmount,
        String note,
//        String senderName,
//        String senderContent,
//        String transactionCode,
        LocalDateTime paidAt
) {
}
