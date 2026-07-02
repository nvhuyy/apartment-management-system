package com.myapp.filter;

import com.myapp.service.JwtService;
import jakarta.annotation.Nonnull;
import jakarta.servlet.FilterChain;
import jakarta.servlet.ServletException;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import lombok.RequiredArgsConstructor;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.core.userdetails.UserDetailsService;
import org.springframework.security.web.authentication.WebAuthenticationDetailsSource;
import org.springframework.stereotype.Component;
import org.springframework.web.filter.OncePerRequestFilter;

import java.io.IOException;

@Component
@RequiredArgsConstructor
public class JwtAuthenticationFilter extends OncePerRequestFilter {

    private final JwtService jwtService;
    private final UserDetailsService userDetailsService;

    @Override
    protected void doFilterInternal(  // phân loại req (ko có token/có token fake/có token khớp) trc khi chạm tới controller
            HttpServletRequest request,
            @Nonnull HttpServletResponse response,
            @Nonnull FilterChain filterChain
    ) throws ServletException, IOException {  // jup tách lấy token nếu có

        String authHeader = request.getHeader("Authorization");

        if (authHeader == null || !authHeader.startsWith("Bearer ")) {
            filterChain.doFilter(  // qtr chạy trog lệnh này là qtr xử lý of fìlter/controller tiếp
                    request,
                    response
            );  // code trên lệnh này sẽ xử lý req, code dưới lệnh này sẽ xử lý res
            return;
        }

        String jwtToken = authHeader.substring(7);

        String username = jwtService.extractUsername(jwtToken);
        if (username != null  // nếu token xác thực khớp
                && SecurityContextHolder
                    .getContext()
                    .getAuthentication() == null) {

            UserDetails user = userDetailsService.loadUserByUsername(username);

            if (jwtService.isTokenValid(jwtToken, user)) {

                UsernamePasswordAuthenticationToken auth =
                        new UsernamePasswordAuthenticationToken(
                                user,
                                null,
                                user.getAuthorities()  // truy vấn tới db
                        );

                auth.setDetails(new WebAuthenticationDetailsSource().buildDetails(request));

                SecurityContextHolder.getContext().setAuthentication(auth);
            }
        }

        filterChain.doFilter(
                request,
                response
        );
    }
}
// mỗi req (dù nd giốg hệt nhau) có 1 SecurityContextHolder (1 thread) riêg biệt với nhau