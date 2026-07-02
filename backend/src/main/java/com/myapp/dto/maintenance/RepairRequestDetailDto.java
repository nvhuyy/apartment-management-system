package com.myapp.dto.maintenance;

import com.myapp.entity.RepairRequestStatus;
import com.myapp.entity.RepairType;

import java.util.List;

public record RepairRequestDetailDto(
        Long id,
        RepairType type,
        RepairRequestStatus currentStatus,
        List<Integer> floors,
        String creatorAccName,
        List<TechnicianDto> technicians,
        String description,
        String aptNumber,
        String positionDetail,
        Double repairCost,
        List<RepairRequestLogDto> logs
) {
}
