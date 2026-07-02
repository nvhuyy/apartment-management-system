package com.myapp.service;

import jakarta.mail.internet.MimeMessage;
import lombok.RequiredArgsConstructor;
import org.springframework.core.io.ByteArrayResource;
import org.springframework.mail.javamail.MimeMessageHelper;
import org.springframework.stereotype.Service;
import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.web.multipart.MultipartFile;

import java.util.List;
import java.util.Optional;

@Service
@RequiredArgsConstructor    // tự ngầm viết constructor với các thuộc tính final, NonNull
public class EmailService {

    private final JavaMailSender mailSender;

    public void sendOtpEmail(String toEmail, String otp) {
        try {
            MimeMessage message = mailSender.createMimeMessage();

            MimeMessageHelper helper = new MimeMessageHelper(message, false, "UTF-8");

            helper.setFrom("1406forgame@gmail.com", "Ban quản lý chung cư ABC");

            helper.setTo(toEmail);
            helper.setSubject("OTP đặt lại mật khẩu");
            helper.setText("Mã OTP của bạn là: " + otp + ". Hết hạn sau 5 phút.", false);

            mailSender.send(message);

        } catch (Exception e) {
            throw new RuntimeException("Không gửi được email", e);
        }
    }


    public void sendAnnouncementEmail(String toEmail, String title, String content, List<MultipartFile> images) {
        try {
            MimeMessage message = mailSender.createMimeMessage();
            MimeMessageHelper helper = new MimeMessageHelper(message, true, "UTF-8");

            helper.setFrom("1406forgame@gmail.com", "Ban quản lý chung cư ABC");

            helper.setTo(toEmail);
            helper.setSubject(title);

            StringBuilder html = new StringBuilder();
//            html.append("<h2>").append(title).append("</h2>");
            html.append("<p style='white-space: pre-wrap;'>").append(content).append("</p>");

            if (images != null) {
                for (int i = 0; i < images.size(); i++) {
                    String cid = "img" + i; // contentId
                    html.append("<br>")
                            .append("<img src='cid:")
                            .append(cid)
                            .append("' style='max-width:600px;'>")
                            .append("<br>");
                }
            }
            helper.setText(html.toString(), true);

            if (images != null) {
                for (int i = 0; i < images.size(); i++) {
                    helper.addInline(   // TODO: email nặng quá
                            "img" + i,
                            new ByteArrayResource(images.get(i).getBytes()),
                            Optional.ofNullable(images.get(i).getContentType())
                                    .orElse("image/jpeg")
                    );
                }
            }

            mailSender.send(message);

        } catch (Exception e) {
            throw new RuntimeException("Không gửi được email", e);
        }
    }
}
