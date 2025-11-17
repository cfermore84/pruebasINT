package com.photoandfilm.api.orchestrator;


import io.github.admiralxy.mediatr.api.Mediator;
import io.github.admiralxy.mediatr.api.PipelineBehavior;
import io.github.admiralxy.mediatr.core.MediatorImpl;
import io.github.admiralxy.mediatr.api.handler.RequestHandler;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.context.ApplicationContext;

import java.lang.reflect.ParameterizedType;
import java.util.*;
import java.util.concurrent.Executor;
import java.util.concurrent.Executors;

@Configuration
public class ApplicationConfiguration {

    private final ApplicationContext context;

    public ApplicationConfiguration(ApplicationContext context) {
        this.context = context;
    }

    @Bean
    public Mediator mediator() {
        Map<String, RequestHandler> handlerBeans = context.getBeansOfType(RequestHandler.class);

        Map<Class<?>, Object> requestHandlers = new HashMap<>();
        for (RequestHandler<?, ?> handler : handlerBeans.values()) {
            Class<?> requestType = (Class<?>) ((ParameterizedType) handler.getClass()
                    .getGenericInterfaces()[0])
                    .getActualTypeArguments()[0];
            requestHandlers.put(requestType, handler);
        }

        Map<Class<?>, List<Object>> notificationHandlers = new HashMap<>();
        List<PipelineBehavior> pipeline = new ArrayList<>();
        Executor executor = Executors.newFixedThreadPool(4);

        return new MediatorImpl(requestHandlers, notificationHandlers, pipeline, executor);
    }
}