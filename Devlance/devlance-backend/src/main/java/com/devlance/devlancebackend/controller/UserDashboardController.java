package com.devlance.devlancebackend.controller;

import com.devlance.devlancebackend.entity.*;
import com.devlance.devlancebackend.repository.*;
import com.devlance.devlancebackend.security.JwtUtil;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.bind.annotation.*;

import java.util.*;
import java.util.stream.Collectors;

@RestController
@RequestMapping("/api/user")
@RequiredArgsConstructor
@CrossOrigin(origins = {"http://localhost:3000", "http://localhost:4200"})
public class UserDashboardController {

    private final ProjectRepository projectRepository;
    private final SavedProjectRepository savedProjectRepository;
    private final ProjectFileRepository projectFileRepository;
    private final ProjectCommentRepository projectCommentRepository;
    private final NotificationRepository notificationRepository;
    private final ActivityLogRepository activityLogRepository;
    private final UserRepository userRepository;
    private final JwtUtil jwtUtil;

    @GetMapping("/dashboard/stats")
    @PreAuthorize("hasAnyRole('USER', 'CLIENT', 'DEVELOPER')")
    public ResponseEntity<Map<String, Object>> getDashboardStats(@RequestHeader("Authorization") String token) {
        Long userId = getUserIdFromToken(token);
        
        List<Project> userProjects = projectRepository.findAll().stream()
            .filter(p -> userId.equals(p.getClientId()) || userId.equals(p.getDeveloperId()))
            .collect(Collectors.toList());
        
        long totalProjects = userProjects.size();
        long activeProjects = userProjects.stream().filter(p -> p.getStatus() == Project.Status.ONGOING).count();
        long completedProjects = userProjects.stream().filter(p -> p.getStatus() == Project.Status.COMPLETED).count();
        long pendingProjects = userProjects.stream().filter(p -> p.getStatus() == Project.Status.PENDING).count();
        
        Map<String, Object> stats = new HashMap<>();
        stats.put("totalProjects", totalProjects);
        stats.put("activeProjects", activeProjects);
        stats.put("completedProjects", completedProjects);
        stats.put("pendingProjects", pendingProjects);
        
        return ResponseEntity.ok(stats);
    }

    @GetMapping("/projects")
    @PreAuthorize("hasAnyRole('USER', 'CLIENT', 'DEVELOPER')")
    public ResponseEntity<List<Project>> getUserProjects(@RequestHeader("Authorization") String token) {
        Long userId = getUserIdFromToken(token);
        
        List<Project> projects = projectRepository.findAll().stream()
            .filter(p -> userId.equals(p.getClientId()) || userId.equals(p.getDeveloperId()))
            .sorted((a, b) -> b.getCreatedAt().compareTo(a.getCreatedAt()))
            .collect(Collectors.toList());
        
        return ResponseEntity.ok(projects);
    }

    @GetMapping("/projects/{id}")
    @PreAuthorize("hasAnyRole('USER', 'CLIENT', 'DEVELOPER')")
    public ResponseEntity<Project> getProjectById(@PathVariable Long id) {
        return projectRepository.findById(id)
            .map(ResponseEntity::ok)
            .orElse(ResponseEntity.notFound().build());
    }

    @PostMapping("/projects")
    @PreAuthorize("hasAnyRole('USER', 'CLIENT', 'DEVELOPER')")
    public ResponseEntity<Project> createProject(@RequestBody Project project, @RequestHeader("Authorization") String token) {
        Long userId = getUserIdFromToken(token);
        project.setClientId(userId);
        project.setStatus(Project.Status.PENDING);
        Project saved = projectRepository.save(project);
        return ResponseEntity.ok(saved);
    }

    @PutMapping("/projects/{id}")
    @PreAuthorize("hasAnyRole('USER', 'CLIENT', 'DEVELOPER')")
    public ResponseEntity<Project> updateProject(@PathVariable Long id, @RequestBody Project project) {
        return projectRepository.findById(id)
            .map(existing -> {
                existing.setTitle(project.getTitle());
                existing.setDescription(project.getDescription());
                existing.setImageUrl(project.getImageUrl());
                existing.setProjectUrl(project.getProjectUrl());
                existing.setTechnologies(project.getTechnologies());
                existing.setBudget(project.getBudget());
                return ResponseEntity.ok(projectRepository.save(existing));
            })
            .orElse(ResponseEntity.notFound().build());
    }

