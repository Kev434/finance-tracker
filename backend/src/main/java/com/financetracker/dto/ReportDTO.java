package com.financetracker.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import java.math.BigDecimal;
import java.util.List;
import java.util.Map;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class ReportDTO {
    private BigDecimal totalIncome;
    private BigDecimal totalExpenses;
    private BigDecimal balance;
    private List<CategorySpending> spendingByCategory;
    
    @Data
    @NoArgsConstructor
    @AllArgsConstructor
    public static class CategorySpending {
        private String category;
        private BigDecimal amount;
    }
}
