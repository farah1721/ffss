package com.devlance.devlancebackend.controller;

import com.devlance.devlancebackend.entity.ContactMessage;
import com.devlance.devlancebackend.service.ContactMessageService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/contact")
@CrossOrigin(origins = "http://localhost:3000")
@RequiredArgsConstructor
public class ContactMessageController {
    private final ContactMessageService contactMessageService;

    @GetMapping
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<List<ContactMessage>> getAll() {
        return ResponseEntity.ok(contactMessageService.getAll());
    }

    @GetMapping("/{id}")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<ContactMessage> getById(@PathVariable Long id) {
        return ResponseEntity.ok(contactMessageService.getById(id));
    }

    @PostMapping
    public ResponseEntity<ContactMessage> create(@Valid @RequestBody ContactMessage contactMessage) {
        return ResponseEntity.ok(contactMessageService.create(contactMessage));
    }

    @PutMapping("/{id}")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<ContactMessage> update(@PathVariable Long id, @Valid @RequestBody ContactMessage contactMessage) {
        return ResponseEntity.ok(contactMessageService.update(id, contactMessage));
    }

    @PutMapping("/{id}/read")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<ContactMessage> markAsRead(@PathVariable Long id) {
        return ResponseEntity.ok(contactMessageService.markAsRead(id));
    }

    @DeleteMapping("/{id}")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<Void> delete(@PathVariable Long id) {
        contactMessageService.delete(id);
        return ResponseEntity.noContent().build();
    }
}
