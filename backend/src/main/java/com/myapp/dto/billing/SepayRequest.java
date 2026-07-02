package com.myapp.dto.billing;

public record SepayRequest(
        String transactionDate,
        String code,
//        String content,
        Long transferAmount
) {
}
