package in.scamshield.rules;

import org.junit.jupiter.api.Test;

import java.util.List;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertFalse;
import static org.junit.jupiter.api.Assertions.assertTrue;

class UrlAnalyzerTest {

    private final UrlAnalyzer analyzer = new UrlAnalyzer();

    @Test
    void detectsShortenedUrls() {
        List<RuleMatch> matches = analyzer.analyze("Click here now: https://bit.ly/3fakeKyc");
        assertEquals(1, matches.size());
        assertEquals("LINK_SHORTENER", matches.get(0).ruleId());
        assertEquals("https://bit.ly/3fakeKyc", matches.get(0).matchedText());
    }

    @Test
    void detectsLookalikeBankDomain() {
        List<RuleMatch> matches = analyzer.analyze("Update KYC at https://sbi-kyc-verify.com/login");
        assertEquals(1, matches.size());
        assertEquals("LINK_LOOKALIKE", matches.get(0).ruleId());
    }

    @Test
    void allowsOfficialBankDomain() {
        List<RuleMatch> matches = analyzer.analyze("Visit official site https://www.onlinesbi.sbi/ or https://cybercrime.gov.in");
        assertTrue(matches.isEmpty());
    }

    @Test
    void detectsRawIpAndUnusualTld() {
        List<RuleMatch> ipMatches = analyzer.analyze("Open http://192.168.1.45/verify");
        assertEquals("LINK_IP_ADDRESS", ipMatches.get(0).ruleId());

        List<RuleMatch> tldMatches = analyzer.analyze("Claim reward https://lucky-bonus.xyz/claim");
        assertEquals("LINK_UNUSUAL_TLD", tldMatches.get(0).ruleId());
    }

    @Test
    void detectsPunycodeAndAtTrick() {
        List<RuleMatch> puny = analyzer.analyze("Login https://xn--sb-8va.com");
        assertFalse(puny.isEmpty());
        assertEquals("LINK_PUNYCODE", puny.get(0).ruleId());

        List<RuleMatch> atTrick = analyzer.analyze("Open https://sbi.co.in@evil.example/login");
        assertFalse(atTrick.isEmpty());
        assertEquals("LINK_AT_TRICK", atTrick.get(0).ruleId());
    }
}
