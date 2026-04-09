package com.devlance.devlancebackend.repository;

import com.devlance.devlancebackend.entity.SupportTicket;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.List;

@Repository
public interface SupportTicketRepository extends JpaRepository<SupportTicket, Long> {
    List<SupportTicket> findByUserId(Long userId);
    List<SupportTicket> findByStatus(SupportTicket.Status status);
    List<SupportTicket> findByPriority(SupportTicket.Priority priority);
}
