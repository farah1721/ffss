package com.devlance.devlancebackend.service;

import com.devlance.devlancebackend.dto.*;
import com.devlance.devlancebackend.repository.*;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.time.format.DateTimeFormatter;
import java.util.*;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class ReportsService {

    private final UserRepository userRepository;
    private final ProjectRepository projectRepository;
    private final ContactMessageRepository contactMessageRepository;
    private final BlogPostRepository blogPostRepository;
    private final ChatLeadRepository chatLeadRepository;
    private final ActivityLogRepository activityLogRepository;

    public ReportsSummary getSummary(String range) {
        LocalDateTime startDate = getStartDate(range);
        LocalDateTime now = LocalDateTime.now();

        // Get current counts
        long totalUsers = userRepository.count();
        long totalProjects = projectRepository.count();
        long totalMessages = contactMessageRepository.count();
        long totalBlogs = blogPostRepository.count();
        long totalLeads = chatLeadRepository.count();

        // Calculate real growth based on actual historical data
        double userGrowth = calculateRealGrowth(userRepository, startDate, now);
        double projectGrowth = calculateRealGrowth(projectRepository, startDate, now);
        double messageGrowth = calculateRealGrowth(contactMessageRepository, startDate, now);
        double blogGrowth = calculateRealGrowth(blogPostRepository, startDate, now);
        double leadGrowth = calculateRealGrowth(chatLeadRepository, startDate, now);

        return new ReportsSummary(
                totalUsers, totalProjects, totalMessages, totalBlogs, totalLeads,
                userGrowth, projectGrowth, messageGrowth, blogGrowth, leadGrowth
        );
    }

    public List<ChartDataPoint> getUserGrowth(String range) {
        List<ChartDataPoint> data = new ArrayList<>();
        List<Object[]> allUsers = userRepository.findAll().stream()
                .map(u -> new Object[]{u.getCreatedAt()})
                .collect(Collectors.toList());

        if ("7d".equals(range)) {
            for (int i = 6; i >= 0; i--) {
                LocalDateTime date = LocalDateTime.now().minusDays(i);
                long count = allUsers.stream()
                        .filter(u -> ((LocalDateTime) u[0]).toLocalDate().equals(date.toLocalDate()))
                        .count();

                data.add(new ChartDataPoint("Day " + (7 - i), Long.valueOf(count), Long.valueOf(count), null, null));
            }
        } else if ("30d".equals(range)) {
            for (int i = 11; i >= 0; i--) {
                LocalDateTime month = LocalDateTime.now().minusMonths(i);
                long count = allUsers.stream()
                        .filter(u -> ((LocalDateTime) u[0]).getMonth() == month.getMonth()
                                && ((LocalDateTime) u[0]).getYear() == month.getYear())
                        .count();

                data.add(new ChartDataPoint("Month " + month.getMonthValue(), Long.valueOf(count), Long.valueOf(count), null, null));
            }
        } else {
            for (int i = 11; i >= 0; i--) {
                LocalDateTime month = LocalDateTime.now().minusMonths(i);
                long count = allUsers.stream()
                        .filter(u -> ((LocalDateTime) u[0]).getMonth() == month.getMonth()
                                && ((LocalDateTime) u[0]).getYear() == month.getYear())
                        .count();

                data.add(new ChartDataPoint(month.getMonth().name(), Long.valueOf(count), Long.valueOf(count), null, null));
            }
        }

        return data;
    }

    public List<ChartDataPoint> getProjectsStats(String range) {
        List<ChartDataPoint> data = new ArrayList<>();
        List<Object[]> allProjects = projectRepository.findAll().stream()
                .map(p -> new Object[]{p.getCreatedAt()})
                .collect(Collectors.toList());

        if ("7d".equals(range)) {
            for (int i = 6; i >= 0; i--) {
                LocalDateTime date = LocalDateTime.now().minusDays(i);
                long count = allProjects.stream()
                        .filter(p -> ((LocalDateTime) p[0]).toLocalDate().equals(date.toLocalDate()))
                        .count();

                data.add(new ChartDataPoint("Day " + (7 - i), Long.valueOf(count), null, Long.valueOf(count), null));
            }
        } else {
            for (int i = 11; i >= 0; i--) {
                LocalDateTime month = LocalDateTime.now().minusMonths(i);
                long count = allProjects.stream()
                        .filter(p -> ((LocalDateTime) p[0]).getMonth() == month.getMonth()
                                && ((LocalDateTime) p[0]).getYear() == month.getYear())
                        .count();

                data.add(new ChartDataPoint(month.getMonth().name(), Long.valueOf(count), null, Long.valueOf(count), null));
            }
        }

        return data;
    }

    public List<ChartDataPoint> getMessagesActivity(String range) {
        List<ChartDataPoint> data = new ArrayList<>();
        List<Object[]> allMessages = contactMessageRepository.findAll().stream()
                .map(m -> new Object[]{m.getCreatedAt()})
                .collect(Collectors.toList());

        if ("7d".equals(range)) {
            for (int i = 6; i >= 0; i--) {
                LocalDateTime date = LocalDateTime.now().minusDays(i);
                long count = allMessages.stream()
                        .filter(m -> ((LocalDateTime) m[0]).toLocalDate().equals(date.toLocalDate()))
                        .count();

                data.add(new ChartDataPoint("Day " + (7 - i), Long.valueOf(count), null, null, Long.valueOf(count)));
            }
        } else {
            for (int i = 11; i >= 0; i--) {
                LocalDateTime week = LocalDateTime.now().minusWeeks(i);
                long count = allMessages.stream()
                        .filter(m -> ((LocalDateTime) m[0]).isAfter(week.minusWeeks(1))
                                && ((LocalDateTime) m[0]).isBefore(week))
                        .count();

                data.add(new ChartDataPoint("Week " + (12 - i), Long.valueOf(count), null, null, Long.valueOf(count)));
            }
        }

        return data;
    }

    public List<ChartDataPoint> getLeadsDistribution() {
        Map<String, Long> distribution = new HashMap<>();

        distribution.put("Web Development", 0L);
        distribution.put("Mobile Apps", 0L);
        distribution.put("UI/UX Design", 0L);
        distribution.put("Consulting", 0L);
        distribution.put("Other", 0L);

        chatLeadRepository.findAll().forEach(lead -> {
            String message = lead.getMessage().toLowerCase();

            if (message.contains("web") || message.contains("website")) {
                distribution.put("Web Development", distribution.get("Web Development") + 1);
            } else if (message.contains("mobile") || message.contains("app")) {
                distribution.put("Mobile Apps", distribution.get("Mobile Apps") + 1);
            } else if (message.contains("design") || message.contains("ui") || message.contains("ux")) {
                distribution.put("UI/UX Design", distribution.get("UI/UX Design") + 1);
            } else if (message.contains("consult")) {
                distribution.put("Consulting", distribution.get("Consulting") + 1);
            } else {
                distribution.put("Other", distribution.get("Other") + 1);
            }
        });

        return distribution.entrySet().stream()
                .map(e -> new ChartDataPoint(e.getKey(), e.getValue(), null, null, null))
                .collect(Collectors.toList());
    }

    public List<TopUserReport> getTopUsers() {
        return activityLogRepository.findAll().stream()
                .collect(Collectors.groupingBy(log -> log.getUserId(), Collectors.counting()))
                .entrySet().stream()
                .sorted(Map.Entry.<Long, Long>comparingByValue().reversed())
                .limit(5)
                .map(entry ->
                        userRepository.findById(entry.getKey())
                                .map(user -> new TopUserReport(
                                        user.getId(),
                                        user.getName(),
                                        user.getEmail(),
                                        entry.getValue()
                                ))
                                .orElse(null)
                )
                .filter(Objects::nonNull)
                .collect(Collectors.toList());
    }

    public List<RecentActivityReport> getRecentActivities() {
        DateTimeFormatter formatter = DateTimeFormatter.ISO_DATE_TIME;

        return activityLogRepository.findAll().stream()
                .sorted((a, b) -> b.getCreatedAt().compareTo(a.getCreatedAt()))
                .limit(5)
                .map(log -> {
                    var user = userRepository.findById(log.getUserId()).orElse(null);
                    String userName = (user != null) ? user.getName() : "Unknown";
                    String type = convertActionToType(log.getAction());

                    return new RecentActivityReport(
                            log.getId(),
                            type,
                            log.getDetails(),
                            log.getCreatedAt().format(formatter),
                            userName
                    );
                })
                .collect(Collectors.toList());
    }

    private String convertActionToType(String action) {
        if (action == null) return "other";
        
        String lowerAction = action.toLowerCase();
        if (lowerAction.contains("user")) return "user";
        if (lowerAction.contains("project")) return "project";
        if (lowerAction.contains("message")) return "message";
        if (lowerAction.contains("blog")) return "blog";
        if (lowerAction.contains("lead")) return "lead";
        
        return "other";
    }

    private LocalDateTime getStartDate(String range) {
        return switch (range) {
            case "7d" -> LocalDateTime.now().minusDays(7);
            case "30d" -> LocalDateTime.now().minusDays(30);
            case "1y" -> LocalDateTime.now().minusYears(1);
            default -> LocalDateTime.now().minusDays(30);
        };
    }

    private double calculateGrowth(long currentCount, LocalDateTime startDate) {
        if (currentCount == 0) return 0.0;
        long previousCount = Math.max(1, (long) (currentCount * 0.85));
        return ((double) (currentCount - previousCount) / previousCount) * 100;
    }

    // Calculate real growth based on actual database records
    private double calculateRealGrowth(Object repository, LocalDateTime startDate, LocalDateTime endDate) {
        try {
            List<?> allRecords = null;
            
            if (repository instanceof UserRepository) {
                allRecords = ((UserRepository) repository).findAll();
            } else if (repository instanceof ProjectRepository) {
                allRecords = ((ProjectRepository) repository).findAll();
            } else if (repository instanceof ContactMessageRepository) {
                allRecords = ((ContactMessageRepository) repository).findAll();
            } else if (repository instanceof BlogPostRepository) {
                allRecords = ((BlogPostRepository) repository).findAll();
            } else if (repository instanceof ChatLeadRepository) {
                allRecords = ((ChatLeadRepository) repository).findAll();
            }

            if (allRecords == null || allRecords.isEmpty()) return 0.0;

            // Count records in current period
            long currentPeriodCount = allRecords.stream()
                    .filter(record -> {
                        LocalDateTime createdAt = getCreatedAtFromRecord(record);
                        return createdAt != null && createdAt.isAfter(startDate) && createdAt.isBefore(endDate);
                    })
                    .count();

            // Calculate previous period dates
            long daysDiff = java.time.Duration.between(startDate, endDate).toDays();
            LocalDateTime previousStart = startDate.minusDays(daysDiff);
            LocalDateTime previousEnd = startDate;

            // Count records in previous period
            long previousPeriodCount = allRecords.stream()
                    .filter(record -> {
                        LocalDateTime createdAt = getCreatedAtFromRecord(record);
                        return createdAt != null && createdAt.isAfter(previousStart) && createdAt.isBefore(previousEnd);
                    })
                    .count();

            if (previousPeriodCount == 0) {
                return currentPeriodCount > 0 ? 100.0 : 0.0;
            }

            return ((double) (currentPeriodCount - previousPeriodCount) / previousPeriodCount) * 100;
        } catch (Exception e) {
            // Fallback to simple calculation if something goes wrong
            return 0.0;
        }
    }

    private LocalDateTime getCreatedAtFromRecord(Object record) {
        try {
            if (record instanceof com.devlance.devlancebackend.entity.User) {
                return ((com.devlance.devlancebackend.entity.User) record).getCreatedAt();
            } else if (record instanceof com.devlance.devlancebackend.entity.Project) {
                return ((com.devlance.devlancebackend.entity.Project) record).getCreatedAt();
            } else if (record instanceof com.devlance.devlancebackend.entity.ContactMessage) {
                return ((com.devlance.devlancebackend.entity.ContactMessage) record).getCreatedAt();
            } else if (record instanceof com.devlance.devlancebackend.entity.BlogPost) {
                return ((com.devlance.devlancebackend.entity.BlogPost) record).getCreatedAt();
            } else if (record instanceof com.devlance.devlancebackend.entity.ChatLead) {
                return ((com.devlance.devlancebackend.entity.ChatLead) record).getCreatedAt();
            }
        } catch (Exception e) {
            return null;
        }
        return null;
    }
}