package com.myapp.repository;

import com.myapp.entity.Role;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;
import com.myapp.entity.Account;
import org.springframework.data.jpa.repository.Query;

public interface AccountRepository extends JpaRepository<Account, Long> { // Long là kiểu dl của primary key
    Optional<Account> findByUsername(String username);

    List<Account> findByRole(Role role);

    @Query(value = """
                SELECT a
                FROM Account a
            """,
            countQuery = """
                        SELECT COUNT(a)
                        FROM Account a
                    """)
    Page<Account> getRawAccountPage(Pageable pageable);
}