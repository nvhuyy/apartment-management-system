package com.myapp.dto.apartments;

public record RemoveResidentFromAptReqBody(
        String number,
        Long resident_id
) {}
