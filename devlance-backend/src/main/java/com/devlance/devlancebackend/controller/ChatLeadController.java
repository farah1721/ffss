package com.devlance.devlancebackend.controller;

import com.devlance.devlancebackend.dto.SendMessageRequest;
import com.devlance.devlancebackend.dto.UpdateLeadStatusRequest;
import com.devlance.devlancebackend.entity.ChatLead;
import com.devlance.devlancebackend.entity.ChatMessage;
import com.devlance.devlancebackend.service.ChatLeadService;
import com.devlance.devlancebackend.service.ChatMessageService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/chat-leads")
@RequiredArgsConstructor
public class ChatLeadController {
    private final ChatLeadService chatLeadService;
    private final ChatMessageService chatMessageService;

    @GetMapping
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<List<ChatLead>> getAll() {
        return ResponseEntity.ok(chatLeadService.getAll());
    }

    @GetMapping("/{id}")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<ChatLead> getById(@PathVariable Long id) {
        return ResponseEntity.ok(chatLeadService.getById(id));
    }

    @GetMapping("/{id}/messages")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<List<ChatMessage>> getMessages(@PathVariable Long id) {
        return ResponseEntity.ok(chatMessageService.getMessagesByLeadId(id));
    }

    @PostMapping("/messages")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<ChatMessage> sendMessage(@RequestBody SendMessageRequest request) {
        ChatMessage message = chatMessageService.sendMessage(
            request.getLeadId(),
            request.getContent(),
            request.getSender()
        );
        return ResponseEntity.ok(message);
    }

    @PatchMapping("/{id}/status")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<ChatLead> updateStatus(
        @PathVariable Long id,
        @RequestBody UpdateLeadStatusRequest request
    ) {
        return ResponseEntity.ok(chatLeadService.updateStatus(id, request.getStatus()));
    }

    @PostMapping
    public ResponseEntity<ChatLead> create(@Valid @RequestBody ChatLead chatLead) {
        return ResponseEntity.ok(chatLeadService.create(chatLead));
    }

    @PutMapping("/{id}")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<ChatLead> update(@PathVariable Long id, @Valid @RequestBody ChatLead chatLead) {
        return ResponseEntity.ok(chatLeadService.update(id, chatLead));
    }

    @DeleteMapping("/{id}")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<Void> delete(@PathVariable Long id) {
        chatLeadService.delete(id);
        return ResponseEntity.noContent().build();
    }
}
