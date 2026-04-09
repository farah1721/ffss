package com.devlance.devlancebackend.repository;

import com.devlance.devlancebackend.entity.Message;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface MessageRepository extends JpaRepository<Message, Long> {

    // Get all messages for a specific project, sorted by creation time
    List<Message> findByProjectIdOrderByCreatedAtAsc(Long projectId);

    // Get all messages where user is sender or receiver, for conversations list
    @Query("SELECT m FROM Message m WHERE m.senderId = :userId OR m.receiverId = :userId ORDER BY m.createdAt DESC")
    List<Message> findAllByUserIdOrderByCreatedAtDesc(@Param("userId") Long userId);

    // Get latest message for a project
    @Query("SELECT m FROM Message m WHERE m.projectId = :projectId ORDER BY m.createdAt DESC")
    List<Message> findLatestByProjectId(@Param("projectId") Long projectId);
}
