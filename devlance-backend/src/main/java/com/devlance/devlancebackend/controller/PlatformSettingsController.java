package com.devlance.devlancebackend.controller;

import com.devlance.devlancebackend.entity.PlatformSettings;
import com.devlance.devlancebackend.service.PlatformSettingsService;
import lombok.RequiredArgsConstructor;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/admin/settings")
@RequiredArgsConstructor
@PreAuthorize("hasRole('ADMIN')")
public class PlatformSettingsController {
    private final PlatformSettingsService platformSettingsService;

    @GetMapping
    public PlatformSettings getSettings() {
        return platformSettingsService.getSettings();
    }

    @PutMapping
    public PlatformSettings updateSettings(@RequestBody PlatformSettings settings) {
        return platformSettingsService.updateSettings(settings);
    }
}
