package com.devlance.devlancebackend.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import java.math.BigDecimal;
import java.time.LocalDateTime;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class ApplicationResponse {
    private Long id;
    private Long projectId;
    private String projectTitle;
    private Long developerId;
    private String developerName;
    private String developerEmail;
    private String coverLetter;
    private BigDecimal bidAmount;
    private Integer deliveryTime;
    private String status;
    private LocalDateTime createdAt;
}
