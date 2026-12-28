package in.scamshield.rules;

import in.scamshield.masking.PiiMasker;
import org.junit.jupiter.api.Test;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertFalse;
import static org.junit.jupiter.api.Assertions.assertTrue;

class ScamRulesEngineTest {

    private final ScamRulesEngine engine = new ScamRulesEngine(new UrlAnalyzer(), new PiiMasker());

    @Test
    void flagsHighRiskBankKycOtpScam() {
        String msg = "URGENT: Your SBI account will be blocked today! Share your OTP 445566 "
                + "and update KYC at https://sbi-kyc-update.com or call +91 9876543210.";
        CheckResult result = engine.check(msg);

        assertEquals(RiskLevel.HIGH, result.riskLevel());
        assertTrue(result.score() >= 60 && result.score() <= 100);
        assertFalse(result.matches().isEmpty());
        assertFalse(result.maskedText().contains("445566"));
        assertFalse(result.maskedText().contains("9876543210"));
        assertTrue(result.nextSteps().stream().anyMatch(s -> s.contains("1930")));
    }

    @Test
    void flagsNoInterviewJobWithUpfrontFee() {
        String msg = "Part-time job! Selected directly with no interview. Earn Rs 5000 daily. "
                + "Pay Rs 499 registration fee to start today.";
        CheckResult result = engine.check(msg);

        assertTrue(result.score() >= 55);
        assertTrue(result.matches().stream().anyMatch(m -> m.category() == RuleCategory.EASY_MONEY_JOB));
        assertTrue(result.matches().stream().anyMatch(m -> m.category() == RuleCategory.UPFRONT_FEE));
    }

    @Test
    void flagsUpiCollectPinScam() {
        String msg = "To receive your cashback refund, enter your PIN to receive money now.";
        CheckResult result = engine.check(msg);

        assertEquals(RiskLevel.MEDIUM, result.riskLevel());
        assertTrue(result.matches().stream().anyMatch(m -> m.ruleId().equals("FEE_UPI_COLLECT")));
    }

    @Test
    void capsScoreAtOneHundred() {
        String msg = "URGENT! Account blocked today! Share OTP 1234, bank details, KYC update. "
                + "Pay registration fee Rs 999. Congratulations you won KBC lottery! "
                + "Click https://bit.ly/free-cash-now";
        CheckResult result = engine.check(msg);

        assertEquals(100, result.score());
        assertEquals(RiskLevel.HIGH, result.riskLevel());
    }

    @Test
    void neverCallsCleanMessage100PercentSafe() {
        String msg = "Hey, are we still meeting at the coffee shop around 5 PM today?";
        CheckResult result = engine.check(msg);

        assertEquals(0, result.score());
        assertEquals(RiskLevel.NO_RED_FLAGS, result.riskLevel());
        assertFalse(result.safetyNote().toLowerCase().contains("100% safe"));
        assertTrue(result.matches().isEmpty());
    }

    @Test
    void returnsValidHighlightOffsets() {
        String msg = "Please share your OTP immediately at https://bit.ly/abc12";
        CheckResult result = engine.check(msg);

        for (RuleMatch match : result.matches()) {
            String slice = msg.substring(match.startIndex(), match.endIndex());
            assertEquals(match.matchedText(), slice);
        }
    }
}
