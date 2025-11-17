package com.photoandfilm.api.orchestrator.infrastructure.clients;

import com.photoandfilm.api.orchestrator.domain.model.Product;
import org.springframework.cloud.openfeign.FeignClient;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;

@FeignClient(name = "product-service", url = "${services.product.url}")
public interface ProductFeignClient {

    @PostMapping("/products")
    Long createProduct(@RequestBody Product product);
}
