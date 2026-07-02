package com.myapp.service;

import com.myapp.dto.*; //
import com.myapp.dto.auth.*;
import com.myapp.entity.Account;
import com.myapp.exception.InvalidPasswordException;
import com.myapp.exception.ResourceNotFoundException;
import com.myapp.repository.AccountRepository;

import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.security.crypto.password.PasswordEncoder;

import java.util.Optional;

@Service
@RequiredArgsConstructor    // tự ngầm viết constructor với các thuộc tính final, NonNull
public class AuthService {

    private final AccountRepository userRepository;
    private final PasswordEncoder passwordEncoder;
    private final EmailService emailService;
    private final OtpService otpService;
    private final JwtService jwtService;


    public Account authenticate(LoginReqBody reqBody) {

        Account user = userRepository.findByUsername(reqBody.username())
                .orElseThrow(() -> new ResourceNotFoundException("Người dùng", "tên", reqBody.username()));

        if (!passwordEncoder.matches(reqBody.password(), user.getPassword())) {
            throw new InvalidPasswordException();
        }

//        String accessToken = jwtService.generateAccessToken(user);

//        String refreshToken = jwtService.generateRefreshToken(user);
//        LoginUser u = new LoginUser(user.getUsername(), user.getRole(), "chưa xử lý");
//        LoginResponse response = new LoginResponse(
//                accessToken,
////                refreshToken,
//                user.getUsername(),
//                user.getRole()
//        );
//        return new ResBody<>("Đăng nhập thành công.", response);
        return user;
    }


    private String generateOtp() {
        return String.valueOf((int)(Math.random() * 900000) + 100000);
    }

    public ResBody<Void> sendOtp(GetOtpForgotPasswordReqBody reqBody) {

        Optional<Account> optionalUser = userRepository.findByUsername(reqBody.username());
        if (optionalUser.isPresent()) {
            Account user = optionalUser.get();

            if (user.getEmail().equals(reqBody.email())) {

                String otp = generateOtp();
//                ResetPasswordOtp otpEntity = new ResetPasswordOtp();
//                otpEntity.setUsername(user.getUsername());
//                otpEntity.setOtp(otp);
//                otpEntity.setExpiryTime(LocalDateTime.now().plusMinutes(5));
//                otpRepository.save(otpEntity);
                otpService.saveOtp(user.getUsername(), otp);
                emailService.sendOtpEmail(user.getEmail(), otp);
            }
        }
        return new ResBody<>("Nếu người dùng và email tồn tại, chúng tôi đã gửi OTP.", null);
    }


    public ResBody<Void> resetForgotPassword(ResetForgotPasswordReqBody reqBody) {  // ko nên bt body là j

        String genericResponse = "OTP không đúng hoặc đã hết hạn.";

        Optional<Account> optionalUser = userRepository.findByUsername(reqBody.username());
        if (optionalUser.isEmpty()) {
            return new ResBody<>(genericResponse, null);
        }

        Account user = optionalUser.get();

        if (!user.getEmail().equals(reqBody.email())) {
            return new ResBody<>(genericResponse, null);
        }

//        Optional<ResetPasswordOtp> optionalOtp = otpRepository.findByUsername(reqData.username());
//        if (optionalOtp.isEmpty()) {
//            return new ResData(genericResponse);
//        }
//
//        ResetPasswordOtp otpEntity = optionalOtp.get();
//
//        if (otpEntity.getExpiryTime().isBefore(LocalDateTime.now())) {
//            return new ResData(genericResponse);
//        }
//
//        if (!otpEntity.getOtp().equals(reqData.otp())) {
//            return new ResData(genericResponse);
//        }
        if (!otpService.getOtp(user.getUsername()).equals(reqBody.otp())) {
            return new ResBody<>(genericResponse, null);
        }

        user.setPassword(passwordEncoder.encode(reqBody.newPassword()));
        userRepository.save(user);
        otpService.deleteOtp(user.getUsername());
//        otpRepository.delete(otpEntity);

        return new ResBody<>("Đặt lại mật khẩu thành công.", null);
    }


    public ResBody<Void> changePassword(ChangePasswordReqBody reqBody) {
        Account user = userRepository.findByUsername(reqBody.username())
                .orElseThrow(() -> new ResourceNotFoundException("Tài khoản", "tên", reqBody.username()));

        if (!passwordEncoder.matches(reqBody.currentPassword(), user.getPassword())) {
            throw new InvalidPasswordException();
        }
        user.setPassword(passwordEncoder.encode(reqBody.newPassword()));
        userRepository.save(user);

        return new ResBody<>("Đổi mật khẩu thành công", null);
    }
}
