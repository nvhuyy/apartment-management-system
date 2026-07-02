package com.myapp.dto.residents;

public record UpdateResidentReqBody(
        Long residentId,
        String editedFullname,
        String editedPhone,
        String editedAptNumber
) {
}
