package com.myapp.dto.apartments;

import com.myapp.dto.residents.ResidentDto;
import com.myapp.entity.ApartmentStatus;

import java.util.List;

public record ApartmentDto(
        String number,
        Integer floor,
        Integer area,
        ApartmentStatus status,
        List<ResidentDto> residents
) {}
