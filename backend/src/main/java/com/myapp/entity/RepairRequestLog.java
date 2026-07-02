package com.myapp.entity;

import jakarta.persistence.*;
import lombok.*;
import org.hibernate.annotations.CreationTimestamp;

import java.time.LocalDateTime;

@Entity
@Table(name = "repair_request_logs")
@Getter
@Setter
@AllArgsConstructor
@NoArgsConstructor
@Builder
public class RepairRequestLog {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.LAZY)
    private RepairRequest repairRequest;

    @Enumerated(EnumType.STRING)
    private RepairRequestStatus oldStatus;

    @Enumerated(EnumType.STRING)
    private RepairRequestStatus newStatus;

    private String note;

//    @ManyToOne(fetch = FetchType.LAZY)
//    private Account updatedBy;

    @CreationTimestamp
    private LocalDateTime createdAt;    // thời điểm log đc tạo
}
