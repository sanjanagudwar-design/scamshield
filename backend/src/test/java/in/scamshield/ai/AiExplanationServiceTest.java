package in.scamshield.ai;

import com.fasterxml.jackson.databind.ObjectMapper;
import in.scamshield.masking.PiiMasker;
import in.scamshield.rules.CheckResult;
import in.scamshield.rules.ScamRulesEngine;
import in.scamshield.rules.UrlAnalyzer;
import org.junit.jupiter.api.Test;

import java.util.Optional;

import static org.junit.jupiter.api.Assertions.assertFalse;
import static org.junit.jupiter.api.Assertions.assertTrue;

class AiExplanationServiceTest {

    private final ScamRulesEngine engine = new ScamRulesEngine(new UrlAnalyzer(), new PiiMasker());

    @Test
    void returnsEmptyGracefullyWhenApiKeyIsMissing() {
        AiExplanationService service = new AiExplanationService(
                "gemini",
                "",
                "gemini-2.0-flash",
                "https://api.openai.com/v1",
                new ObjectMapper()
        );

        assertFalse(service.isConfigured());
        CheckResult result = engine.check("Share your OTP 482913 right now!");
        Optional<String> explanation = service.explain(result, "en");
        assertTrue(explanation.isEmpty());
    }
}
