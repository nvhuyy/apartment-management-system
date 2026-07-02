package com.myapp.entity;

import com.fasterxml.jackson.annotation.JsonCreator;

public enum ApartmentStatus {
    VACANT,
    RENTED,
    SOLD,
    MAINTENANCE;

    @JsonCreator
    public static ApartmentStatus from(String value) {
        if (value == null || value.isBlank()) return null; // hoặc giá trị default
        return ApartmentStatus.valueOf(value.toUpperCase());
    }
}
