package com.devlance.devlancebackend.entity;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import java.time.LocalDateTime;

@Entity
@Table(name = "saved_projects")
@Data
@NoArgsConstructor
@AllArgsConstructor
public class SavedProject {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private Long userId;
    private Long projectId;

    @Column(updatable = false)
    private LocalDateTime savedAt = LocalDateTime.now();
}
