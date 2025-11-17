package com.photoandfilm.api.orchestrator.application.commandhandlers;

import com.photoandfilm.api.orchestrator.application.commands.CreateProductCommand;
import com.photoandfilm.api.orchestrator.infrastructure.services.ProductService;
import io.github.admiralxy.mediatr.api.handler.RequestHandler;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Component;

@Slf4j
@Component
@RequiredArgsConstructor
public class CreateProductCommandHandler implements RequestHandler<CreateProductCommand, Long> {

    private final ProductService productService;

    @Override
    public Long handle(CreateProductCommand request) {
        log.trace("Handling CreateProductCommand for product: {}", request.getName());
        Long productId = productService.createProduct(
                request.getName(),
                request.getDescription(),
                request.getDailyPrice(),
                request.getBrand(),
                request.getModel(),
                request.getCategoryId()
        );
        log.trace("CreateProductCommand handled successfully, created product ID: {}", productId);
        return productId;
    }
}