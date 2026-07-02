package com.myapp.dto.apartments;

import com.myapp.entity.ApartmentStatus;

public record EditApartmentRequest(
        Integer editFloor,
        Integer editArea,
        ApartmentStatus editStatus
) {}
