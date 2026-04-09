package com.devlance.devlancebackend.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import lombok.Data;
import java.math.BigDecimal;

@Data
public class CreateApplicationRequest {
    @NotNull
    private Long projectId;

    @NotBlank
    private String coverLetter;

    @NotNull
    private BigDecimal bidAmount;

    @NotNull
    private Integer deliveryTime;
}
