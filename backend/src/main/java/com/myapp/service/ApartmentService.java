package com.myapp.service;

import com.myapp.dto.*;
import com.myapp.dto.apartments.ApartmentDto;
import com.myapp.dto.apartments.ApartmentInGrid;
import com.myapp.dto.apartments.ApartmentInGridWithFloor;
import com.myapp.dto.apartments.ApartmentListByFloor;
import com.myapp.dto.residents.ResidentDto;
import com.myapp.entity.Apartment;
import com.myapp.entity.ApartmentStatus;
import com.myapp.entity.Resident;
import com.myapp.exception.ResourceNotFoundException;
import com.myapp.repository.ApartmentRepository;
import com.myapp.repository.ResidentRepository;

import jakarta.transaction.Transactional;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import java.util.*;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class ApartmentService {

    private final ApartmentRepository apartmentRepository;
    private final ResidentRepository residentRepository;


    public List<ApartmentListByFloor> getApartmentGroupsByFloor() {

        List<ApartmentInGridWithFloor> list = apartmentRepository.findApartmentInGridWithFloor();

        Map<Integer, List<ApartmentInGrid>> grouped =
                list.stream().collect(Collectors.groupingBy(
                        ApartmentInGridWithFloor::floor,
                        Collectors.mapping(
                                a -> new ApartmentInGrid(
                                        a.number(),
                                        a.status(),
                                        a.residentCount()
                                ),
                                Collectors.toList()
                        )
                ));
        // ko nên response data là map
        return grouped.entrySet().stream()
                .map(e -> new ApartmentListByFloor(e.getKey(), e.getValue()))
                .sorted(Comparator.comparing(ApartmentListByFloor::floor))
                .toList();
    }


    public ApartmentDto getApartmentDetails(String number) {
        Apartment eagerApt = apartmentRepository.findEagerApartmentByNumber(number)
                .orElseThrow(() -> new ResourceNotFoundException("Căn hộ", "mã", number));

        List<ResidentDto> residents = eagerApt.getResidents().stream()
                .map(r -> new ResidentDto(r.getId(), r.getFullname(), r.getPhone(), r.getApartment().getNumber()))
                .toList();

//        Resident eagerOwner = eagerApt.getOwner();
//        ResidentDto owner = eagerOwner != null
//                ? new ResidentDto(eagerOwner.getId(), eagerOwner.getFullName(), eagerOwner.getPhone())
//                : null;

        return new ApartmentDto(
                eagerApt.getNumber(),
                eagerApt.getFloor(),
                eagerApt.getArea(),
                eagerApt.getStatus(),
                residents
        );
    }


//    @Transactional
    public ResBody<Void> removeResidentFromApt(String aptNumber, Long residentId) {

        apartmentRepository.findByNumber(aptNumber)
                .orElseThrow(() -> new ResourceNotFoundException("Căn hộ", "mã", aptNumber));

        Resident resident = residentRepository.findById(residentId)
                .orElseThrow(() -> new ResourceNotFoundException("Cư dân", "mã", residentId));

        if (resident.getApartment() == null ||
                !resident.getApartment().getNumber().equals(aptNumber)) {
            throw new RuntimeException("Resident does not belong to this apartment");
        }

        resident.setApartment(null);

        residentRepository.save(resident);

        return new ResBody<>("Xoá cư dân " + residentId + " khỏi căn hộ " + aptNumber + " thành công", null);
    }


    public List<String> getAllAptNumber() {
        return apartmentRepository.findAllNumbers();
    }


    public ResBody<Void> addResidentToApartment(String aptNumber, Long residentId) {
        Apartment apt = apartmentRepository.findByNumber(aptNumber)
                .orElseThrow(() -> new ResourceNotFoundException("Căn hộ", "mã", aptNumber));
        Resident resident = residentRepository.findById(residentId)
                .orElseThrow(() -> new ResourceNotFoundException("Cư dân", "mã", residentId));

        resident.setApartment(apt);
        residentRepository.save(resident);
        return new ResBody<>(
                "Thêm cư dân vào căn hộ " + aptNumber + " thành công",
                null
        );
    }


    public ResBody<Void> editAptInfo(
            String aptNumber, Integer editFloor, Integer editArea, ApartmentStatus editStatus
    ) {
        Apartment apt = apartmentRepository.findByNumber(aptNumber)
                .orElseThrow(() -> new ResourceNotFoundException("Căn hộ", "mã", aptNumber));
        if (editFloor != null && editFloor != 0) {
            apt.setFloor(editFloor);
        }
        if (editArea != null && editArea != 0) {
            apt.setArea(editArea);
        }
        if (editStatus != null) {
            apt.setStatus(editStatus);
        }
        apartmentRepository.save(apt);
        return new ResBody<>("Cập nhật thông tin căn hộ " + aptNumber + " thành công", null);
    }

//    @Transactional
//    public ResBody<Void> deleteApt(String aptNumber) {
//        Apartment apt = apartmentRepository.findByNumber(aptNumber)
//                .orElseThrow(() -> new ResourceNotFoundException("Căn hộ", "mã", aptNumber));
//        for (Resident resident : apt.getResidents()) {
//            resident.setApartment(null);
//        }
//        apartmentRepository.delete(apt);
//        return new ResBody<>("Xoá căn hộ " + aptNumber + " thành công", null);
//    }
}
