package com.devlance.devlancebackend.controller;

import com.devlance.devlancebackend.dto.ConversationResponse;
import com.devlance.devlancebackend.dto.MessageResponse;
import com.devlance.devlancebackend.dto.SendMessageRequest;
import com.devlance.devlancebackend.security.JwtUtil;
import com.devlance.devlancebackend.service.MessageService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import jakarta.servlet.http.HttpServletRequest;
import java.util.List;

@RestController
@RequestMapping("/api/messages")
@CrossOrigin(origins = {"http://localhost:3000", "http://localhost:4200"})
public class MessageController {

    @Autowired
    private MessageService messageService;

    @Autowired
    private JwtUtil jwtUtil;

    /**
     * Send a new message
     * POST /api/messages
     */
    @PostMapping
    public ResponseEntity<MessageResponse> sendMessage(
            @RequestBody SendMessageRequest request,
            HttpServletRequest httpRequest) {
        
        // Extract sender ID from JWT token
        Long senderId = extractUserIdFromToken(httpRequest);
        
        MessageResponse response = messageService.sendMessage(senderId, request);
        return ResponseEntity.ok(response);
    }

    /**
     * Get all messages for a specific project
     * GET /api/messages/{projectId}
     */
    @GetMapping("/{projectId}")
    public ResponseEntity<List<MessageResponse>> getProjectMessages(
            @PathVariable Long projectId,
            HttpServletRequest httpRequest) {
        
        // Extract user ID from JWT token
        Long userId = extractUserIdFromToken(httpRequest);
        
        List<MessageResponse> messages = messageService.getProjectMessages(projectId, userId);
        return ResponseEntity.ok(messages);
    }

    /**
     * Get all conversations for the current user
     * GET /api/messages/conversations
     */
    @GetMapping("/conversations")
    public ResponseEntity<List<ConversationResponse>> getConversations(
            HttpServletRequest httpRequest) {
        
        // Extract user ID from JWT token
        Long userId = extractUserIdFromToken(httpRequest);
        
        List<ConversationResponse> conversations = messageService.getConversations(userId);
        return ResponseEntity.ok(conversations);
    }

    /**
     * Extract user ID from JWT token in Authorization header
     */
    private Long extractUserIdFromToken(HttpServletRequest request) {
        String authHeader = request.getHeader("Authorization");
        if (authHeader != null && authHeader.startsWith("Bearer ")) {
            String token = authHeader.substring(7);
            String username = jwtUtil.extractUsername(token);
            // In a real implementation, you'd fetch the user ID from the database
            // For now, we'll extract it from the token claims if available
            return jwtUtil.extractUserId(token);
        }
        throw new RuntimeException("No valid JWT token found");
    }
}
