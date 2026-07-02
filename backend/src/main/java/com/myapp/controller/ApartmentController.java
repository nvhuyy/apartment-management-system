package com.myapp.controller;

import com.myapp.dto.*;
import com.myapp.dto.apartments.ApartmentDto;
import com.myapp.dto.apartments.ApartmentListByFloor;
import com.myapp.dto.apartments.EditApartmentRequest;
import com.myapp.dto.apartments.RemoveResidentFromAptReqBody;
import com.myapp.service.ApartmentService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequiredArgsConstructor
@RequestMapping("/api/apartments")
public class ApartmentController {

    private final ApartmentService aptService;

    @GetMapping("/groups-by-floor")
    public ResponseEntity<List<ApartmentListByFloor>> getGroupsByFloor() {
        List<ApartmentListByFloor> data = aptService.getApartmentGroupsByFloor();
        return ResponseEntity.ok(data);
    }

    @GetMapping("/apt-details")
    public ResponseEntity<ApartmentDto> getAptDetails(@RequestParam String number) {
        ApartmentDto data = aptService.getApartmentDetails(number);
        return ResponseEntity.ok(data);
    }

    @PostMapping("/remove-resident-from-apt")
    public ResponseEntity<ResBody<Void>> removeResidentFromApt(@RequestBody RemoveResidentFromAptReqBody reqBody) {
        return ResponseEntity.ok(aptService.removeResidentFromApt(reqBody.number(), reqBody.resident_id()));
    }

    @PostMapping("/{aptNumber}/residents")
    public ResponseEntity<ResBody<Void>> addResidentIntoApt(
            @PathVariable String aptNumber,
            @RequestBody Map<String, Long> body // dto đơn giản thì dùg tạm Map
    ) {
        return ResponseEntity.ok(aptService.addResidentToApartment(aptNumber, body.get("residentId")));
    }

    @GetMapping("/all-apt-number")
    public ResponseEntity<List<String>> getAllAptNumber() {
        List<String> data = aptService.getAllAptNumber();
        return ResponseEntity.ok(data);
    }

    @PatchMapping("/{aptNumber}")
    public ResponseEntity<ResBody<Void>> editAptInfo(
            @PathVariable String aptNumber,
            @RequestBody EditApartmentRequest request) {

        System.out.println("CONTROLLER: editAptInfo");
        return ResponseEntity.ok(
                aptService.editAptInfo(
                        aptNumber,
                        request.editFloor(),
                        request.editArea(),
                        request.editStatus()
                )
        );
    }

//    @DeleteMapping("/{aptNumber}")
//    public ResponseEntity<ResBody<Void>> deleteApt(@PathVariable String aptNumber) {
//        return ResponseEntity.ok(aptService.deleteApt(aptNumber));
//    }
}
