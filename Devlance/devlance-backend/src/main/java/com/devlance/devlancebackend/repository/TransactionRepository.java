package com.devlance.devlancebackend.repository;

import com.devlance.devlancebackend.entity.Transaction;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;
import java.math.BigDecimal;
import java.util.List;

@Repository
public interface TransactionRepository extends JpaRepository<Transaction, Long> {
    List<Transaction> findByProjectId(Long projectId);
    List<Transaction> findByStatus(Transaction.Status status);
    
    @Query("SELECT SUM(t.amount) FROM Transaction t WHERE t.status = 'COMPLETED'")
    BigDecimal getTotalRevenue();
    
    @Query("SELECT SUM(t.commission) FROM Transaction t WHERE t.status = 'COMPLETED'")
    BigDecimal getTotalCommission();
}
