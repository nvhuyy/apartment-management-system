package com.myapp.repository;

import com.myapp.dto.PieSliceDto;
import com.myapp.entity.Account;
import com.myapp.entity.BillingPeriod;
import com.myapp.entity.Invoice;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;

import java.util.List;

public interface InvoiceRepository extends JpaRepository<Invoice, Long> {

    @Query(value = """
                SELECT i
                FROM Invoice i
                LEFT JOIN FETCH i.apartment
                LEFT JOIN FETCH i.period
            """,
            countQuery = """
                SELECT COUNT(i)
                FROM Invoice i
            """)
    Page<Invoice> getRawInvoicePage(Pageable pageable);

    @Query(value = """
                SELECT i
                FROM Invoice i
                LEFT JOIN FETCH i.apartment a
                LEFT JOIN FETCH i.period
                WHERE a.acc = :acc
            """,
            countQuery = """
                SELECT COUNT(i)
                FROM Invoice i
                JOIN i.apartment a
                WHERE a.acc = :acc
            """)
    Page<Invoice> getRawInvoicePageOfApt(Account acc, Pageable pageable);


    @Query("""
                SELECT new com.myapp.dto.PieSliceDto(
                    STR(i.status), COUNT(i)
                ) FROM Invoice i
                WHERE i.period = :period
                GROUP BY i.status
            """)
        // hàm COUNT() trả về kiểu Long
    List<PieSliceDto> countInvoicesGroupByStatus(BillingPeriod period);
}
