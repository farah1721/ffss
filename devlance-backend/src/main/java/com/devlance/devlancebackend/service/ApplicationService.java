package com.devlance.devlancebackend.service;

import com.devlance.devlancebackend.dto.ApplicationResponse;
import com.devlance.devlancebackend.dto.CreateApplicationRequest;
import com.devlance.devlancebackend.entity.Application;
import com.devlance.devlancebackend.entity.Project;
import com.devlance.devlancebackend.entity.User;
import com.devlance.devlancebackend.repository.ApplicationRepository;
import com.devlance.devlancebackend.repository.ProjectRepository;
import com.devlance.devlancebackend.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class ApplicationService {
    private final ApplicationRepository applicationRepository;
    private final UserRepository userRepository;
    private final ProjectRepository projectRepository;

    @Transactional
    public ApplicationResponse createApplication(CreateApplicationRequest request, Long developerId) {
        System.out.println("=== CREATE APPLICATION DEBUG ===");
        System.out.println("Developer ID: " + developerId);
        System.out.println("Project ID: " + request.getProjectId());
        System.out.println("Cover Letter length: " + (request.getCoverLetter() != null ? request.getCoverLetter().length() : 0));
        System.out.println("Bid Amount: " + request.getBidAmount());
        System.out.println("Delivery Time: " + request.getDeliveryTime());
        
        // Check if already applied
        if (applicationRepository.existsByProjectIdAndDeveloperId(request.getProjectId(), developerId)) {
            System.out.println("ERROR: Developer already applied to this project");
            throw new RuntimeException("You have already applied to this project");
        }
        
        // Verify project exists
        Project project = projectRepository.findById(request.getProjectId())
            .orElseThrow(() -> {
                System.out.println("ERROR: Project not found: " + request.getProjectId());
                return new RuntimeException("Project not found");
            });
        System.out.println("Project found: " + project.getTitle());
        System.out.println("Project client ID: " + project.getClientId());
        
        // Verify developer exists
        User developer = userRepository.findById(developerId)
            .orElseThrow(() -> {
                System.out.println("ERROR: Developer not found: " + developerId);
                return new RuntimeException("Developer not found");
            });
        System.out.println("Developer found: " + developer.getUsername());

        Application application = new Application();
        application.setProjectId(request.getProjectId());
        application.setDeveloperId(developerId);
        application.setCoverLetter(request.getCoverLetter());
        application.setBidAmount(request.getBidAmount());
        application.setDeliveryTime(request.getDeliveryTime());
        application.setStatus(Application.Status.PENDING);

        Application saved = applicationRepository.save(application);
        System.out.println("SUCCESS: Application saved with ID: " + saved.getId());
        
        return mapToResponse(saved);
    }

    public List<ApplicationResponse> getApplicationsByProject(Long projectId) {
        return applicationRepository.findByProjectId(projectId)
                .stream()
                .map(this::mapToResponse)
                .collect(Collectors.toList());
    }

    public List<ApplicationResponse> getApplicationsByDeveloper(Long developerId) {
        return applicationRepository.findByDeveloperId(developerId)
                .stream()
                .map(this::mapToResponse)
                .collect(Collectors.toList());
    }

    public List<ApplicationResponse> getApplicationsByClient(Long clientId) {
        return applicationRepository.findByProjectClientId(clientId)
                .stream()
                .map(this::mapToResponse)
                .collect(Collectors.toList());
    }

    @Transactional
    public ApplicationResponse updateStatus(Long applicationId, String status) {
        Application application = applicationRepository.findById(applicationId)
                .orElseThrow(() -> new RuntimeException("Application not found"));

        application.setStatus(Application.Status.valueOf(status));
        Application updated = applicationRepository.save(application);
        return mapToResponse(updated);
    }

    private ApplicationResponse mapToResponse(Application application) {
        User developer = userRepository.findById(application.getDeveloperId()).orElse(null);
        Project project = projectRepository.findById(application.getProjectId()).orElse(null);

        ApplicationResponse response = new ApplicationResponse();
        response.setId(application.getId());
        response.setProjectId(application.getProjectId());
        response.setProjectTitle(project != null ? project.getTitle() : "Unknown");
        response.setDeveloperId(application.getDeveloperId());
        response.setDeveloperName(developer != null ? developer.getName() : "Unknown");
        response.setDeveloperEmail(developer != null ? developer.getEmail() : "Unknown");
        response.setCoverLetter(application.getCoverLetter());
        response.setBidAmount(application.getBidAmount());
        response.setDeliveryTime(application.getDeliveryTime());
        response.setStatus(application.getStatus().name());
        response.setCreatedAt(application.getCreatedAt());
        return response;
    }
}
