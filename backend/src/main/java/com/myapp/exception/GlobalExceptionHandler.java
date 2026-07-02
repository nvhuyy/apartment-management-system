package com.myapp.exception;

import com.myapp.dto.ResBody;
import lombok.extern.slf4j.Slf4j;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.ExceptionHandler;
import org.springframework.web.bind.annotation.RestControllerAdvice;

@Slf4j
@RestControllerAdvice
public class GlobalExceptionHandler {

    @ExceptionHandler(InvalidPasswordException.class)
    public ResponseEntity<ResBody<Void>> handleInvalidPassword() {
        return ResponseEntity.status(401)
                .body(new ResBody<>("Thông tin tài khoản không đúng", null));
    }

    @ExceptionHandler(ResourceNotFoundException.class)
    public ResponseEntity<ResBody<Void>> handleResourceNotFound(ResourceNotFoundException ex) {
        return ResponseEntity.status(404)
                .body(new ResBody<>(ex.getMessage(), null));
    }

    @ExceptionHandler(InvalidExcelFileException.class)
    public ResponseEntity<ResBody<Void>> handleInvalidExcelFile(
            InvalidExcelFileException ex
    ) {
        return ResponseEntity.badRequest()
                .body(new ResBody<>(ex.getMessage(), null));
    }

    @ExceptionHandler(Exception.class)
    public ResponseEntity<ResBody<Void>> handleException(
            Exception ex
    ) {
        log.error("Unexpected error", ex);
        return ResponseEntity.status(500)
                .body(new ResBody<>("Đã xảy ra lỗi hệ thống", null));
    }
}
