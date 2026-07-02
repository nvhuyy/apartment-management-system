package com.myapp.repository;

import com.myapp.entity.ResidentDocument;
import org.springframework.data.jpa.repository.JpaRepository;

public interface ResidentDocumentRepository extends JpaRepository<ResidentDocument, Long> {
}
