package com.devlance.devlancebackend.controller;

import com.devlance.devlancebackend.dto.ApplicationResponse;
import com.devlance.devlancebackend.dto.CreateApplicationRequest;
import com.devlance.devlancebackend.dto.UpdateApplicationStatusRequest;
import com.devlance.devlancebackend.entity.User;
import com.devlance.devlancebackend.repository.UserRepository;
import com.devlance.devlancebackend.service.ApplicationService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/applications")
@RequiredArgsConstructor
public class ApplicationController {
    private final ApplicationService applicationService;
    private final UserRepository userRepository;

    @PostMapping
    public ResponseEntity<?> createApplication(
            @Valid @RequestBody CreateApplicationRequest request,
            Authentication authentication) {
        try {
            System.out.println("=== APPLICATION CONTROLLER DEBUG ===");
            System.out.println("Authenticated user: " + authentication.getName());
            System.out.println("Authorities from token: " + authentication.getAuthorities());
            System.out.println("Request: " + request);
            
            User user = userRepository.findByUsername(authentication.getName())
                    .orElseThrow(() -> new RuntimeException("User not found"));
            
            System.out.println("User ID: " + user.getId());
            System.out.println("User role from DB: " + user.getRole());
            System.out.println("User role name: " + user.getRole().name());
            System.out.println("Is DEVELOPER enum? " + (user.getRole() == User.Role.DEVELOPER));
            
            // Check authorities from JWT token (more reliable)
            boolean isDeveloper = authentication.getAuthorities().stream()
                    .anyMatch(a -> a.getAuthority().equals("ROLE_DEVELOPER"));
            
            System.out.println("Has ROLE_DEVELOPER authority? " + isDeveloper);
            
            // Verify user is a developer using authorities (from JWT token)
            if (!isDeveloper) {
                System.err.println("AUTHORIZATION FAILED: User does not have ROLE_DEVELOPER authority");
                return ResponseEntity.status(403).body(
                    java.util.Map.of("message", "Only developers can submit applications. Your role: " + user.getRole())
                );
            }
            
            ApplicationResponse response = applicationService.createApplication(request, user.getId());
            System.out.println("Application created successfully: " + response.getId());
            
            return ResponseEntity.ok(response);
        } catch (RuntimeException e) {
            System.err.println("ERROR in createApplication: " + e.getMessage());
            e.printStackTrace();
            return ResponseEntity.badRequest().body(
                java.util.Map.of("message", e.getMessage())
            );
        } catch (Exception e) {
            System.err.println("UNEXPECTED ERROR: " + e.getMessage());
            e.printStackTrace();
            return ResponseEntity.status(500).body(
                java.util.Map.of("message", "Internal server error: " + e.getMessage())
            );
        }
    }

    @GetMapping("/developer")
    public ResponseEntity<List<ApplicationResponse>> getDeveloperApplications(Authentication authentication) {
        User user = userRepository.findByUsername(authentication.getName())
                .orElseThrow(() -> new RuntimeException("User not found"));
        
        // Check authorities from JWT token
        boolean isDeveloper = authentication.getAuthorities().stream()
                .anyMatch(a -> a.getAuthority().equals("ROLE_DEVELOPER"));
        
        if (!isDeveloper) {
            return ResponseEntity.status(403).build();
        }
        
        List<ApplicationResponse> applications = applicationService.getApplicationsByDeveloper(user.getId());
        return ResponseEntity.ok(applications);
    }

    @GetMapping("/project/{projectId}")
    @PreAuthorize("hasAnyRole('CLIENT', 'ADMIN')")
    public ResponseEntity<List<ApplicationResponse>> getProjectApplications(@PathVariable Long projectId) {
        List<ApplicationResponse> applications = applicationService.getApplicationsByProject(projectId);
        return ResponseEntity.ok(applications);
    }

    @GetMapping("/client")
    @PreAuthorize("hasRole('CLIENT')")
    public ResponseEntity<List<ApplicationResponse>> getClientApplications(Authentication authentication) {
        User user = userRepository.findByUsername(authentication.getName())
                .orElseThrow(() -> new RuntimeException("User not found"));
        List<ApplicationResponse> applications = applicationService.getApplicationsByClient(user.getId());
        return ResponseEntity.ok(applications);
    }

    @PatchMapping("/{id}/status")
    @PreAuthorize("hasAnyRole('CLIENT', 'ADMIN')")
    public ResponseEntity<ApplicationResponse> updateApplicationStatus(
            @PathVariable Long id,
            @Valid @RequestBody UpdateApplicationStatusRequest request) {
        ApplicationResponse response = applicationService.updateStatus(id, request.getStatus());
        return ResponseEntity.ok(response);
    }
}
