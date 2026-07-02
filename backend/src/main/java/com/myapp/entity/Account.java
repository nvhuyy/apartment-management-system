package com.myapp.entity;

import jakarta.persistence.*;
import lombok.*;
import org.hibernate.annotations.CreationTimestamp;
import org.springframework.security.core.GrantedAuthority;
import org.springframework.security.core.authority.SimpleGrantedAuthority;
import org.springframework.security.core.userdetails.UserDetails;

import java.time.LocalDateTime;
import java.util.Collection;
import java.util.List;

@Entity // khai báo class này là 1 table
@Table(name = "accounts")  // cấu hình metadata của table
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor // vẫn khai báo vì Builder cần 1 constructor đủ field
@Builder    // vì id ko đc construct
public class Account implements UserDetails {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY) // auto-generate
    private Long id;

    @Column(unique = true, nullable = false)
    private String username;

    private String password;    // encoded

    @Enumerated(EnumType.STRING)
    private Role role;

    private String email;

    @CreationTimestamp
    private LocalDateTime createdAt;

    @Override
    public Collection<? extends GrantedAuthority> getAuthorities() {
        // Biến giá trị Enum thành String và bọc thành SimpleGrantedAuthority
        return List.of(new SimpleGrantedAuthority(this.role.name()));
    }

    @Override
    public String getPassword() { return this.password; }

    @Override
    public String getUsername() { return this.username; }

//    @Override
//    public boolean isAccountNonExpired() { return true; }
//
//    @Override
//    public boolean isAccountNonLocked() { return true; }
//
//    @Override
//    public boolean isCredentialsNonExpired() { return true; }
//
//    @Override
//    public boolean isEnabled() { return true; }
}
