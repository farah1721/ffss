package com.devlance.devlancebackend.controller;

import com.devlance.devlancebackend.entity.SupportTicket;
import com.devlance.devlancebackend.entity.TicketMessage;
import com.devlance.devlancebackend.service.SupportTicketService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/support")
@CrossOrigin(origins = "http://localhost:3000")
@RequiredArgsConstructor
public class SupportTicketController {
    private final SupportTicketService supportTicketService;

    @GetMapping("/tickets")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<List<SupportTicket>> getAllTickets() {
        return ResponseEntity.ok(supportTicketService.getAllTickets());
    }

    @GetMapping("/tickets/{id}")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<SupportTicket> getTicketById(@PathVariable Long id) {
        return ResponseEntity.ok(supportTicketService.getTicketById(id));
    }

    @GetMapping("/tickets/{id}/messages")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<List<TicketMessage>> getMessages(@PathVariable Long id) {
        return ResponseEntity.ok(supportTicketService.getMessages(id));
    }

    @PostMapping("/tickets")
    public ResponseEntity<SupportTicket> createTicket(@RequestBody SupportTicket ticket) {
        return ResponseEntity.ok(supportTicketService.createTicket(ticket));
    }

    @PostMapping("/messages")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<TicketMessage> sendMessage(@RequestBody TicketMessage message) {
        return ResponseEntity.ok(supportTicketService.sendMessage(message));
    }

    @PatchMapping("/tickets/{id}/status")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<SupportTicket> updateStatus(@PathVariable Long id, @RequestBody Map<String, String> request) {
        SupportTicket.Status status = SupportTicket.Status.valueOf(request.get("status"));
        return ResponseEntity.ok(supportTicketService.updateStatus(id, status));
    }

    @PatchMapping("/tickets/{id}/priority")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<SupportTicket> updatePriority(@PathVariable Long id, @RequestBody Map<String, String> request) {
        SupportTicket.Priority priority = SupportTicket.Priority.valueOf(request.get("priority"));
        return ResponseEntity.ok(supportTicketService.updatePriority(id, priority));
    }

    @PutMapping("/tickets/{id}")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<SupportTicket> updateTicket(@PathVariable Long id, @RequestBody SupportTicket ticket) {
        return ResponseEntity.ok(supportTicketService.updateTicket(id, ticket));
    }

    @DeleteMapping("/tickets/{id}")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<Void> deleteTicket(@PathVariable Long id) {
        supportTicketService.deleteTicket(id);
        return ResponseEntity.noContent().build();
    }
}
