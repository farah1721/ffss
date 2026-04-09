package com.devlance.devlancebackend.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import java.math.BigDecimal;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class DashboardStats {
    private Long totalUsers;
    private Long activeDevelopers;
    private Long activeClients;
    private Long totalProjects;
    private Long ongoingProjects;
    private Long completedProjects;
    private BigDecimal totalRevenue;
    private BigDecimal monthlyRevenue;
}
