package com.myapp.repository;

import com.myapp.entity.Invoice;
import com.myapp.entity.Transaction;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;

public interface TransactionRepository extends JpaRepository<Transaction, Long> {

    @Query(value = """
                SELECT t
                FROM Transaction t
                LEFT JOIN FETCH t.invoice
            """,
            countQuery = """
                SELECT COUNT(t)
                FROM Transaction t
            """)
    Page<Transaction> getRawTransactionPage(Pageable pageable);
}
