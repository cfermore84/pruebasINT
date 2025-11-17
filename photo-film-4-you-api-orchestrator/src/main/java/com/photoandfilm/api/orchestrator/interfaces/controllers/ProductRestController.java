package com.photoandfilm.api.orchestrator.interfaces.controllers;

import com.photoandfilm.api.orchestrator.application.commands.CreateProductCommand;
import io.github.admiralxy.mediatr.api.Mediator;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@Slf4j
@RestController
@RequestMapping("/api/products")
@RequiredArgsConstructor
public class ProductRestController {

    private final Mediator mediator;

    @PostMapping
    public ResponseEntity<Long> createProduct(@RequestBody CreateProductCommand command) {
        log.trace("Received request to create product: {}", command.getName());
        try {
            Long response = mediator.send(command);
            log.trace("Product created successfully with ID: {}", response);
            return ResponseEntity.ok(response);
        } catch (Exception e) {
            log.error("Error occurred while creating product: {}", e.getMessage(), e);
            return ResponseEntity.status(500).build();
        }
    }
}