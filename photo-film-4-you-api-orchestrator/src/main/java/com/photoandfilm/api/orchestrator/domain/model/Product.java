package com.photoandfilm.api.orchestrator.domain.model;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor

public class Product {
    private String name;
    private String description;
    private Double dailyPrice;
    private String brand;
    private String model;
    private Long categoryId;
}
