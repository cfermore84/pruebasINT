package com.photoandfilm.api.orchestrator.interfaces.controllers;

import com.photoandfilm.api.orchestrator.application.commands.GetAllCategoriesCommand;
import com.photoandfilm.api.orchestrator.domain.model.Category;
import io.github.admiralxy.mediatr.api.Mediator;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@Slf4j
@RestController
@RequestMapping("/api/categories")
@RequiredArgsConstructor
public class CategoryRestController {

    private final Mediator mediator;

    @GetMapping
    public ResponseEntity<List<Category>> getAllCategories() {
        log.trace("Received request to fetch all categories");
        try {
            List<Category> categories = mediator.send(new GetAllCategoriesCommand());
            log.trace("Successfully fetched categories");
            return ResponseEntity.ok(categories);
        } catch (Exception e) {
            log.error("Error occurred while fetching categories: {}", e.getMessage(), e);
            return ResponseEntity.status(500).build();
        }
    }
}