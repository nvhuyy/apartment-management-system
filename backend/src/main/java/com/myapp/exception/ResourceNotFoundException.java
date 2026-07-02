package com.myapp.exception;

public class ResourceNotFoundException extends RuntimeException {
//    private String resourceName;

    public ResourceNotFoundException(String resourceName, String fieldName, Object fieldValue) {
        super(String.format("%s có %s là %s không được tìm thấy.", resourceName, fieldName, fieldValue));
//        this.resourceName = resourceName;
    }
}
