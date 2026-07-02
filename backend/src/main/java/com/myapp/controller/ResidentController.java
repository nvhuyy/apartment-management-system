package com.myapp.controller;

import com.myapp.dto.*;
import com.myapp.dto.residents.CreateResidentReqBody;
import com.myapp.dto.residents.ResidentDto;
import com.myapp.dto.residents.UpdateResidentReqBody;
import com.myapp.entity.ResidentDocument;
import com.myapp.service.FileService;
import com.myapp.service.ResidentService;
import lombok.RequiredArgsConstructor;
import org.springframework.core.io.Resource;
import org.springframework.data.domain.Page;
import org.springframework.http.HttpHeaders;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

// import javax.print.Doc;
import java.util.List;

@RestController
@RequiredArgsConstructor
@RequestMapping("/api/residents")
public class ResidentController {

    private final ResidentService residentService;
    private final FileService fileService;

    @GetMapping
    public ResponseEntity<List<ResidentDto>> getAllResident() {
        List<ResidentDto> data = residentService.listResidentDto();
        return ResponseEntity.ok(data);
    }

    @GetMapping("/resident-page")
    public ResponseEntity<Page<ResidentDto>> getResidentPage(
            @RequestParam int page,
            @RequestParam int size,
            @RequestParam String filterFullname, // (required = false)
            @RequestParam(defaultValue = "id") String sortField,
            @RequestParam(defaultValue = "asc") String sortOrder
    ) {
        Page<ResidentDto> data = residentService.queryResidentPage(page, size, filterFullname, sortField, sortOrder);
        return ResponseEntity.ok(data);
    }

    @DeleteMapping("/{id}") // biến PathVariable phải cùg tên với biến url
    public ResponseEntity<ResBody<Void>> deleteResident(@PathVariable Long id) {
//        ResBody<Void> data = residentService.deleteResident(id);
        return ResponseEntity.ok(residentService.deleteResident(id));
    }

    @PostMapping("/edit-resident")
    public ResponseEntity<ResBody<Void>> editResident(@RequestBody UpdateResidentReqBody reqBody) {
        return ResponseEntity.ok(residentService.updateResident(reqBody));
    }

    @PostMapping("/create")
    public ResponseEntity<ResBody<Void>> createResident(@RequestBody CreateResidentReqBody reqBody) {
        return ResponseEntity.ok(residentService.createResident(reqBody));
    }

    @PostMapping("/documents/upload")
    public ResponseEntity<ResBody<Void>> uploadResidentDoc(
            @RequestParam("file") MultipartFile file,
            @RequestParam("type") String type,
            @RequestParam("residentId") String residentId) {
        return ResponseEntity.ok(residentService.uploadResidentDoc(file, type, residentId));
    }

    @GetMapping("/documents/list")
    public ResponseEntity<List<DocumentDto>> getResidentDocs(@RequestParam Long residentId) {
        return ResponseEntity.ok(residentService.getResidentDocs(residentId));
    }

    @GetMapping("/documents/view/{docId}")
    public ResponseEntity<Resource> viewDoc(@PathVariable Long docId) {
        ResidentDocument doc = residentService.viewDoc(docId);
        MediaType mediaType;
        try {
            mediaType = MediaType.parseMediaType(doc.getContentType());
        } catch (Exception e) { // xử lý TH null hoặc sai format
            mediaType = MediaType.APPLICATION_OCTET_STREAM;
        }
        return ResponseEntity.ok()
                .contentType(mediaType)
                .header(HttpHeaders.CONTENT_DISPOSITION, "inline; filename=\"" + doc.getFileName() + "\"")  // ưu tiên browser xem trực tiếp
                .body(fileService.load(doc.getFileKey()));
    }
}
