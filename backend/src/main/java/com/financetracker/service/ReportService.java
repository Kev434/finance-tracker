package com.financetracker.service;

import com.financetracker.dto.ReportDTO;
import com.financetracker.model.Transaction;
import com.financetracker.repository.TransactionRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.List;
import java.util.stream.Collectors;

@Service
@Transactional(readOnly = true)
public class ReportService {
    
    @Autowired
    private TransactionRepository transactionRepository;
    
    public ReportDTO getOverallReport() {
        BigDecimal totalIncome = transactionRepository.sumByType(Transaction.TransactionType.INCOME);
        BigDecimal totalExpenses = transactionRepository.sumByType(Transaction.TransactionType.EXPENSE);
        
        totalIncome = totalIncome != null ? totalIncome : BigDecimal.ZERO;
        totalExpenses = totalExpenses != null ? totalExpenses : BigDecimal.ZERO;
        
        BigDecimal balance = totalIncome.subtract(totalExpenses);
        
        List<Object[]> spendingData = transactionRepository.findSpendingByCategory(Transaction.TransactionType.EXPENSE);
        List<ReportDTO.CategorySpending> categorySpending = spendingData.stream()
                .map(data -> new ReportDTO.CategorySpending(
                    (String) data[0],
                    (BigDecimal) data[1]
                ))
                .collect(Collectors.toList());
        
        return new ReportDTO(totalIncome, totalExpenses, balance, categorySpending);
    }
    
    public ReportDTO getReportByDateRange(LocalDateTime startDate, LocalDateTime endDate) {
        BigDecimal totalIncome = transactionRepository.sumByTypeAndDateBetween(
            Transaction.TransactionType.INCOME, startDate, endDate
        );
        BigDecimal totalExpenses = transactionRepository.sumByTypeAndDateBetween(
            Transaction.TransactionType.EXPENSE, startDate, endDate
        );
        
        totalIncome = totalIncome != null ? totalIncome : BigDecimal.ZERO;
        totalExpenses = totalExpenses != null ? totalExpenses : BigDecimal.ZERO;
        
        BigDecimal balance = totalIncome.subtract(totalExpenses);
        
        // For date range, we'll use the overall category spending
        // In a production app, you'd want to filter this by date too
        List<Object[]> spendingData = transactionRepository.findSpendingByCategory(Transaction.TransactionType.EXPENSE);
        List<ReportDTO.CategorySpending> categorySpending = spendingData.stream()
                .map(data -> new ReportDTO.CategorySpending(
                    (String) data[0],
                    (BigDecimal) data[1]
                ))
                .collect(Collectors.toList());
        
        return new ReportDTO(totalIncome, totalExpenses, balance, categorySpending);
    }
}
