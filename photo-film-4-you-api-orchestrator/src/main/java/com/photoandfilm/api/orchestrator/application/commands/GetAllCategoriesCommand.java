package com.photoandfilm.api.orchestrator.application.commands;

import com.photoandfilm.api.orchestrator.domain.model.Category;
import io.github.admiralxy.mediatr.api.Request;

import java.util.List;

public class GetAllCategoriesCommand implements Request<List<Category>> {
}