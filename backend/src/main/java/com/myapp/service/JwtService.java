package com.myapp.service;

import io.jsonwebtoken.Claims;
import io.jsonwebtoken.Jwts;
import io.jsonwebtoken.security.Keys;
import lombok.RequiredArgsConstructor;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.stereotype.Service;

import javax.crypto.SecretKey;
import java.util.Collections;
import java.util.Date;
import java.util.HashMap;
import java.util.Map;
import java.util.function.Function;

@Service
@RequiredArgsConstructor
public class JwtService {

    @Value("${jwt-secret}")
    private String secret;

    @Value("${jwt-access-expiration}")
    private long accessExpiration;

    @Value("${jwt-refresh-expiration}")
    private long refreshExpiration;

    private SecretKey getSigningKey() {
        return Keys.hmacShaKeyFor(secret.getBytes());
    }

    public String generateAccessToken(UserDetails user) {

        String role = user.getAuthorities()
                .stream()
                .findFirst()
                .orElseThrow()
                .getAuthority();

        Map<String, Object> claims = new HashMap<>();
        claims.put("role", role);

        return generateToken(
                claims,
                user.getUsername(),
                accessExpiration
        );
    }

    public String generateRefreshToken(UserDetails user) {
        return generateToken(
                Collections.emptyMap(),
                user.getUsername(),
                refreshExpiration
        );
    }

    private String generateToken(
            Map<String, Object> claims,
            String username,
            long expiration
    ) {
        return Jwts.builder()
                .claims(claims)
                .subject(username)
                .issuedAt(new Date())
                .expiration(
                        new Date(
                                System.currentTimeMillis()
                                        + expiration
                        )
                )
                .signWith(getSigningKey())
                .compact();
    }

    public String extractUsername(String token) {
        return extractClaim(token, Claims::getSubject);
    }

    public String extractRole(String token) {
        return extractClaim(
                token,
                claims -> claims.get("role", String.class)
        );
    }

    public <T> T extractClaim(
            String token,
            Function<Claims, T> resolver
    ) {  // dùng hàm generic nhằm DRY
        Claims claims = extractAllClaims(token);
        return resolver.apply(claims);
    }

    private Claims extractAllClaims(String token) {
        return Jwts.parser()
                .verifyWith(getSigningKey())
                .build()
                .parseSignedClaims(token)  // thực thi verify
                .getPayload();
    }

    public boolean isTokenValid(
            String token,
            UserDetails user
    ) {
        String username = extractUsername(token);

        return username.equals(user.getUsername())
                && !isTokenExpired(token);
    }

    public boolean isTokenExpired(String token) {
        return extractClaim(
                token,
                Claims::getExpiration
        ).before(new Date());
    }
}