    @DeleteMapping("/projects/{id}")
    @PreAuthorize("hasAnyRole('USER', 'CLIENT', 'DEVELOPER')")
    public ResponseEntity<Void> deleteProject(@PathVariable Long id) {
        projectRepository.deleteById(id);
        return ResponseEntity.ok().build();
    }

    @PatchMapping("/projects/{id}/status")
    @PreAuthorize("hasAnyRole('USER', 'CLIENT', 'DEVELOPER')")
    public ResponseEntity<Project> updateProjectStatus(@PathVariable Long id, @RequestBody Map<String, String> body) {
        return projectRepository.findById(id)
            .map(project -> {
                project.setStatus(Project.Status.valueOf(body.get("status")));
                return ResponseEntity.ok(projectRepository.save(project));
            })
            .orElse(ResponseEntity.notFound().build());
    }

    @PatchMapping("/projects/{id}/progress")
    @PreAuthorize("hasAnyRole('USER', 'CLIENT', 'DEVELOPER')")
    public ResponseEntity<Project> updateProjectProgress(@PathVariable Long id, @RequestBody Map<String, Integer> body) {
        return projectRepository.findById(id)
            .map(project -> ResponseEntity.ok(projectRepository.save(project)))
            .orElse(ResponseEntity.notFound().build());
    }

    @GetMapping("/saved-projects")
    @PreAuthorize("hasAnyRole('USER', 'CLIENT', 'DEVELOPER')")
    public ResponseEntity<List<Project>> getSavedProjects(@RequestHeader("Authorization") String token) {
        Long userId = getUserIdFromToken(token);
        
        List<Long> savedProjectIds = savedProjectRepository.findByUserId(userId).stream()
            .map(SavedProject::getProjectId)
            .collect(Collectors.toList());
        
        List<Project> projects = projectRepository.findAllById(savedProjectIds);
        return ResponseEntity.ok(projects);
    }

    @PostMapping("/saved-projects/{projectId}")
    @PreAuthorize("hasAnyRole('USER', 'CLIENT', 'DEVELOPER')")
    public ResponseEntity<Void> saveProject(@PathVariable Long projectId, @RequestHeader("Authorization") String token) {
        Long userId = getUserIdFromToken(token);
        
        if (savedProjectRepository.findByUserIdAndProjectId(userId, projectId).isEmpty()) {
            SavedProject saved = new SavedProject();
            saved.setUserId(userId);
            saved.setProjectId(projectId);
            savedProjectRepository.save(saved);
        }
        
        return ResponseEntity.ok().build();
    }

    @DeleteMapping("/saved-projects/{projectId}")
    @Transactional
    @PreAuthorize("hasAnyRole('USER', 'CLIENT', 'DEVELOPER')")
    public ResponseEntity<Void> unsaveProject(@PathVariable Long projectId, @RequestHeader("Authorization") String token) {
        Long userId = getUserIdFromToken(token);
        savedProjectRepository.deleteByUserIdAndProjectId(userId, projectId);
        return ResponseEntity.ok().build();
    }

    @GetMapping("/projects/{projectId}/files")
    @PreAuthorize("hasAnyRole('USER', 'CLIENT', 'DEVELOPER')")
    public ResponseEntity<List<ProjectFile>> getProjectFiles(@PathVariable Long projectId) {
        return ResponseEntity.ok(projectFileRepository.findByProjectId(projectId));
    }

    @PostMapping("/projects/{projectId}/files")
    @PreAuthorize("hasAnyRole('USER', 'CLIENT', 'DEVELOPER')")
    public ResponseEntity<ProjectFile> uploadFile(@PathVariable Long projectId, @RequestBody ProjectFile file, @RequestHeader("Authorization") String token) {
        Long userId = getUserIdFromToken(token);
        file.setProjectId(projectId);
        file.setUploadedBy(userId);
        return ResponseEntity.ok(projectFileRepository.save(file));
    }

    @DeleteMapping("/files/{fileId}")
    @PreAuthorize("hasAnyRole('USER', 'CLIENT', 'DEVELOPER')")
    public ResponseEntity<Void> deleteFile(@PathVariable Long fileId) {
        projectFileRepository.deleteById(fileId);
        return ResponseEntity.ok().build();
    }

