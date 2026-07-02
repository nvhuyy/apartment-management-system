package com.myapp.dto.maintenance;

import com.myapp.entity.RepairType;

import java.util.List;

public record NewRepairRequestDto (
    String username,
    RepairType type,
    String description,
    List<Integer> selectedFloors,
    String aptNumber,
    String positionDetail
) {}
