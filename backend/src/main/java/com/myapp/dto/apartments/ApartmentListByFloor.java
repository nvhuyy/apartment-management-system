package com.myapp.dto.apartments;

import java.util.List;

public record ApartmentListByFloor(
        Integer floor,
        List<ApartmentInGrid> apartments
) {}
