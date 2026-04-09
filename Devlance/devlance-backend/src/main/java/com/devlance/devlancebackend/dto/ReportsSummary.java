package com.devlance.devlancebackend.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class ReportsSummary {
    private Long totalUsers;
    private Long totalProjects;
    private Long totalMessages;
    private Long totalBlogs;
    private Long totalLeads;
    private Double userGrowth;
    private Double projectGrowth;
    private Double messageGrowth;
    private Double blogGrowth;
    private Double leadGrowth;
}
