package com.myapp.entity;

import jakarta.persistence.*;
import lombok.*;
import org.hibernate.annotations.CreationTimestamp;

import java.time.LocalDateTime;
import java.util.List;

@Entity
@Table(name = "billing_periods")
@Getter
@Setter
@AllArgsConstructor
@NoArgsConstructor
@Builder
public class BillingPeriod {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @OneToMany(mappedBy = "period", cascade = CascadeType.ALL)
    private List<Invoice> invoices;

    @ElementCollection
    @CollectionTable(
            name = "billing_period_excel_files",
            joinColumns = @JoinColumn(name = "billing_period_id")
    )
    @Column(name = "file_key")
    private List<String> excelFileKeys;

    private String title;
    private LocalDateTime deadline;
    private Integer notifyCount;

    @CreationTimestamp
    private LocalDateTime createdAt;
}
