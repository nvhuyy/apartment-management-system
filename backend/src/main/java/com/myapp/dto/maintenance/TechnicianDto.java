package com.myapp.dto.maintenance;

import com.myapp.entity.RepairType;

public record TechnicianDto(
        Long id,
        String fullname,
        RepairType specialty,
        String phone
) {
}
