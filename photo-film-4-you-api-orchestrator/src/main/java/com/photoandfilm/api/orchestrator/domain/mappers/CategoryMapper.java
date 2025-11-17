package com.photoandfilm.api.orchestrator.domain.mappers;

import com.photoandfilm.api.orchestrator.domain.dto.CategoryDTO;
import com.photoandfilm.api.orchestrator.domain.model.Category;
import org.springframework.stereotype.Component;

import java.util.List;
import java.util.stream.Collectors;

@Component
public class CategoryMapper {

    public Category toDomain(CategoryDTO dto) {
        return new Category(dto.getId(), dto.getName(), dto.getDescription(), dto.getParentId());
    }

    public List<Category> toDomainList(List<CategoryDTO> dtos) {
        return dtos.stream().map(this::toDomain).collect(Collectors.toList());
    }
}