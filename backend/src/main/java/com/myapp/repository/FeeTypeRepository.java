package com.myapp.repository;

import com.myapp.entity.FeeType;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;

import java.util.List;

public interface FeeTypeRepository extends JpaRepository<FeeType, Long> {

    @Query("SELECT DISTINCT f FROM FeeType f LEFT JOIN FETCH f.tiers")
    List<FeeType> findAllWithTiers();
}
