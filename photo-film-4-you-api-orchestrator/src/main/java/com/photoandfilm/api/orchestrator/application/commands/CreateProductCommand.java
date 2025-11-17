package com.photoandfilm.api.orchestrator.application.commands;

import io.github.admiralxy.mediatr.api.Request;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class CreateProductCommand implements Request<Long> {
    private String name;
    private String description;
    private Double dailyPrice;
    private String brand;
    private String model;
    private Long categoryId;
}