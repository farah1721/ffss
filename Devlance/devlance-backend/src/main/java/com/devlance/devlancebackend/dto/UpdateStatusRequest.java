package com.devlance.devlancebackend.dto;

import lombok.Data;

@Data
public class UpdateStatusRequest {
    private Long lead_id;
    private String status;
}
