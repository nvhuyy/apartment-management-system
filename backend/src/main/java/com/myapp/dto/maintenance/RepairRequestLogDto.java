package com.myapp.dto.maintenance;

import com.myapp.entity.RepairRequestStatus;

public record RepairRequestLogDto(
        Long id,
        RepairRequestStatus oldStatus,
        RepairRequestStatus newStatus,
        String note,
        String createdAt
) {
}
