package com.devlance.devlancebackend.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class SendMessageRequest {
    // For chat leads (admin support)
    private Long leadId;
    private String sender;
    
    // For user-to-user messaging
    private Long receiverId;
    private Long projectId;
    
    // Common field
    private String content;
}
