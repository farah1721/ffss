package com.devlance.devlancebackend.entity;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import java.time.LocalDateTime;

@Entity
@Table(name = "activity_logs")
@Data
@NoArgsConstructor
@AllArgsConstructor
public class ActivityLog {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String action;
    private String details;
    private Long userId;
    private String username;
    private String ipAddress;

    @Column(updatable = false)
    private LocalDateTime createdAt = LocalDateTime.now();
    
    // Alias for compatibility
    public LocalDateTime getTimestamp() {
        return createdAt;
    }
}
