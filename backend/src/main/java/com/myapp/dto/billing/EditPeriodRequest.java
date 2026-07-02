package com.myapp.dto.billing;

import java.time.LocalDateTime;

public record EditPeriodRequest(
        String title,
        LocalDateTime deadline
) {
}
