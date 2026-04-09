package com.devlance.devlancebackend.security;

import jakarta.servlet.ServletException;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import org.springframework.security.access.AccessDeniedException;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.web.access.AccessDeniedHandler;
import org.springframework.stereotype.Component;
import java.io.IOException;

@Component
public class CustomAccessDeniedHandler implements AccessDeniedHandler {
    @Override
    public void handle(HttpServletRequest request, HttpServletResponse response, AccessDeniedException accessDeniedException)
            throws IOException, ServletException {
        
        Authentication auth = SecurityContextHolder.getContext().getAuthentication();
        
        System.err.println("=== ACCESS DENIED DEBUG ===");
        System.err.println("Request URI: " + request.getRequestURI());
        System.err.println("Request Method: " + request.getMethod());
        
        if (auth != null) {
            System.err.println("User: " + auth.getName());
            System.err.println("Authorities: " + auth.getAuthorities());
            System.err.println("Is Authenticated: " + auth.isAuthenticated());
        } else {
            System.err.println("No authentication found");
        }
        
        System.err.println("Exception: " + accessDeniedException.getMessage());
        System.err.println("========================");
        
        response.setStatus(HttpServletResponse.SC_FORBIDDEN);
        response.setContentType("application/json");
        response.getWriter().write("{\"message\": \"Access Denied: " + accessDeniedException.getMessage() + "\"}");
    }
}
