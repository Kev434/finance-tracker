package com.financetracker.model;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Entity
@Table(name = "categories")
@Data
@NoArgsConstructor
@AllArgsConstructor
public class Category {
    
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    
    @Column(nullable = false, unique = true)
    private String name;
    
    @Column(length = 7)
    private String color; // Hex color code for UI
    
    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    private CategoryType type; // INCOME or EXPENSE
    
    public enum CategoryType {
        INCOME,
        EXPENSE
    }
}
