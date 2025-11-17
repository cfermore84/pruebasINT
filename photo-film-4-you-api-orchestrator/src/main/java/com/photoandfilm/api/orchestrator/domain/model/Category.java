package com.photoandfilm.api.orchestrator.domain.model;

import lombok.AllArgsConstructor;
import lombok.Data;

@Data
@AllArgsConstructor
public class Category {
    private Long id;
    private String name;
    private String description;
    private Long parentId;
}