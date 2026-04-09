package com.devlance.devlancebackend.service;

import com.devlance.devlancebackend.entity.ChatLead;
import com.devlance.devlancebackend.repository.ChatLeadRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import java.time.LocalDateTime;
import java.util.List;

@Service
@RequiredArgsConstructor
public class ChatLeadService {
    private final ChatLeadRepository chatLeadRepository;

    public List<ChatLead> getAll() {
        return chatLeadRepository.findAll();
    }

    public ChatLead getById(Long id) {
        return chatLeadRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("ChatLead not found"));
    }

    public ChatLead create(ChatLead chatLead) {
        return chatLeadRepository.save(chatLead);
    }

    public ChatLead update(Long id, ChatLead chatLead) {
        ChatLead existing = getById(id);
        existing.setName(chatLead.getName());
        existing.setEmail(chatLead.getEmail());
        existing.setPhone(chatLead.getPhone());
        existing.setMessage(chatLead.getMessage());
        existing.setStatus(chatLead.getStatus());
        return chatLeadRepository.save(existing);
    }

    public void delete(Long id) {
        chatLeadRepository.deleteById(id);
    }

    public ChatLead updateStatus(Long id, String status) {
        ChatLead lead = getById(id);
        lead.setStatus(ChatLead.FollowUpStatus.valueOf(status));
        lead.setUpdatedAt(LocalDateTime.now());
        return chatLeadRepository.save(lead);
    }
}
