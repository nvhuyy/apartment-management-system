package com.myapp.repository;

import com.myapp.dto.PieSliceDto;
import com.myapp.entity.Account;
import com.myapp.entity.RepairRequest;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.EntityGraph;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.JpaSpecificationExecutor;
import org.springframework.data.jpa.repository.Query;

import java.util.List;

public interface RepairRequestRepository extends JpaRepository<RepairRequest, Long>, JpaSpecificationExecutor<RepairRequest> {

    @Query(value = """
                SELECT DISTINCT rr
                FROM RepairRequest rr
                LEFT JOIN FETCH rr.createdBy cb
                LEFT JOIN FETCH rr.technicians t
                LEFT JOIN FETCH t.account
            """,
            countQuery = """
                SELECT COUNT(rr)
                FROM RepairRequest rr
            """ // countQuery để tính metadata của page, tách riêng để đỡ tốn hiệu năng join fetch
    )
    Page<RepairRequest> getRequestPage(Pageable pageable);

    @Query(value = """
                SELECT DISTINCT rr
                FROM RepairRequest rr
                LEFT JOIN FETCH rr.createdBy cb
                LEFT JOIN FETCH rr.technicians t
                LEFT JOIN FETCH t.account
                WHERE cb = :acc
            """,
            countQuery = """
                SELECT COUNT(rr)
                FROM RepairRequest rr
                WHERE rr.createdBy = :acc
            """ // countQuery để tính metadata của page, tách riêng để đỡ tốn hiệu năng join fetch
    )
    Page<RepairRequest> getRequestPageOfResident(Account acc, Pageable pageable);

    @Query("""
        SELECT new com.myapp.dto.PieSliceDto(
            STR(rr.type), COUNT(rr)
        ) FROM RepairRequest rr
        GROUP BY rr.type
    """)    // hàm COUNT() trả về kiểu Long
    List<PieSliceDto> countRequestsGroupByType();


    @EntityGraph(attributePaths = {
            "createdBy",
            "technicians",
            "technicians.account"
    })
    @Query("""
        SELECT DISTINCT rr
        FROM RepairRequest rr
        JOIN rr.technicians t
        WHERE t.account.username = :technicianUsername
    """)
    Page<RepairRequest> getRequestPageByTechnicianUsername(
            String technicianUsername,
            Pageable pageable
    );
}
