package com.devlance.devlancebackend.service;

import com.devlance.devlancebackend.entity.ActivityLog;
import com.devlance.devlancebackend.repository.ActivityLogRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import java.util.List;

@Service
@RequiredArgsConstructor
public class ActivityLogService {
    private final ActivityLogRepository activityLogRepository;

    public void log(String action, String details, Long userId, String ipAddress) {
        ActivityLog log = new ActivityLog();
        log.setAction(action);
        log.setDetails(details);
        log.setUserId(userId);
        log.setIpAddress(ipAddress);
        activityLogRepository.save(log);
    }

    public List<ActivityLog> getAllLogs() {
        return activityLogRepository.findAll();
    }

    public List<ActivityLog> searchLogs(String action) {
        return activityLogRepository.findByActionContainingIgnoreCaseOrderByCreatedAtDesc(action);
    }
}
