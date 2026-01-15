package com.financetracker.controller;

import com.financetracker.dto.ReportDTO;
import com.financetracker.service.ReportService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.format.annotation.DateTimeFormat;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.time.LocalDateTime;

@RestController
@RequestMapping("/api/reports")
@CrossOrigin(origins = "http://localhost:3000")
public class ReportController {
    
    @Autowired
    private ReportService reportService;
    
    @GetMapping("/overall")
    public ResponseEntity<ReportDTO> getOverallReport() {
        return ResponseEntity.ok(reportService.getOverallReport());
    }
    
    @GetMapping("/date-range")
    public ResponseEntity<ReportDTO> getReportByDateRange(
            @RequestParam @DateTimeFormat(iso = DateTimeFormat.ISO.DATE_TIME) LocalDateTime startDate,
            @RequestParam @DateTimeFormat(iso = DateTimeFormat.ISO.DATE_TIME) LocalDateTime endDate) {
        return ResponseEntity.ok(reportService.getReportByDateRange(startDate, endDate));
    }
}
