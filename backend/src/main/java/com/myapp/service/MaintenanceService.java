package com.myapp.service;

import com.myapp.dto.PieSliceDto;
import com.myapp.dto.ResBody;
import com.myapp.dto.maintenance.*;
import com.myapp.entity.*;
import com.myapp.exception.ResourceNotFoundException;
import com.myapp.repository.*;

import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.ArrayList;
import java.util.List;

@Service
@RequiredArgsConstructor
public class MaintenanceService {

    private final AccountRepository accountRepository;
    private final ApartmentRepository aptRepository;
    private final RepairRequestRepository repairRequestRepository;
    private final RepairRequestLogRepository repairRequestLogRepository;
    private final TechnicianRepository technicianRepository;
    private final ResidentRepository residentRepository;

    public ResBody<Void> createRequest(NewRepairRequestDto data) {
        Account createdBy = accountRepository.findByUsername(data.username())
                .orElseThrow(() -> new ResourceNotFoundException("Tài khoản", "tên", data.username()));
        RepairRequest req = RepairRequest.builder()
                .createdBy(createdBy)
                .description(data.description())
                .type(data.type())
                .floors(data.selectedFloors())
                .currentStatus(RepairRequestStatus.PENDING)
                .build();
        if (data.aptNumber() != null) {
            Apartment apt = aptRepository.findByNumber(data.aptNumber()).orElseThrow(() -> new ResourceNotFoundException("Căn hộ", "mã", data.aptNumber()));
            req.setApartment(apt);
        }
        if (!data.positionDetail().isEmpty()) {
            req.setPositionDetail(data.positionDetail());
        }
        repairRequestRepository.save(req);
        RepairRequestLog log = RepairRequestLog.builder()
                .repairRequest(req)
                .newStatus(RepairRequestStatus.PENDING)
                .build();
        repairRequestLogRepository.save(log);
        return new ResBody<>("Tạo mới yêu cầu sửa chữa thành công", null);
    }


    public Page<RepairRequestInListDto> getRequestPage(Integer pageIndex, Integer pageSize) {
        Pageable pageable = PageRequest.of(pageIndex, pageSize);
        Page<RepairRequest> page = repairRequestRepository.getRequestPage(pageable);
        return page.map(rr -> new RepairRequestInListDto(
                rr.getId(),
                rr.getType(),
                rr.getCurrentStatus(),
                rr.getFloors(),
                rr.getCreatedBy().getUsername(),
                rr.getTechnicians()
                        .stream()
                        .map(this::mapTechnicianToDto)
                        .toList()
        ));
    }


    public Page<RepairRequestInListDto> getRequestPageOfResident(String username, Integer pageIndex, Integer pageSize) {

        Account acc = accountRepository.findByUsername(username)
                .orElseThrow(() -> new ResourceNotFoundException("Tài khoản", "tên", username));

        Pageable pageable = PageRequest.of(pageIndex, pageSize, Sort.by("createdAt").descending());
        Page<RepairRequest> page = repairRequestRepository.getRequestPageOfResident(acc, pageable);
        return page.map(rr -> new RepairRequestInListDto(
                rr.getId(),
                rr.getType(),
                rr.getCurrentStatus(),
                rr.getFloors(),
                rr.getCreatedBy().getUsername(),
                rr.getTechnicians()
                        .stream()
                        .map(this::mapTechnicianToDto)
                        .toList()
        ));
    }


    public RepairRequestDetailDto getRequestDetail(Long requestId) {

        RepairRequest request = repairRequestRepository.findById(requestId)
                .orElseThrow(() -> new ResourceNotFoundException("Yêu cầu sửa chữa", "mã", requestId));

        return new RepairRequestDetailDto(
                request.getId(),
                request.getType(),
                request.getCurrentStatus(),
                request.getFloors(),
                request.getCreatedBy() != null
                        ? request.getCreatedBy().getUsername()
                        : null,
                request.getTechnicians()
                        .stream()
                        .map(this::mapTechnicianToDto)
                        .toList(),
                request.getDescription(),
                request.getApartment() != null
                        ? request.getApartment().getNumber()
                        : null,
                request.getPositionDetail(),
                request.getRepairCost(),
                request.getLogs()
                        .stream()
                        .map(this::mapLogToDto)
                        .toList()
        );
    }

