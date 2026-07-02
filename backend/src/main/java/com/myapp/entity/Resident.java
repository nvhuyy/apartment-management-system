package com.myapp.entity;

import jakarta.persistence.*;
import lombok.*;

import java.util.List;

@Entity
@Table(name = "residents")
@Getter
@Setter
@AllArgsConstructor
@NoArgsConstructor
@Builder
public class Resident {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.LAZY)  // Many record of entity này lket với One record of entity kia
    @JoinColumn(name="apt_id")  // chỉ đơn giản là custom metadata cho column lưu foreign key id
    private Apartment apartment;    // column trog db lưu chỉ foreign key id chứ ko phải cả foreign record

    @OneToMany(mappedBy = "resident")
    private List<ResidentDocument> documents;   // FIXME: vi phạm SRP

    @OneToOne
    private Account account;

    private String fullname;
    private String phone;
    private String cccd;
}