    @GetMapping("/projects/{projectId}/comments")
    @PreAuthorize("hasAnyRole('USER', 'CLIENT', 'DEVELOPER')")
    public ResponseEntity<List<ProjectComment>> getProjectComments(@PathVariable Long projectId) {
        return ResponseEntity.ok(projectCommentRepository.findByProjectIdOrderByCreatedAtDesc(projectId));
    }

    @PostMapping("/projects/{projectId}/comments")
    @PreAuthorize("hasAnyRole('USER', 'CLIENT', 'DEVELOPER')")
    public ResponseEntity<ProjectComment> addComment(@PathVariable Long projectId, @RequestBody Map<String, String> body, @RequestHeader("Authorization") String token) {
        Long userId = getUserIdFromToken(token);
        User user = userRepository.findById(userId).orElseThrow();
        
        ProjectComment comment = new ProjectComment();
        comment.setProjectId(projectId);
        comment.setUserId(userId);
        comment.setUsername(user.getUsername());
        comment.setContent(body.get("content"));
        
        return ResponseEntity.ok(projectCommentRepository.save(comment));
    }

    @GetMapping("/notifications")
    @PreAuthorize("hasAnyRole('USER', 'CLIENT', 'DEVELOPER')")
    public ResponseEntity<List<Notification>> getNotifications(@RequestHeader("Authorization") String token) {
        Long userId = getUserIdFromToken(token);
        return ResponseEntity.ok(notificationRepository.findByUserIdOrderByCreatedAtDesc(userId));
    }

    @PatchMapping("/notifications/{id}/read")
    @PreAuthorize("hasAnyRole('USER', 'CLIENT', 'DEVELOPER')")
    public ResponseEntity<Void> markNotificationAsRead(@PathVariable Long id) {
        notificationRepository.findById(id).ifPresent(notification -> {
            notification.setRead(true);
            notificationRepository.save(notification);
        });
        return ResponseEntity.ok().build();
    }

    @DeleteMapping("/notifications/{id}")
    @PreAuthorize("hasAnyRole('USER', 'CLIENT', 'DEVELOPER')")
    public ResponseEntity<Void> deleteNotification(@PathVariable Long id) {
        notificationRepository.deleteById(id);
        return ResponseEntity.ok().build();
    }

    @GetMapping("/activity")
    @PreAuthorize("hasAnyRole('USER', 'CLIENT', 'DEVELOPER')")
    public ResponseEntity<List<ActivityLog>> getUserActivity(@RequestHeader("Authorization") String token) {
        Long userId = getUserIdFromToken(token);
        
        return ResponseEntity.ok(activityLogRepository.findAll().stream()
            .filter(log -> userId.equals(log.getUserId()))
            .sorted((a, b) -> b.getCreatedAt().compareTo(a.getCreatedAt()))
            .limit(50)
            .collect(Collectors.toList()));
    }

    @GetMapping("/profile")
    @PreAuthorize("hasAnyRole('USER', 'CLIENT', 'DEVELOPER')")
    public ResponseEntity<User> getProfile(@RequestHeader("Authorization") String token) {
        Long userId = getUserIdFromToken(token);
        return userRepository.findById(userId)
            .map(ResponseEntity::ok)
            .orElse(ResponseEntity.notFound().build());
    }

    @PutMapping("/profile")
    @PreAuthorize("hasAnyRole('USER', 'CLIENT', 'DEVELOPER')")
    public ResponseEntity<User> updateProfile(@RequestBody User user, @RequestHeader("Authorization") String token) {
        Long userId = getUserIdFromToken(token);
        
        return userRepository.findById(userId)
            .map(existing -> {
                existing.setName(user.getName());
                existing.setEmail(user.getEmail());
                return ResponseEntity.ok(userRepository.save(existing));
            })
            .orElse(ResponseEntity.notFound().build());
    }

    private Long getUserIdFromToken(String token) {
        String jwt = token.replace("Bearer ", "");
        String username = jwtUtil.extractUsername(jwt);
        return userRepository.findByUsername(username)
            .orElseThrow(() -> new RuntimeException("User not found"))
            .getId();
    }
}
