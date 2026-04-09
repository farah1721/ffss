package com.devlance.devlancebackend.repository;

import com.devlance.devlancebackend.entity.Application;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;
import java.util.List;

@Repository
public interface ApplicationRepository extends JpaRepository<Application, Long> {
    List<Application> findByProjectId(Long projectId);
    List<Application> findByDeveloperId(Long developerId);
    boolean existsByProjectIdAndDeveloperId(Long projectId, Long developerId);
    
    // Find applications by project's client ID
    @Query("SELECT a FROM Application a JOIN Project p ON a.projectId = p.id WHERE p.clientId = :clientId")
    List<Application> findByProjectClientId(@Param("clientId") Long clientId);
}
