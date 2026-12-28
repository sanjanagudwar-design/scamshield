package in.scamshield.reports;

import in.scamshield.masking.PiiMasker;
import in.scamshield.rules.CheckResult;
import in.scamshield.rules.RuleMatch;
import in.scamshield.rules.ScamRulesEngine;
import jakarta.validation.Valid;
import org.springframework.data.domain.PageRequest;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.ResponseStatus;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;
import java.util.stream.Collectors;

/**
 * Community scam reports API.
 * Always re-masks PII server-side before saving so personal details are never stored or exposed.
 */
@RestController
@RequestMapping("/api/reports")
public class ReportController {

    private final ScamReportRepository reportRepository;
    private final ScamRulesEngine rulesEngine;
    private final PiiMasker piiMasker;

    public ReportController(
            ScamReportRepository reportRepository,
            ScamRulesEngine rulesEngine,
            PiiMasker piiMasker
    ) {
        this.reportRepository = reportRepository;
        this.rulesEngine = rulesEngine;
        this.piiMasker = piiMasker;
    }

    @GetMapping
    public List<ReportResponse> listReports(
            @RequestParam(required = false) String riskLevel,
            @RequestParam(defaultValue = "30") int limit
    ) {
        int safeLimit = Math.max(1, Math.min(limit, 100));
        PageRequest page = PageRequest.of(0, safeLimit);

        List<ScamReport> reports = (riskLevel != null && !riskLevel.isBlank() && !"ALL".equalsIgnoreCase(riskLevel))
                ? reportRepository.findByRiskLevelOrderByCreatedAtDesc(riskLevel.trim().toUpperCase(), page)
                : reportRepository.findAllByOrderByCreatedAtDesc(page);

        return reports.stream().map(ReportResponse::from).toList();
    }

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public ReportResponse createReport(@Valid @RequestBody ReportRequest request) {
        CheckResult check = rulesEngine.check(request.text());
        String masked = piiMasker.mask(request.text());

        String category = (request.category() != null && !request.category().isBlank())
                ? request.category().trim().toUpperCase()
                : (check.matches().isEmpty() ? "GENERAL" : check.matches().get(0).category().name());

        String ruleIds = check.matches().stream()
                .map(RuleMatch::ruleId)
                .distinct()
                .collect(Collectors.joining(","));

        ScamReport saved = reportRepository.save(new ScamReport(
                masked,
                category,
                check.score(),
                check.riskLevel().name(),
                ruleIds
        ));

        return ReportResponse.from(saved);
    }
}
