package com.myapp.entity;

public enum RepairRequestStatus {
    PENDING,    // chờ technician xac nhan
    ASSIGNED,   // technician da xac nhan
    IN_PROGRESS,
    COMPLETED,
    CANCELLED
}
