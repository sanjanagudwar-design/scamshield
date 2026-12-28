package in.scamshield.rules;

/**
 * Overall risk level derived strictly from the rules engine score (0-100).
 * Never labels any message as "100% safe".
 */
public enum RiskLevel {
    HIGH("High"),
    MEDIUM("Medium"),
    NO_RED_FLAGS("No red flags found");

    private final String label;

    RiskLevel(String label) {
        this.label = label;
    }

    public String getLabel() {
        return label;
    }

    public static RiskLevel fromScore(int score) {
        if (score >= 60) {
            return HIGH;
        }
        if (score >= 25) {
            return MEDIUM;
        }
        return NO_RED_FLAGS;
    }
}
