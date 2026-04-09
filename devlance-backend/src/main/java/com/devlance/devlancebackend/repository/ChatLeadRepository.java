package com.devlance.devlancebackend.repository;

import com.devlance.devlancebackend.entity.ChatLead;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface ChatLeadRepository extends JpaRepository<ChatLead, Long> {
}
