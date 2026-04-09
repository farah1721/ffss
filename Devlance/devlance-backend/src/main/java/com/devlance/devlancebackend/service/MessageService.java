package com.devlance.devlancebackend.service;

import com.devlance.devlancebackend.dto.ConversationResponse;
import com.devlance.devlancebackend.dto.MessageResponse;
import com.devlance.devlancebackend.dto.SendMessageRequest;
import com.devlance.devlancebackend.entity.Message;
import com.devlance.devlancebackend.entity.Project;
import com.devlance.devlancebackend.entity.User;
import com.devlance.devlancebackend.repository.MessageRepository;
import com.devlance.devlancebackend.repository.ProjectRepository;
import com.devlance.devlancebackend.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.*;
import java.util.stream.Collectors;

@Service
public class MessageService {

    @Autowired
    private MessageRepository messageRepository;

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private ProjectRepository projectRepository;

    public MessageResponse sendMessage(Long senderId, SendMessageRequest request) {
        // Validate sender exists
        User sender = userRepository.findById(senderId)
                .orElseThrow(() -> new RuntimeException("Sender not found"));

        // Validate receiver exists
        User receiver = userRepository.findById(request.getReceiverId())
                .orElseThrow(() -> new RuntimeException("Receiver not found"));

        // Validate project exists
        Project project = projectRepository.findById(request.getProjectId())
                .orElseThrow(() -> new RuntimeException("Project not found"));

        // Create message
        Message message = new Message();
        message.setSenderId(senderId);
        message.setReceiverId(request.getReceiverId());
        message.setProjectId(request.getProjectId());
        message.setContent(request.getContent());

        Message savedMessage = messageRepository.save(message);

        // Build response
        return buildMessageResponse(savedMessage, sender, receiver, project);
    }

    public List<MessageResponse> getProjectMessages(Long projectId, Long userId) {
        // Validate project exists
        Project project = projectRepository.findById(projectId)
                .orElseThrow(() -> new RuntimeException("Project not found"));

        // Get all messages for this project
        List<Message> messages = messageRepository.findByProjectIdOrderByCreatedAtAsc(projectId);

        // Convert to response DTOs
        return messages.stream()
                .map(message -> {
                    User sender = userRepository.findById(message.getSenderId()).orElse(null);
                    User receiver = userRepository.findById(message.getReceiverId()).orElse(null);
                    return buildMessageResponse(message, sender, receiver, project);
                })
                .collect(Collectors.toList());
    }

    public List<ConversationResponse> getConversations(Long userId) {
        // Get all messages where user is sender or receiver
        List<Message> allMessages = messageRepository.findAllByUserIdOrderByCreatedAtDesc(userId);

        // Group by project
        Map<Long, List<Message>> messagesByProject = allMessages.stream()
                .collect(Collectors.groupingBy(Message::getProjectId));

        // Build conversation list
        List<ConversationResponse> conversations = new ArrayList<>();

        for (Map.Entry<Long, List<Message>> entry : messagesByProject.entrySet()) {
            Long projectId = entry.getKey();
            List<Message> projectMessages = entry.getValue();

            // Get project
            Project project = projectRepository.findById(projectId).orElse(null);
            if (project == null) continue;

            // Get latest message
            Message latestMessage = projectMessages.get(0);

            // Determine other user (the one we're chatting with)
            Long otherUserId = latestMessage.getSenderId().equals(userId) 
                    ? latestMessage.getReceiverId() 
                    : latestMessage.getSenderId();

            User otherUser = userRepository.findById(otherUserId).orElse(null);
            if (otherUser == null) continue;

            // Count unread messages (messages sent by other user)
            int unreadCount = (int) projectMessages.stream()
                    .filter(m -> m.getSenderId().equals(otherUserId))
                    .count();

            ConversationResponse conversation = new ConversationResponse();
            conversation.setProjectId(projectId);
            conversation.setProjectTitle(project.getTitle());
            conversation.setOtherUserId(otherUserId);
            conversation.setOtherUserName(otherUser.getUsername());
            conversation.setLastMessage(latestMessage.getContent());
            conversation.setLastMessageTime(latestMessage.getCreatedAt());
            conversation.setUnreadCount(unreadCount);

            conversations.add(conversation);
        }

        // Sort by latest message time
        conversations.sort((a, b) -> b.getLastMessageTime().compareTo(a.getLastMessageTime()));

        return conversations;
    }

    private MessageResponse buildMessageResponse(Message message, User sender, User receiver, Project project) {
        MessageResponse response = new MessageResponse();
        response.setId(message.getId());
        response.setSenderId(message.getSenderId());
        response.setSenderName(sender != null ? sender.getUsername() : "Unknown");
        response.setReceiverId(message.getReceiverId());
        response.setReceiverName(receiver != null ? receiver.getUsername() : "Unknown");
        response.setProjectId(message.getProjectId());
        response.setProjectTitle(project != null ? project.getTitle() : "Unknown Project");
        response.setContent(message.getContent());
        response.setCreatedAt(message.getCreatedAt());
        return response;
    }
}
