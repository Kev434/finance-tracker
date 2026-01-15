package com.financetracker.repository;

import com.financetracker.model.Transaction;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;
import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.List;

@Repository
public interface TransactionRepository extends JpaRepository<Transaction, Long> {
    
    List<Transaction> findByType(Transaction.TransactionType type);
    
    List<Transaction> findByDateBetween(LocalDateTime startDate, LocalDateTime endDate);
    
    List<Transaction> findByCategoryId(Long categoryId);
    
    @Query("SELECT SUM(t.amount) FROM Transaction t WHERE t.type = :type")
    BigDecimal sumByType(@Param("type") Transaction.TransactionType type);
    
    @Query("SELECT SUM(t.amount) FROM Transaction t WHERE t.type = :type AND t.date BETWEEN :startDate AND :endDate")
    BigDecimal sumByTypeAndDateBetween(
        @Param("type") Transaction.TransactionType type,
        @Param("startDate") LocalDateTime startDate,
        @Param("endDate") LocalDateTime endDate
    );
    
    @Query("SELECT t.category.name as category, SUM(t.amount) as total FROM Transaction t " +
           "WHERE t.type = :type GROUP BY t.category.name ORDER BY total DESC")
    List<Object[]> findSpendingByCategory(@Param("type") Transaction.TransactionType type);
}
