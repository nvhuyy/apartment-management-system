package com.myapp.repository;

import com.myapp.entity.RepairRequestLog;
import org.springframework.data.jpa.repository.JpaRepository;

public interface RepairRequestLogRepository extends JpaRepository<RepairRequestLog, Long> {
}
