package com.myapp.repository;

import com.myapp.entity.TariffTier;
import org.springframework.data.jpa.repository.JpaRepository;

public interface TariffTierRepository extends JpaRepository<TariffTier, Long> {
}
