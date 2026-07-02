package com.myapp.config;

import com.myapp.entity.Role;
import com.myapp.filter.JwtAuthenticationFilter;
import lombok.RequiredArgsConstructor;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.config.annotation.web.configuration.EnableWebSecurity;
import org.springframework.security.config.annotation.web.configurers.AbstractHttpConfigurer;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.security.web.SecurityFilterChain;
import org.springframework.security.web.authentication.UsernamePasswordAuthenticationFilter;

@Configuration
@EnableWebSecurity
@RequiredArgsConstructor
public class SecurityConfig {

//    private final JwtAuthenticationFilter jwtFilter;

    @Bean
    public PasswordEncoder passwordEncoder() {
        return new BCryptPasswordEncoder();
    }

    @Bean
    public SecurityFilterChain securityFilterChain(HttpSecurity http) throws Exception {    // điều chỉnh cơ chế Security Everything mặc định
        http
                // 1. Tắt CSRF (vì bạn dùng API/JWT, không dùng Session/Cookie truyền thống)
                .csrf(AbstractHttpConfigurer::disable)

                // 2. Cấu hình phân quyền truy cập (viết tập trug tại đây)
                .authorizeHttpRequests(auth -> auth
                        .requestMatchers("/api/auth/**").permitAll() // Cho phép tất cả mọi người vào endpoint login
                        .requestMatchers("/api/apartments/**").permitAll()  //.hasRole(Role.MANAGER.name())
                        .requestMatchers("/api/residents/**").permitAll()  //.hasRole(Role.MANAGER.name())
                        .requestMatchers("/api/maintenance/**").permitAll()
                        .requestMatchers("/api/billing/**").permitAll()  //.hasRole(Role.MANAGER.name())
                        .requestMatchers("/api/announcements/**").permitAll()  //.hasRole(Role.MANAGER.name())
                        .requestMatchers("/api/accounts/**").permitAll()
                        .anyRequest().authenticated()  // Các cái khác phải đăng nhập
                )

//                .addFilterBefore(
//                        jwtFilter,
//                        UsernamePasswordAuthenticationFilter.class
//                )

                // 3. Quan trọng: Tắt form login mặc định để tránh redirect 302 tức tránh tự chuyển huớg về /login (url đăng nhập mặc định của spring) khi ko thấy đang trong phiên
                .formLogin(AbstractHttpConfigurer::disable)
                .httpBasic(AbstractHttpConfigurer::disable);

        return http.build();
    }
}
