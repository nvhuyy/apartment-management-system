package com.myapp.repository;

import com.myapp.entity.Meter;
import com.myapp.entity.MeterType;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface MeterRepository extends JpaRepository<Meter, Long> {

    List<Meter> findByType(MeterType type);
}
