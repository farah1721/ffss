package com.devlance.devlancebackend.controller;

import com.devlance.devlancebackend.entity.ActivityLog;
import com.devlance.devlancebackend.service.ActivityLogService;
import lombok.RequiredArgsConstructor;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/admin/activity-logs")
@RequiredArgsConstructor
@PreAuthorize("hasRole('ADMIN')")
public class ActivityLogController {
    private final ActivityLogService activityLogService;

    @GetMapping
    public List<ActivityLog> getAllLogs() {
        return activityLogService.getAllLogs();
    }

    @GetMapping("/search")
    public List<ActivityLog> searchLogs(@RequestParam String action) {
        return activityLogService.searchLogs(action);
    }
}
