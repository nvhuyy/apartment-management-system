package com.myapp.entity;

import jakarta.persistence.*;
import lombok.*;
import java.util.List;

@Entity
@Table(name = "apartments")
@Getter
@Setter
@AllArgsConstructor
@NoArgsConstructor
@Builder
public class Apartment {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;    // chỉ pvu db

    @Column(unique = true, nullable = false)
    private String number;

    private Integer floor; // chỉ cần Integer thôi
    private Integer area;    // m2

    @Enumerated(EnumType.STRING)
    private ApartmentStatus status;

    // One record của entity này lket với Many record của entity kia, chỉ có ý nghĩa trong code java chứ db ko lưu gì
    @OneToMany(mappedBy = "apartment")  // mappedBy: entity này đc map bởi prop tên j trog entity kia
    private List<Resident> residents;

    @OneToOne
    private Account acc;

//    @OneToOne(fetch = FetchType.LAZY)
//    private Resident owner; // db chỉ lưu foreign key id
}
