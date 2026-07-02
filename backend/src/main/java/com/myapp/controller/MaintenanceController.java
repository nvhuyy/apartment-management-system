package com.myapp.controller;

import com.myapp.dto.PieSliceDto;
import com.myapp.dto.ResBody;
import com.myapp.dto.maintenance.*;
import com.myapp.service.MaintenanceService;

import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;


@RestController
@RequiredArgsConstructor
@RequestMapping("/api/maintenance")
public class MaintenanceController {

    private final MaintenanceService maintenanceService;

    @PostMapping("/resident/new-request")
    public ResponseEntity<ResBody<Void>> createRequest(@RequestBody NewRepairRequestDto reqBody) {
        return ResponseEntity.ok(maintenanceService.createRequest(reqBody));
    }

    // cần fix lại để tránh User A xem request của User B
    @GetMapping("/request-page")
    public ResponseEntity<Page<RepairRequestInListDto>> getRequestPage(@RequestParam Integer pageIndex, @RequestParam Integer pageSize) {
        return ResponseEntity.ok(maintenanceService.getRequestPage(pageIndex, pageSize));
    }

    @GetMapping("/requests")
    public ResponseEntity<Page<RepairRequestInListDto>> getRequestPageOfResident(
            @RequestParam String username,
            @RequestParam Integer pageIndex,
            @RequestParam Integer pageSize) {
        return ResponseEntity.ok(maintenanceService.getRequestPageOfResident(username, pageIndex, pageSize));
    }

    // nên gộp với api trên
    @GetMapping("/request-page-by-technician")
    public ResponseEntity<Page<RepairRequestInListDto>> getRequestPageByTechnician(
            @RequestParam Integer pageIndex,
            @RequestParam Integer pageSize,
            @RequestParam String technicianUsername
    ) {
        return ResponseEntity.ok(maintenanceService.getRequestPageByTechnician(technicianUsername, pageIndex, pageSize));
    }

    @GetMapping("/requests/{id}")
    public ResponseEntity<RepairRequestDetailDto> getRequestDetail(@PathVariable Long id) {
        return ResponseEntity.ok(maintenanceService.getRequestDetail(id));
    }

    @GetMapping("/requests/count-per-type")
    public ResponseEntity<List<PieSliceDto>> getRequestCountGroupByType() {
        return ResponseEntity.ok(maintenanceService.getRequestCountGroupByType());
    }

    @GetMapping("/technicians")
    public ResponseEntity<List<TechnicianDto>> getTechnicians() {
        return ResponseEntity.ok(maintenanceService.getTechnicians());
    }

    @PostMapping("/requests/{requestId}/technicians")
    public ResponseEntity<ResBody<List<TechnicianDto>>> addTechnicianIntoRequest(
            @PathVariable Long requestId,
            @RequestBody AddTechnicianBody reqBody
    ) {
        ResBody<List<TechnicianDto>> body = maintenanceService.addTechnicianIntoRequest(requestId, reqBody.technicianId());
        return ResponseEntity.ok(body);
    }

    @DeleteMapping("/requests/{requestId}/technicians/{technicianId}")
    public ResponseEntity<ResBody<List<TechnicianDto>>> removeTechnicianFromRequest(
            @PathVariable Long requestId,
            @PathVariable Long technicianId
    ) {
        ResBody<List<TechnicianDto>> body = maintenanceService.removeTechnicianFromRequest(requestId, technicianId);
        return ResponseEntity.ok(body);
    }
}
