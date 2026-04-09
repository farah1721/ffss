package com.devlance.devlancebackend.controller;

import com.devlance.devlancebackend.dto.DashboardStats;
import com.devlance.devlancebackend.service.AdminDashboardService;
import lombok.RequiredArgsConstructor;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/admin/dashboard")
@RequiredArgsConstructor
@PreAuthorize("hasRole('ADMIN')")
public class AdminDashboardController {
    private final AdminDashboardService adminDashboardService;

    @GetMapping("/stats")
    public DashboardStats getDashboardStats() {
        return adminDashboardService.getDashboardStats();
    }
}
