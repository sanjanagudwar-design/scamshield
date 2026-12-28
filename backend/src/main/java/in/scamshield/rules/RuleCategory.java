package in.scamshield.rules;

/**
 * The five deterministic scam detection categories used by ScamShield.
 */
public enum RuleCategory {
    SENSITIVE_INFO("Sensitive info request"),
    UPFRONT_FEE("Upfront fee or payment"),
    URGENCY_FEAR("Urgency or fear tactic"),
    EASY_MONEY_JOB("Prize, easy money, or no-interview job"),
    SUSPICIOUS_LINK("Shortened, lookalike, or unusual link");

    private final String label;

    RuleCategory(String label) {
        this.label = label;
    }

    public String getLabel() {
        return label;
    }
}
