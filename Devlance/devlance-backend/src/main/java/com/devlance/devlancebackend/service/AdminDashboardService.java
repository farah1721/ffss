package com.devlance.devlancebackend.service;

import com.devlance.devlancebackend.dto.DashboardStats;
import com.devlance.devlancebackend.entity.Project;
import com.devlance.devlancebackend.repository.*;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import java.math.BigDecimal;

@Service
@RequiredArgsConstructor
public class AdminDashboardService {
    private final UserRepository userRepository;
    private final ProjectRepository projectRepository;
    private final TransactionRepository transactionRepository;

    public DashboardStats getDashboardStats() {
        DashboardStats stats = new DashboardStats();
        stats.setTotalUsers(userRepository.count());
        stats.setActiveDevelopers(0L);
        stats.setActiveClients(0L);
        stats.setTotalProjects(projectRepository.count());
        
        Long ongoing = projectRepository.countByStatus(Project.Status.ONGOING);
        Long completed = projectRepository.countByStatus(Project.Status.COMPLETED);
        stats.setOngoingProjects(ongoing != null ? ongoing : 0L);
        stats.setCompletedProjects(completed != null ? completed : 0L);
        
        BigDecimal totalRevenue = transactionRepository.getTotalRevenue();
        stats.setTotalRevenue(totalRevenue != null ? totalRevenue : BigDecimal.ZERO);
        stats.setMonthlyRevenue(BigDecimal.ZERO);
        
        return stats;
    }
}
