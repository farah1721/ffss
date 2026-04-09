package com.devlance.devlancebackend.service;

import com.devlance.devlancebackend.entity.Project;
import com.devlance.devlancebackend.repository.ProjectRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import java.util.List;

@Service
@RequiredArgsConstructor
public class ProjectService {
    private final ProjectRepository projectRepository;

    public List<Project> getAll() {
        return projectRepository.findAll();
    }

    public Project getById(Long id) {
        return projectRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Project not found"));
    }

    public Project create(Project project) {
        return projectRepository.save(project);
    }

    public Project update(Long id, Project project) {
        Project existing = getById(id);
        existing.setTitle(project.getTitle());
        existing.setDescription(project.getDescription());
        existing.setImageUrl(project.getImageUrl());
        existing.setProjectUrl(project.getProjectUrl());
        existing.setTechnologies(project.getTechnologies());
        if (project.getStatus() != null) {
            existing.setStatus(project.getStatus());
        }
        return projectRepository.save(existing);
    }

    public Project updateStatus(Long id, Project.Status status) {
        Project project = getById(id);
        project.setStatus(status);
        return projectRepository.save(project);
    }

    public void delete(Long id) {
        projectRepository.deleteById(id);
    }
}
