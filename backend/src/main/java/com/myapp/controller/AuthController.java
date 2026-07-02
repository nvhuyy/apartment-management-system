package com.myapp.controller;

import com.myapp.dto.*;
import com.myapp.dto.auth.*;
import com.myapp.entity.Account;
import com.myapp.service.AuthService;

import com.myapp.service.JwtService;
import com.myapp.utils.CookieUtil;
import lombok.RequiredArgsConstructor;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.HttpHeaders;
import org.springframework.http.ResponseCookie;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequiredArgsConstructor
@RequestMapping("/api/auth")
public class AuthController {

    private final AuthService authService;
    private final JwtService jwtService;
    private final CookieUtil cookieUtil;

    @Value("${jwt-refresh-expiration}")
    private long refreshExpiration;

    @PostMapping("/login")
    public ResponseEntity<ResBody<LoginResponse>> login(@RequestBody LoginReqBody reqBody) {

        Account user = authService.authenticate(reqBody);

        String accessToken = jwtService.generateAccessToken(user);
        String refreshToken = jwtService.generateRefreshToken(user);
        ResponseCookie cookie =
                cookieUtil.buildRefreshTokenCookie(
                        refreshToken,
                        refreshExpiration/1000
                );

        LoginResponse response =
                new LoginResponse(
                        accessToken,
                        user.getUsername(),
                        user.getRole()
                );

        return ResponseEntity.ok()
                .header(
                        HttpHeaders.SET_COOKIE,
                        cookie.toString()
                )
                .body(new ResBody<>("Đăng nhập thành công.", response));
//        return ResponseEntity.ok(authService.login(reqBody)); // lệnh trên có thể throw exception
    }


    @PostMapping("/logout")
    public ResponseEntity<ResBody<Void>> logout() {

        ResponseCookie cookie =
                ResponseCookie.from("refreshToken", "")
                        .httpOnly(true)
                        .secure(true)
                        .path("/")
                        .maxAge(0)
                        .build();

        return ResponseEntity.ok()
                .header(
                        HttpHeaders.SET_COOKIE,
                        cookie.toString()
                )
                .body(new ResBody<>("Đăng xuất thành công.", null));
    }


    @PostMapping("/forgot-password/otp")
    public ResponseEntity<ResBody<Void>> getOtpForgotPassword(@RequestBody GetOtpForgotPasswordReqBody reqBody) {
        return ResponseEntity.ok(authService.sendOtp(reqBody));
    }

    @PostMapping("/forgot-password/reset")
    public ResponseEntity<ResBody<Void>> resetForgotPassword(@RequestBody ResetForgotPasswordReqBody reqBody) {
        return ResponseEntity.ok(authService.resetForgotPassword(reqBody));
    }

    @PostMapping("/change-password")
    public ResponseEntity<ResBody<Void>> changePassword(@RequestBody ChangePasswordReqBody reqBody) {
        return ResponseEntity.ok(authService.changePassword(reqBody));
    }
}
