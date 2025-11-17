package com.photoandfilm.api.orchestrator;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.cloud.openfeign.EnableFeignClients;

@SpringBootApplication(scanBasePackages = "com.photoandfilm.api.orchestrator")
@EnableFeignClients(basePackages = "com.photoandfilm.api.orchestrator.infrastructure.clients")
public class ApiOrchestratorApplication {
    public static void main(String[] args) {
        SpringApplication.run(ApiOrchestratorApplication.class, args);
    }
}