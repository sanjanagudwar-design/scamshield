package in.scamshield.reports;

import java.time.Instant;
import java.util.Arrays;
import java.util.List;

public record ReportResponse(
        Long id,
        String maskedMessage,
        String category,
        int riskScore,
        String riskLevel,
        List<String> ruleIds,
        Instant createdAt
) {
    public static ReportResponse from(ScamReport report) {
        List<String> rules = (report.getRuleIds() == null || report.getRuleIds().isBlank())
                ? List.of()
                : Arrays.asList(report.getRuleIds().split(","));
        return new ReportResponse(
                report.getId(),
                report.getMaskedMessage(),
                report.getCategory(),
                report.getRiskScore(),
                report.getRiskLevel(),
                rules,
                report.getCreatedAt()
        );
    }
}
