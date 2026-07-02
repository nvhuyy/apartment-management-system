package com.myapp.controller;

import com.myapp.dto.ResBody;
import com.myapp.entity.Announcement;
import com.myapp.service.AnnouncementService;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.util.List;

@RestController
@RequiredArgsConstructor
@RequestMapping("/api/announcements")
public class AnnouncementController {

    private final AnnouncementService announcementService;

    @GetMapping
    public ResponseEntity<Page<Announcement>> getAnnouncementPage(
            @RequestParam Integer pageIndex,
            @RequestParam Integer pageSize
    ) {
        return ResponseEntity.ok(announcementService.getAnnouncementPage(pageIndex, pageSize));
    }


    @PostMapping(consumes = {"multipart/form-data"})
    public ResponseEntity<ResBody<Void>> createAnnouncement(
            @RequestParam String title,
            @RequestParam String content,
            @RequestParam(required = false) List<MultipartFile> images
    ) {
        System.out.println("CONTROLLER: createAnnouncement()");
        return ResponseEntity.ok(announcementService.createAnnouncement(title, content, images));
    }


    @DeleteMapping("/{aid}")
    public ResponseEntity<ResBody<Void>> deleteAnnouncement(@PathVariable Long aid) {
        return ResponseEntity.ok(announcementService.deleteAnnouncement(aid));
    }
}
