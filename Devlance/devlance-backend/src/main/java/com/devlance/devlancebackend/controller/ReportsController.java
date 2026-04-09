package com.devlance.devlancebackend.controller;

import com.devlance.devlancebackend.dto.*;
import com.devlance.devlancebackend.service.ReportsService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/admin/reports")
@PreAuthorize("hasRole('ADMIN')")
@RequiredArgsConstructor
@CrossOrigin(origins = "*")
public class ReportsController {
    private final ReportsService reportsService;

    @GetMapping("/summary")
    public ResponseEntity<ReportsSummary> getSummary(@RequestParam(defaultValue = "30d") String range) {
        return ResponseEntity.ok(reportsService.getSummary(range));
    }

    @GetMapping("/user-growth")
    public ResponseEntity<List<ChartDataPoint>> getUserGrowth(@RequestParam(defaultValue = "30d") String range) {
        return ResponseEntity.ok(reportsService.getUserGrowth(range));
    }

    @GetMapping("/projects-stats")
    public ResponseEntity<List<ChartDataPoint>> getProjectsStats(@RequestParam(defaultValue = "30d") String range) {
        return ResponseEntity.ok(reportsService.getProjectsStats(range));
    }

    @GetMapping("/messages-activity")
    public ResponseEntity<List<ChartDataPoint>> getMessagesActivity(@RequestParam(defaultValue = "30d") String range) {
        return ResponseEntity.ok(reportsService.getMessagesActivity(range));
    }

    @GetMapping("/leads-distribution")
    public ResponseEntity<List<ChartDataPoint>> getLeadsDistribution() {
        return ResponseEntity.ok(reportsService.getLeadsDistribution());
    }

    @GetMapping("/top-users")
    public ResponseEntity<List<TopUserReport>> getTopUsers() {
        return ResponseEntity.ok(reportsService.getTopUsers());
    }

    @GetMapping("/recent-activities")
    public ResponseEntity<List<RecentActivityReport>> getRecentActivities() {
        return ResponseEntity.ok(reportsService.getRecentActivities());
    }
}
