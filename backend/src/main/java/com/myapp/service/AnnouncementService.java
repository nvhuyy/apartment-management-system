package com.myapp.service;

import com.myapp.dto.ResBody;
import com.myapp.entity.Account;
import com.myapp.entity.Announcement;
import com.myapp.entity.Role;
import com.myapp.exception.ResourceNotFoundException;
import com.myapp.repository.AccountRepository;
import com.myapp.repository.AnnouncementRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

import java.util.ArrayList;
import java.util.List;

@Service
@RequiredArgsConstructor
public class AnnouncementService {

    private final AnnouncementRepository announcementRepository;
    private final AccountRepository accountRepository;
    private final FileService fileService;
    private final EmailService emailService;


    public Page<Announcement> getAnnouncementPage(Integer pageIndex, Integer pageSize) {
        Pageable pageable = PageRequest.of(pageIndex, pageSize, Sort.by("publishedAt").descending());
        return announcementRepository.findAll(pageable);
    }


    public ResBody<Void> createAnnouncement(String title, String content, List<MultipartFile> imgs) {
        Announcement newAnnouncement = Announcement.builder().title(title).content(content).build();
        announcementRepository.save(newAnnouncement);
        List<String> imgFileKeys = new ArrayList<>();
        if (imgs != null) {
            for (MultipartFile img : imgs) {
                imgFileKeys.add(fileService.upload(img, "announcements", newAnnouncement.getId(), ""));
            }
        }
        newAnnouncement.setImgFileKeys(imgFileKeys);
        announcementRepository.save(newAnnouncement);

        List<Account> resAccs = accountRepository.findByRole(Role.RESIDENT);
        for (Account resAcc : resAccs) {
            if(resAcc.getEmail() != null) {
                emailService.sendAnnouncementEmail(resAcc.getEmail(), title, content, imgs);
            }
        }
        return new ResBody<>("Tạo và gửi thông báo mới thành công", null);
    }


    public ResBody<Void> deleteAnnouncement(Long aid) {
        Announcement announcement = announcementRepository.findById(aid)
                .orElseThrow(() -> new ResourceNotFoundException("Thông báo", "ID", aid));
        announcementRepository.delete(announcement);
        return new ResBody<>("Xóa thông báo thành công", null);
    }
}
