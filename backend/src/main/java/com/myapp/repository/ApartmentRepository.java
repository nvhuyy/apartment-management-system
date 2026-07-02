package com.myapp.repository;

import com.myapp.dto.apartments.ApartmentInGridWithFloor;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;
import java.util.Optional;
import com.myapp.entity.Apartment;
import org.springframework.data.jpa.repository.Query;

public interface ApartmentRepository extends JpaRepository<Apartment, Long> {
    @Query("""
        SELECT new com.myapp.dto.apartments.ApartmentInGridWithFloor(
            a.floor,
            a.number,
            a.status,
            COUNT(r)
        )
        FROM Apartment a
        LEFT JOIN a.residents r
        GROUP BY a.id, a.number, a.floor, a.status
    """)
    List<ApartmentInGridWithFloor> findApartmentInGridWithFloor();  // with residentCount


    @Query("""
        SELECT a FROM Apartment a
        LEFT JOIN FETCH a.residents r
        WHERE a.number = :number
    """)
    Optional<Apartment> findEagerApartmentByNumber(String number);  // dùng fetch để ko phải select phụ nhiều lần

    Optional<Apartment> findByNumber(String number);    // CRUD theo prop ko phải id thì vẫn phải khai báo trong repo

    @Query("SELECT a.number FROM Apartment a")
    List<String> findAllNumbers();
}
