package com.devlance.devlancebackend.repository;

import com.devlance.devlancebackend.entity.SavedProject;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;
import java.util.Optional;

public interface SavedProjectRepository extends JpaRepository<SavedProject, Long> {
    List<SavedProject> findByUserId(Long userId);
    Optional<SavedProject> findByUserIdAndProjectId(Long userId, Long projectId);
    void deleteByUserIdAndProjectId(Long userId, Long projectId);
}
