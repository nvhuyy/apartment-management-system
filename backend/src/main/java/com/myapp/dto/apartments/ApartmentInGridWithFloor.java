package com.myapp.dto.apartments;

import com.myapp.entity.ApartmentStatus;

public record ApartmentInGridWithFloor(
        Integer floor,
        String number,
        ApartmentStatus status,
        Long residentCount
) {}
