package com.photoandfilm.api.orchestrator.infrastructure.services;

import com.photoandfilm.api.orchestrator.domain.exceptions.ProductCreationException;
import com.photoandfilm.api.orchestrator.domain.model.Product;
import com.photoandfilm.api.orchestrator.infrastructure.clients.ProductFeignClient;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;

@Slf4j
@Service
@RequiredArgsConstructor
public class ProductService {

    private final ProductFeignClient productClient;

    public Long createProduct(String name, String description, Double dailyPrice, String brand, String model, Long categoryId) {
        log.trace("Creating product with name: {}", name);
        try {
            Product product = new Product(name, description, dailyPrice, brand, model, categoryId);
            Long productId = productClient.createProduct(product);
            log.trace("Product created successfully with ID: {}", productId);
            return productId;
        } catch (Exception e) {
            log.error("Error occurred while creating product: {}", e.getMessage(), e);
            throw new ProductCreationException("Failed to create product", e);
        }
    }
}