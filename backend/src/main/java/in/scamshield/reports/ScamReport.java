package in.scamshield.reports;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.PrePersist;
import jakarta.persistence.Table;

import java.time.Instant;

/**
 * Anonymous community scam report.
 * Stores ONLY masked message text (phones, accounts, cards, OTPs, and UPI IDs removed).
 */
@Entity
@Table(name = "scam_reports")
public class ScamReport {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "masked_message", nullable = false, columnDefinition = "TEXT")
    private String maskedMessage;

    @Column(name = "category", nullable = false, length = 40)
    private String category;

    @Column(name = "risk_score", nullable = false)
    private int riskScore;

    @Column(name = "risk_level", nullable = false, length = 20)
    private String riskLevel;

    @Column(name = "rule_ids", nullable = false, length = 255)
    private String ruleIds;

    @Column(name = "created_at", nullable = false)
    private Instant createdAt;

    public ScamReport() {
    }

    public ScamReport(String maskedMessage, String category, int riskScore, String riskLevel, String ruleIds) {
        this.maskedMessage = maskedMessage;
        this.category = category;
        this.riskScore = riskScore;
        this.riskLevel = riskLevel;
        this.ruleIds = ruleIds;
    }

    @PrePersist
    void onCreate() {
        if (this.createdAt == null) {
            this.createdAt = Instant.now();
        }
    }

    public Long getId() {
        return id;
    }

    public String getMaskedMessage() {
        return maskedMessage;
    }

    public String getCategory() {
        return category;
    }

    public int getRiskScore() {
        return riskScore;
    }

    public String getRiskLevel() {
        return riskLevel;
    }

    public String getRuleIds() {
        return ruleIds;
    }

    public Instant getCreatedAt() {
        return createdAt;
    }
}
