package com.devlance.devlancebackend.repository;

import com.devlance.devlancebackend.entity.Project;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.List;

@Repository
public interface ProjectRepository extends JpaRepository<Project, Long> {
    List<Project> findByStatus(Project.Status status);
    Long countByStatus(Project.Status status);
}