    private RepairRequestLogDto mapLogToDto(RepairRequestLog log) {

        return new RepairRequestLogDto(
                log.getId(),
                log.getOldStatus(),
                log.getNewStatus(),
                log.getNote(),
                log.getCreatedAt().toString()
        );
    }

    private TechnicianDto mapTechnicianToDto(Technician technician) {
        return new TechnicianDto(
                technician.getId(),
                technician.getFullname(),
                technician.getSpecialty(),
                technician.getPhone());
    }


    public List<PieSliceDto> getRequestCountGroupByType() {
        return repairRequestRepository.countRequestsGroupByType();
    }


    public List<TechnicianDto> getTechnicians() {
        List<Technician> rawList = technicianRepository.findAll();
        return rawList.stream()
                .map(this::mapTechnicianToDto)
                .toList();
    }


    @Transactional
    public ResBody<List<TechnicianDto>> addTechnicianIntoRequest(Long reqId, Long technicianId) {
        RepairRequest rr = repairRequestRepository.findById(reqId).orElseThrow(() -> new ResourceNotFoundException("Yêu cầu sửa chữa", "ID", reqId));
        Technician technician = technicianRepository.findById(technicianId).orElseThrow(() -> new ResourceNotFoundException("Kỹ thuật viên", "ID", technicianId));

        if (rr.getTechnicians() == null) {
            rr.setTechnicians(new ArrayList<>());
        }

        boolean alreadyAssigned = rr.getTechnicians()
                .stream()
                .anyMatch(t -> t.getId().equals(technicianId));
        if (!alreadyAssigned) {
            rr.getTechnicians().add(technician);
            if (rr.getCurrentStatus() == RepairRequestStatus.PENDING) {
                rr.setCurrentStatus(RepairRequestStatus.ASSIGNED);
                repairRequestLogRepository.save(
                        RepairRequestLog.builder()
                                .repairRequest(rr)
                                .oldStatus(RepairRequestStatus.PENDING)
                                .newStatus(RepairRequestStatus.ASSIGNED)
                                .build()
                );
            }
        }
        repairRequestRepository.save(rr);

        List<TechnicianDto> result = rr.getTechnicians()
                .stream()
                .map(this::mapTechnicianToDto)
                .toList();

        return new ResBody<>("Thêm kỹ thuật viên thành công", result);
    }


    @Transactional
    public ResBody<List<TechnicianDto>> removeTechnicianFromRequest(Long reqId, Long technicianId) {

        RepairRequest rr = repairRequestRepository.findById(reqId)
                .orElseThrow(() -> new ResourceNotFoundException("Yêu cầu sửa chữa", "ID", reqId));

        Technician technician = technicianRepository.findById(technicianId)
                .orElseThrow(() -> new ResourceNotFoundException("Kỹ thuật viên", "ID", technicianId));

        if (rr.getTechnicians() != null) {
            rr.getTechnicians().removeIf(t -> t.getId().equals(technician.getId()));
            if (rr.getTechnicians().isEmpty()) {
                rr.setCurrentStatus(RepairRequestStatus.PENDING);
                repairRequestLogRepository.save(
                        RepairRequestLog.builder()
                                .repairRequest(rr)
                                .oldStatus(RepairRequestStatus.ASSIGNED)
                                .newStatus(RepairRequestStatus.PENDING)
                                .build()
                );
            }
        }
        repairRequestRepository.save(rr);

        List<TechnicianDto> result = rr.getTechnicians()
                .stream()
                .map(this::mapTechnicianToDto)
                .toList();

        return new ResBody<>("Xóa kỹ thuật viên thành công", result);
    }


    public Page<RepairRequestInListDto> getRequestPageByTechnician(String technicianUsername, Integer pageIndex, Integer pageSize) {
        Pageable pageable = PageRequest.of(pageIndex, pageSize);
        Page<RepairRequest> page = repairRequestRepository.getRequestPageByTechnicianUsername(technicianUsername, pageable);
        return page.map(rr -> new RepairRequestInListDto(
                rr.getId(),
                rr.getType(),
                rr.getCurrentStatus(),
                rr.getFloors(),
                rr.getCreatedBy().getUsername(),
                rr.getTechnicians()
                        .stream()
                        .map(this::mapTechnicianToDto)
                        .toList()
        ));
    }
}
