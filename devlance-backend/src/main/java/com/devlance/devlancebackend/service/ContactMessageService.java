package com.devlance.devlancebackend.service;

import com.devlance.devlancebackend.entity.ContactMessage;
import com.devlance.devlancebackend.repository.ContactMessageRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import java.util.List;

@Service
@RequiredArgsConstructor
public class ContactMessageService {
    private final ContactMessageRepository contactMessageRepository;

    public List<ContactMessage> getAll() {
        return contactMessageRepository.findAll();
    }

    public ContactMessage getById(Long id) {
        return contactMessageRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("ContactMessage not found"));
    }

    public ContactMessage create(ContactMessage contactMessage) {
        return contactMessageRepository.save(contactMessage);
    }

    public ContactMessage update(Long id, ContactMessage contactMessage) {
        ContactMessage existing = getById(id);
        existing.setIsRead(contactMessage.getIsRead());
        return contactMessageRepository.save(existing);
    }

    public ContactMessage markAsRead(Long id) {
        ContactMessage message = getById(id);
        message.setIsRead(true);
        return contactMessageRepository.save(message);
    }

    public void delete(Long id) {
        contactMessageRepository.deleteById(id);
    }
}
