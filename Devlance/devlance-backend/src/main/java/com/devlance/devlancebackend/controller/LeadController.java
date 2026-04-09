package com.devlance.devlancebackend.controller;

import com.devlance.devlancebackend.dto.UpdateStatusRequest;
import com.devlance.devlancebackend.entity.ChatLead;
import com.devlance.devlancebackend.service.ChatLeadService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/leads")
@RequiredArgsConstructor
public class LeadController {
    private final ChatLeadService chatLeadService;

    @PostMapping("/update-status")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<ChatLead> updateStatus(@RequestBody UpdateStatusRequest request) {
        ChatLead updated = chatLeadService.updateStatus(request.getLead_id(), request.getStatus());
        return ResponseEntity.ok(updated);
    }
}
