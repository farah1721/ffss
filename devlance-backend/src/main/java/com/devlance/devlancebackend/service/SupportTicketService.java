package com.devlance.devlancebackend.service;

import com.devlance.devlancebackend.entity.SupportTicket;
import com.devlance.devlancebackend.entity.TicketMessage;
import com.devlance.devlancebackend.repository.SupportTicketRepository;
import com.devlance.devlancebackend.repository.TicketMessageRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import java.util.List;

@Service
@RequiredArgsConstructor
public class SupportTicketService {
    private final SupportTicketRepository supportTicketRepository;
    private final TicketMessageRepository ticketMessageRepository;

    public List<SupportTicket> getAllTickets() {
        return supportTicketRepository.findAll();
    }

    public SupportTicket getTicketById(Long id) {
        return supportTicketRepository.findById(id).orElseThrow();
    }

    public SupportTicket createTicket(SupportTicket ticket) {
        return supportTicketRepository.save(ticket);
    }

    public SupportTicket updateTicket(Long id, SupportTicket ticket) {
        SupportTicket existing = getTicketById(id);
        existing.setStatus(ticket.getStatus());
        existing.setPriority(ticket.getPriority());
        return supportTicketRepository.save(existing);
    }

    public SupportTicket updateStatus(Long id, SupportTicket.Status status) {
        SupportTicket ticket = getTicketById(id);
        ticket.setStatus(status);
        return supportTicketRepository.save(ticket);
    }

    public SupportTicket updatePriority(Long id, SupportTicket.Priority priority) {
        SupportTicket ticket = getTicketById(id);
        ticket.setPriority(priority);
        return supportTicketRepository.save(ticket);
    }

    public void deleteTicket(Long id) {
        supportTicketRepository.deleteById(id);
    }

    public List<TicketMessage> getMessages(Long ticketId) {
        return ticketMessageRepository.findByTicketIdOrderByTimestampAsc(ticketId);
    }

    public TicketMessage sendMessage(TicketMessage message) {
        TicketMessage saved = ticketMessageRepository.save(message);
        // Update ticket's updatedAt
        SupportTicket ticket = getTicketById(message.getTicketId());
        ticket.preUpdate();
        supportTicketRepository.save(ticket);
        return saved;
    }
}
