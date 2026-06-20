package com.eazybytes.eazystore.security;


import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

import java.util.List;

@Configuration
public class PublicPathConfig {
    @Bean
    public List<String> pubicPaths() {
        return List.of("/api/v1/products/**",
                "/api/v1/contacts/**");
    }
}
