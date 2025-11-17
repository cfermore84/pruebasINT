package com.photoandfilm.api.orchestrator.infrastructure.services;

import com.photoandfilm.api.orchestrator.domain.dto.CategoryDTO;
import com.photoandfilm.api.orchestrator.domain.exceptions.CategoryFetchException;
import com.photoandfilm.api.orchestrator.domain.mappers.CategoryMapper;
import com.photoandfilm.api.orchestrator.infrastructure.clients.CategoryFeignClient;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;

import java.util.List;

@Slf4j
@Service
@RequiredArgsConstructor
public class CategoryService {

    private final CategoryFeignClient categoryFeignClient;
    private final CategoryMapper categoryMapper;

    public List<CategoryDTO> getAllCategories() {
        log.trace("Fetching all categories from CategoryFeignClient");
        try {
            List<CategoryDTO> response = categoryFeignClient.getAllCategories();
            log.trace("Successfully fetched and mapped categories");
            return response;
        } catch (Exception e) {
            log.error("Error occurred while fetching categories: {}", e.getMessage(), e);
            throw new CategoryFetchException("Failed to fetch categories", e);
        }
    }
}