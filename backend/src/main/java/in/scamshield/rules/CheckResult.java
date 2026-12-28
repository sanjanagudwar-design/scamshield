package in.scamshield.rules;

import java.util.List;

/**
 * Result returned by the deterministic ScamShield rules engine.
 * Checked messages are not saved unless the user explicitly submits a community report.
 */
public record CheckResult(
        int score,
        RiskLevel riskLevel,
        List<RuleMatch> matches,
        List<String> nextSteps,
        String safetyNote,
        String maskedText
) {
}
