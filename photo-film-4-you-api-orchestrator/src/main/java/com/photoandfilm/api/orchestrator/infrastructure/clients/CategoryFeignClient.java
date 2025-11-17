package com.photoandfilm.api.orchestrator.infrastructure.clients;

import com.photoandfilm.api.orchestrator.domain.dto.CategoryDTO;
import org.springframework.cloud.openfeign.FeignClient;
import org.springframework.web.bind.annotation.GetMapping;

import java.util.List;

@FeignClient(name = "category-service", url = "${services.product.url}")
public interface CategoryFeignClient {

    @GetMapping("/categories")
    List<CategoryDTO> getAllCategories();
}