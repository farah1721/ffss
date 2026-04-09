package com.devlance.devlancebackend.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class ChartDataPoint {
    private String name;
    private Long value;
    private Long users;
    private Long projects;
    private Long messages;
}
