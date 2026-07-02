package com.myapp.entity;

import jakarta.persistence.*;
import lombok.*;

@Entity
@Table(
        name = "meters",
        uniqueConstraints = {
                @UniqueConstraint(columnNames = {"apartment_id", "type"})
        }
)
@Getter
@Setter
@AllArgsConstructor
@NoArgsConstructor
@Builder
public class Meter {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    private MeterType type;

    @ManyToOne(fetch = FetchType.LAZY)
    private Apartment apartment;

    private Long latestReading;
}
