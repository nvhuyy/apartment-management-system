package com.myapp.entity;

import jakarta.persistence.*;
import lombok.*;

import java.time.LocalDateTime;
import java.util.List;

@Entity
@Table(name = "fee_types")
@Getter
@Setter
@AllArgsConstructor
@NoArgsConstructor
@Builder
public class FeeType {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @OneToMany(mappedBy = "feeType")
    private List<TariffTier> tiers;  // LINEAR chỉ có 1 tier, TIERED có nhiều tier

    @Enumerated(EnumType.STRING)
    private CalculationMethod calcMethod;

    private String code; // system code + 'CUSTOM_<id>' (tên prop ko thể là 'key' vì trùg từ khóa của SQL
    private String displayName; // user chỉ đổi tên prop này
    private String unitName;
//    private Long unitPrice;   // chỉ có hiệu lực vơí phí MANAGEMENT

    private LocalDateTime updatedAt;
//    private Account updatedBy;
}
