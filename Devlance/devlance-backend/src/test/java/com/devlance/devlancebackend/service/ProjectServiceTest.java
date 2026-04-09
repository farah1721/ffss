package com.devlance.devlancebackend.service;

import com.devlance.devlancebackend.entity.Project;
import com.devlance.devlancebackend.repository.ProjectRepository;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;
import java.util.Optional;
import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.*;

@ExtendWith(MockitoExtension.class)
class ProjectServiceTest {
    @Mock
    private ProjectRepository projectRepository;
    @InjectMocks
    private ProjectService projectService;

    @Test
    void create_Success() {
        Project project = new Project();
        project.setTitle("Test Project");

        when(projectRepository.save(any(Project.class))).thenReturn(project);

        Project result = projectService.create(project);

        assertNotNull(result);
        assertEquals("Test Project", result.getTitle());
        verify(projectRepository).save(project);
    }

    @Test
    void update_Success() {
        Project existing = new Project();
        existing.setId(1L);
        existing.setTitle("Old Title");

        Project updated = new Project();
        updated.setTitle("New Title");

        when(projectRepository.findById(1L)).thenReturn(Optional.of(existing));
        when(projectRepository.save(any(Project.class))).thenReturn(existing);

        Project result = projectService.update(1L, updated);

        assertEquals("New Title", result.getTitle());
        verify(projectRepository).save(existing);
    }
}
