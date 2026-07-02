package com.myapp.entity;

import jakarta.persistence.*;
import lombok.*;

import java.time.LocalDateTime;

@Entity
@Table(name = "tariff_tiers")
@Getter
@Setter
@AllArgsConstructor
@NoArgsConstructor
@Builder
public class TariffTier {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

//    private MeterType type;
    @ManyToOne
    @JoinColumn(name = "fee_type_id")
    private FeeType feeType;

    private Integer tier;
    private Integer fromValue;  // LINEAR thì value from 0 to inf
    private Integer toValue;
    private Long unitPrice;
//    private LocalDateTime effectiveFrom;
//    private LocalDateTime effectiveTo;
}
