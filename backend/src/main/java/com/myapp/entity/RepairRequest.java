package com.myapp.entity;

import jakarta.persistence.*;
import lombok.*;
import org.hibernate.annotations.CreationTimestamp;
import java.time.LocalDateTime;
import java.util.List;

@Entity
@Table(name = "repair_requests")
@Getter
@Setter
@AllArgsConstructor
@NoArgsConstructor
@Builder
public class RepairRequest {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "createdBy_id", nullable = false)
    private Account createdBy;     // người yêu cầu thực tế

    @ManyToMany(fetch = FetchType.LAZY)
    @JoinTable( // cấu hình bảng trung gian
            name = "repair_request_technicians",    // tên bảng trung gian
            joinColumns = @JoinColumn(name = "repair_request_id"),  // tên cột khóa ngoại của bảg trug gian
            inverseJoinColumns = @JoinColumn(name = "technician_id")    // tên cột khóa ngoại của bảg trug gian
    )
    private List<Technician> technicians;

    @ManyToOne(fetch = FetchType.LAZY)  // Many record of entity này lket với One record of entity kia
    private Apartment apartment;    // nullable nếu sự cố ko phải trong căn hộ

    @OneToMany(mappedBy = "repairRequest")
    @OrderBy("createdAt DESC")
    private List<RepairRequestLog> logs;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    private RepairType type;

    @Column(columnDefinition = "TEXT", nullable = false)
    private String description;

//    @Column(columnDefinition = "TEXT")
//    private String technicianNote;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    private RepairRequestStatus currentStatus;

    private List<Integer> floors;
    private String positionDetail;  // nullable nếu sự cố trong căn hộ

    @CreationTimestamp  // tự động gán giá trị thời gian khi record được tạo lần đầu và không cập nhật lại ở các lần UPDATE sau
    private LocalDateTime createdAt;

//    private LocalDateTime completedAt;

//    private String payer;
    private Double repairCost;
}
