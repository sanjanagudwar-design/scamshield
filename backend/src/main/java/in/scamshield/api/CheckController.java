package in.scamshield.api;

import in.scamshield.ai.AiExplanationService;
import in.scamshield.rules.CheckResult;
import in.scamshield.rules.ScamRulesEngine;
import jakarta.validation.Valid;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.Map;
import java.util.Optional;

/**
 * Stateless scam-checking endpoint.
 * Does NOT save submitted messages to any database.
 */
@RestController
@RequestMapping("/api")
public class CheckController {

    private final ScamRulesEngine rulesEngine;
    private final AiExplanationService aiExplanationService;

    public CheckController(ScamRulesEngine rulesEngine, AiExplanationService aiExplanationService) {
        this.rulesEngine = rulesEngine;
        this.aiExplanationService = aiExplanationService;
    }

    @GetMapping("/health")
    public Map<String, Object> health() {
        return Map.of(
                "status", "ok",
                "service", "ScamShield API",
                "aiConfigured", aiExplanationService.isConfigured()
        );
    }

    @PostMapping("/check")
    public CheckResponse check(@Valid @RequestBody CheckRequest request) {
        CheckResult result = rulesEngine.check(request.text());
        Optional<String> aiExplanation = aiExplanationService.explain(result, request.normalizedLanguage());

        return new CheckResponse(
                result.score(),
                result.riskLevel().name(),
                result.riskLevel().getLabel(),
                request.text(),
                result.maskedText(),
                result.matches(),
                result.nextSteps(),
                result.safetyNote(),
                aiExplanation.orElse(null),
                aiExplanation.isPresent()
        );
    }
}
