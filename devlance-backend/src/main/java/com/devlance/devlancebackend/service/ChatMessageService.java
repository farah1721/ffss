package com.devlance.devlancebackend.service;

import com.devlance.devlancebackend.entity.ChatLead;
import com.devlance.devlancebackend.entity.ChatMessage;
import com.devlance.devlancebackend.repository.ChatLeadRepository;
import com.devlance.devlancebackend.repository.ChatMessageRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import java.time.LocalDateTime;
import java.util.List;

@Service
@RequiredArgsConstructor
public class ChatMessageService {
    private final ChatMessageRepository chatMessageRepository;
    private final ChatLeadRepository chatLeadRepository;

    public List<ChatMessage> getMessagesByLeadId(Long leadId) {
        return chatMessageRepository.findByLeadIdOrderByTimestampAsc(leadId);
    }

    @Transactional
    public ChatMessage sendMessage(Long leadId, String content, String sender) {
        ChatMessage message = new ChatMessage();
        message.setLeadId(leadId);
        message.setContent(content);
        message.setSender(ChatMessage.Sender.valueOf(sender));
        message.setTimestamp(LocalDateTime.now());
        
        ChatMessage saved = chatMessageRepository.save(message);
        
        ChatLead lead = chatLeadRepository.findById(leadId)
                .orElseThrow(() -> new RuntimeException("Lead not found"));
        lead.setLastMessage(content);
        lead.setUpdatedAt(LocalDateTime.now());
        chatLeadRepository.save(lead);
        
        return saved;
    }
}
