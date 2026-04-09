package com.devlance.devlancebackend.controller;

import com.devlance.devlancebackend.dto.UserResponse;
import com.devlance.devlancebackend.entity.User;
import com.devlance.devlancebackend.service.UserService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;
import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;

@RestController
@RequestMapping("/api/admin/users")
@PreAuthorize("hasRole('ADMIN')")
@RequiredArgsConstructor
@CrossOrigin(origins = "*")
public class UserController {
    private final UserService userService;

    @GetMapping
    public ResponseEntity<List<UserResponse>> getAll() {
        List<UserResponse> users = userService.getAll().stream()
                .map(this::toResponse)
                .collect(Collectors.toList());
        return ResponseEntity.ok(users);
    }

    @GetMapping("/{id}")
    public ResponseEntity<UserResponse> getById(@PathVariable Long id) {
        return ResponseEntity.ok(toResponse(userService.getById(id)));
    }

    @PostMapping
    public ResponseEntity<UserResponse> create(@RequestBody Map<String, String> request) {
        User user = userService.create(
            request.get("name"),
            request.get("email"),
            request.get("password"),
            User.Role.valueOf(request.getOrDefault("role", "USER"))
        );
        return ResponseEntity.status(HttpStatus.CREATED).body(toResponse(user));
    }

    @PutMapping("/{id}")
    public ResponseEntity<UserResponse> update(@PathVariable Long id, @RequestBody Map<String, String> request) {
        User user = userService.update(
            id,
            request.get("name"),
            request.get("email"),
            request.containsKey("role") ? User.Role.valueOf(request.get("role")) : null,
            request.containsKey("status") ? User.Status.valueOf(request.get("status").toUpperCase()) : null
        );
        return ResponseEntity.ok(toResponse(user));
    }

    @PatchMapping("/{id}/role")
    public ResponseEntity<UserResponse> changeRole(@PathVariable Long id, @RequestBody Map<String, String> request) {
        User.Role role = User.Role.valueOf(request.get("role"));
        return ResponseEntity.ok(toResponse(userService.changeRole(id, role)));
    }

    @PatchMapping("/{id}/status")
    public ResponseEntity<UserResponse> changeStatus(@PathVariable Long id, @RequestBody Map<String, String> request) {
        User.Status status = User.Status.valueOf(request.get("status").toUpperCase());
        return ResponseEntity.ok(toResponse(userService.changeStatus(id, status)));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> delete(@PathVariable Long id) {
        userService.delete(id);
        return ResponseEntity.noContent().build();
    }

    private UserResponse toResponse(User user) {
        return new UserResponse(
            user.getId(),
            user.getUsername(),
            user.getName(),
            user.getEmail(),
            user.getRole().name(),
            user.getStatus() != null ? user.getStatus().name() : "ACTIVE",
            user.getCreatedAt(),
            user.getUpdatedAt()
        );
    }
}
