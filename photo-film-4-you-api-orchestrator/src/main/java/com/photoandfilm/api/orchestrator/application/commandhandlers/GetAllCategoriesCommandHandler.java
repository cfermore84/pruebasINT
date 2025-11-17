package com.photoandfilm.api.orchestrator.application.commandhandlers;

import com.photoandfilm.api.orchestrator.application.commands.GetAllCategoriesCommand;
import com.photoandfilm.api.orchestrator.domain.mappers.CategoryMapper;
import com.photoandfilm.api.orchestrator.domain.model.Category;
import com.photoandfilm.api.orchestrator.infrastructure.clients.CategoryFeignClient;
import io.github.admiralxy.mediatr.api.handler.RequestHandler;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import lombok.var;
import org.springframework.stereotype.Component;

import java.util.List;

@Slf4j
@Component
@RequiredArgsConstructor
public class GetAllCategoriesCommandHandler implements RequestHandler<GetAllCategoriesCommand, List<Category>> {

    private final CategoryFeignClient categoryFeignClient;
    private final CategoryMapper categoryMapper;

    @Override
    public List<Category> handle(GetAllCategoriesCommand request) {
        log.trace("Handling GetAllCategoriesCommand");
        try {
            var response = categoryFeignClient.getAllCategories();
            var categories = categoryMapper.toDomainList(response);
            log.trace("Successfully handled GetAllCategoriesCommand");
            return categories;
        } catch (Exception e) {
            log.error("Error occurred while handling GetAllCategoriesCommand: {}", e.getMessage(), e);
            throw e;
        }
    }
}