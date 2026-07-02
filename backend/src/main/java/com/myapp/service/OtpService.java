package com.myapp.service;

import lombok.RequiredArgsConstructor;
import org.springframework.data.redis.core.RedisTemplate;
import org.springframework.stereotype.Service;
import java.time.Duration;

@Service
@RequiredArgsConstructor
public class OtpService {

    private final RedisTemplate<String, String> redisTemplate;

    public void saveOtp(String username, String otp) {
        String key = "otp:reset-password:" + username;
        redisTemplate.opsForValue().set(key, otp, Duration.ofMinutes(5));
    }

    public String getOtp(String username) {
        return redisTemplate.opsForValue().get("otp:reset-password:" + username);
    }

    public void deleteOtp(String username) {
        redisTemplate.delete("otp:reset-password:" + username);
    }
}