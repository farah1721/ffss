package com.devlance.devlancebackend.service;

import com.devlance.devlancebackend.entity.PlatformSettings;
import com.devlance.devlancebackend.repository.PlatformSettingsRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class PlatformSettingsService {
    private final PlatformSettingsRepository platformSettingsRepository;

    public PlatformSettings getSettings() {
        return platformSettingsRepository.findAll().stream().findFirst()
                .orElseGet(() -> platformSettingsRepository.save(new PlatformSettings()));
    }

    public PlatformSettings updateSettings(PlatformSettings settings) {
        PlatformSettings existing = getSettings();
        existing.setCommissionRate(settings.getCommissionRate());
        existing.setRegistrationEnabled(settings.getRegistrationEnabled());
        existing.setMaintenanceMode(settings.getMaintenanceMode());
        existing.setAiSystemEnabled(settings.getAiSystemEnabled());
        existing.setEmailConfig(settings.getEmailConfig());
        existing.setBrandingSettings(settings.getBrandingSettings());
        return platformSettingsRepository.save(existing);
    }
}
