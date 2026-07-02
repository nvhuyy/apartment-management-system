package com.myapp.entity;

import jakarta.persistence.*;
import lombok.*;

@Entity
@Table(name = "invoice_items")
@Getter
@Setter
@AllArgsConstructor
@NoArgsConstructor
@Builder
public class InvoiceItem {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "invoice_id")
    private Invoice invoice;

    @ManyToOne(fetch = FetchType.LAZY)
    private FeeType type;

    private Integer quantity;
    private Long moneyAmount;
//    private Long unitPrice; // lưu đơn giá vào hóa đơn lúc phát sinh để giữ lịch sử nhưng Tiered
}
