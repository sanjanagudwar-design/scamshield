package in.scamshield.rules;

/**
 * A single rule trigger found inside the submitted text.
 * Start and end indexes are half-open [startIndex, endIndex) offsets in the original text.
 */
public record RuleMatch(
        String ruleId,
        RuleCategory category,
        String matchedText,
        int startIndex,
        int endIndex,
        int points,
        String reason,
        String reasonKey
) {
}
