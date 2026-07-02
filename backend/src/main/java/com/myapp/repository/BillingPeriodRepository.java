package com.myapp.repository;

import com.myapp.entity.BillingPeriod;

import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;

public interface BillingPeriodRepository extends JpaRepository<BillingPeriod, Long> {

    Optional<BillingPeriod> findByTitle(String title);
}
