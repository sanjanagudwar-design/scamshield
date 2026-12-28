package in.scamshield.api;

import in.scamshield.rules.RuleMatch;

import java.util.List;

/**
 * Response returned by POST /api/check.
 * Risk score and risk level always come from the deterministic rules engine.
 */
public record CheckResponse(
        int score,
        String riskLevel,
        String riskLabel,
        String originalText,
        String maskedText,
        List<RuleMatch> matches,
        List<String> nextSteps,
        String safetyNote,
        String aiExplanation,
        boolean aiAvailable
) {
}
