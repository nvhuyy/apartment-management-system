package com.myapp.repository;

import com.myapp.dto.residents.ResidentDto;
import com.myapp.entity.Resident;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
// import org.springframework.lang.NonNull;

import java.util.List;

public interface ResidentRepository extends JpaRepository<Resident, Long> {
    @Query("""
        SELECT new com.myapp.dto.residents.ResidentDto(
            r.id, r.fullname, r.phone, a.number
        ) FROM Resident r
        LEFT JOIN r.apartment a
    """)  // ko có dòg left join thì sẽ mặc định là inner join
    List<ResidentDto> findResidentDto();


    @Query("""
        SELECT new com.myapp.dto.residents.ResidentDto(
            r.id, r.fullname, r.phone, r.apartment.number
        )
        FROM Resident r
        LEFT JOIN r.apartment a
        WHERE r.fullname LIKE %:filterFullname%
    """)    // phải có left join để lấy cả khi apartment=null
    Page<ResidentDto> findResidentPage(
            @Param("filterFullname") String filterFullname,
            Pageable pageable
    );
}
