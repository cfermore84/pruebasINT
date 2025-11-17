package com.photoandfilm.api.orchestrator.domain.exceptions;

public class CategoryFetchException extends RuntimeException {
    public CategoryFetchException(String message) {
        super(message);
    }

    public CategoryFetchException(String message, Throwable cause) {
        super(message, cause);
    }
}