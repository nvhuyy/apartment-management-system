package com.myapp.entity;

import jakarta.persistence.*;
import lombok.*;

import java.time.LocalDateTime;

@Entity
@Table(name = "transactions")
@Getter
@Setter
@AllArgsConstructor
@NoArgsConstructor
@Builder
public class Transaction {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @OneToOne
    @JoinColumn(name = "invoice_id")
    private Invoice invoice;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    private PayMethod method;

    private Long moneyAmount;
    private String note;    // manager note
//    private String senderName;
//    private String sendContent;

//    @Column(unique = true)
//    private String transactionCode;

//    @CreationTimestamp // tự động gán giá trị thời gian khi record được tạo lần đầu và không cập nhật lại ở các lần UPDATE sau
    private LocalDateTime paidAt;
}
