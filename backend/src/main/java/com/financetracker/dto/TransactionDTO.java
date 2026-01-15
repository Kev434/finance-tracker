package com.financetracker.dto;

import com.financetracker.model.Transaction;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import java.math.BigDecimal;
import java.time.LocalDateTime;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class TransactionDTO {
    private Long id;
    private BigDecimal amount;
    private String description;
    private Long categoryId;
    private String categoryName;
    private LocalDateTime date;
    private Transaction.TransactionType type;
    private String notes;
}
