package com.myapp.service;

import com.myapp.dto.*;
import com.myapp.dto.residents.CreateResidentReqBody;
import com.myapp.dto.residents.ResidentDto;
import com.myapp.dto.residents.UpdateResidentReqBody;
import com.myapp.entity.Apartment;
import com.myapp.entity.DocumentType;
import com.myapp.entity.Resident;
import com.myapp.entity.ResidentDocument;
import com.myapp.exception.ResourceNotFoundException;
import com.myapp.repository.ApartmentRepository;
import com.myapp.repository.ResidentDocumentRepository;
import com.myapp.repository.ResidentRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

import java.util.List;

@Service
@RequiredArgsConstructor
public class ResidentService {

    private final ResidentRepository residentRepository;
    private final ApartmentRepository aptRepository;
    private final ResidentDocumentRepository resDocRepository;
    private final FileService fileService;

    public List<ResidentDto> listResidentDto() {
        return residentRepository.findResidentDto();
    }   // ??


    public Page<ResidentDto> queryResidentPage(int page, int size, String filterFullname, String sortField, String sortOrder) {
//        String fullname = (filterFullname == null) ? "" : filterFullname;
        Sort sort = sortOrder.equalsIgnoreCase("desc")
                ? Sort.by(sortField).descending()
                : Sort.by(sortField).ascending();
        Pageable pageable = PageRequest.of(page, size, sort); // page index bắt đầu từ 0
        return residentRepository.findResidentPage(filterFullname, pageable);
    }


    public ResBody<Void> deleteResident(Long id) {
        if (!residentRepository.existsById(id)) {   // các hàm CRUD theo id thì trong repo ko cần khai báo
            throw new ResourceNotFoundException("Cư dân", "mã", id);
        }
        residentRepository.deleteById(id);
        return new ResBody<>("Xoá cư dân thành công", null);
    }


    public ResBody<Void> updateResident(UpdateResidentReqBody reqBody) {
        System.out.println(reqBody);
        Long rid = reqBody.residentId();
        String fullname = reqBody.editedFullname(), phone = reqBody.editedPhone(), aptNumber = reqBody.editedAptNumber();
        Resident res = residentRepository.findById(rid).orElseThrow(() -> new ResourceNotFoundException("Cư dân", "mã", rid));
        res.setFullname(fullname);
        res.setPhone(phone);
        if (aptNumber != null) {
            Apartment apt = aptRepository.findByNumber(aptNumber).orElseThrow(() -> new ResourceNotFoundException("Căn hộ", "mã", aptNumber));
            res.setApartment(apt);
        } else res.setApartment(null);

        residentRepository.save(res);
        return new ResBody<>("Cập nhật thông tin cho cư dân mã " + rid + " thành công.", null);
    }


    public ResBody<Void> createResident(CreateResidentReqBody reqBody) {
        Resident newResident = Resident.builder()
                .fullname(reqBody.fullname())
                .phone(reqBody.phone())
                .build();
        if(!reqBody.aptNumber().equals("N/A")) {
            Apartment apt = aptRepository.findByNumber(reqBody.aptNumber())
                    .orElseThrow(() -> new ResourceNotFoundException("Căn hộ", "mã", reqBody.aptNumber()));
            newResident.setApartment(apt);
        } else newResident.setApartment(null);

        residentRepository.save(newResident);
        return new ResBody<>("Tạo mới cư dân thành công", null);
    }


    public ResBody<Void> uploadResidentDoc(MultipartFile file, String documentType, String residentId) {
        Long resId = Long.parseLong(residentId);
        DocumentType docType;
        try {
            docType = DocumentType.valueOf(documentType);
        } catch (IllegalArgumentException e) {
            throw new RuntimeException("Loại giấy tờ không hợp lệ");
        }
        String fileKey = fileService.upload(file, "residents", resId, documentType);
        ResidentDocument doc = ResidentDocument.builder()
                .docType(docType)
                .contentType(file.getContentType())
                .fileKey(fileKey)
                .fileName(file.getOriginalFilename())
                .verified(false)
                .build();
        Resident resident = residentRepository.findById(resId)
                .orElseThrow(() -> new ResourceNotFoundException("Cư dân", "mã", residentId));
        doc.setResident(resident);

        resDocRepository.save(doc);
        return new ResBody<>("Upload thành công", null);
    }


    public List<DocumentDto> getResidentDocs(Long residentId) {
        Resident resident = residentRepository.findById(residentId)
                .orElseThrow(() -> new ResourceNotFoundException("Cư dân", "mã", residentId));
        List<ResidentDocument> docs = resident.getDocuments();
        return docs.stream()
                .map(doc -> new DocumentDto(
                        doc.getId(),
                        doc.getFileName(),
                        doc.getUploadedAt(),
                        doc.getDocType(),
                        doc.getVerified()
                ))
                .toList();
    }


    public ResidentDocument viewDoc(Long docId) {
        return resDocRepository.findById(docId)
                .orElseThrow(() -> new ResourceNotFoundException("Tài liệu", "mã", docId));
    }
}
