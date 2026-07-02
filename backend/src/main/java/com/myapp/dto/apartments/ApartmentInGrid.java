package com.myapp.dto.apartments;

import com.myapp.entity.ApartmentStatus;

public record ApartmentInGrid(
        String number,
        ApartmentStatus status,
        Long residentCount
) {}
