package in.scamshield.ai;

import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import in.scamshield.rules.CheckResult;
import in.scamshield.rules.RuleMatch;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;

import java.net.URI;
import java.net.http.HttpClient;
import java.net.http.HttpRequest;
import java.net.http.HttpResponse;
import java.time.Duration;
import java.util.List;
import java.util.Map;
import java.util.Optional;
import java.util.stream.Collectors;

/**
 * Optional AI explainer for ScamShield.
 *
 * SAFETY RULES:
 * - API key is read exclusively from backend configuration/environment variables.
 * - Only maskedText (with phones, account numbers, cards, OTPs, and UPI IDs masked) is sent.
 * - The risk score always comes from the deterministic rules engine, never from the AI.
 * - If the AI key is missing or the provider is unavailable, returns Optional.empty() gracefully.
 */
@Service
public class AiExplanationService {

    private static final Logger log = LoggerFactory.getLogger(AiExplanationService.class);

    private final String provider;
    private final String apiKey;
    private final String model;
    private final String openAiBaseUrl;
    private final ObjectMapper objectMapper;
    private final HttpClient httpClient;

    public AiExplanationService(
            @Value("${scamshield.ai.provider:gemini}") String provider,
            @Value("${scamshield.ai.api-key:}") String apiKey,
            @Value("${scamshield.ai.model:gemini-2.0-flash}") String model,
            @Value("${scamshield.ai.openai-base-url:https://api.openai.com/v1}") String openAiBaseUrl,
            ObjectMapper objectMapper
    ) {
        this.provider = provider == null ? "gemini" : provider.trim().toLowerCase();
        this.apiKey = apiKey == null ? "" : apiKey.trim();
        this.model = model == null ? "gemini-2.0-flash" : model.trim();
        this.openAiBaseUrl = openAiBaseUrl == null ? "https://api.openai.com/v1" : openAiBaseUrl.trim();
        this.objectMapper = objectMapper;
        this.httpClient = HttpClient.newBuilder()
                .connectTimeout(Duration.ofSeconds(5))
                .build();
    }

    public boolean isConfigured() {
        return !apiKey.isBlank();
    }

    public Optional<String> explain(CheckResult result, String languageCode) {
        if (!isConfigured() || result == null) {
            return Optional.empty();
        }

        String prompt = buildPrompt(result, languageCode);
        try {
            if ("openai".equals(provider)) {
                return callOpenAiCompatible(prompt);
            }
            return callGemini(prompt);
        } catch (Exception ex) {
            log.warn("AI explanation unavailable ({}): {}", provider, ex.getMessage());
            return Optional.empty();
        }
    }

    private String buildPrompt(CheckResult result, String languageCode) {
        String langName = switch (languageCode) {
            case "hi" -> "Hindi (Devanagari script)";
            case "mr" -> "Marathi (Devanagari script)";
            default -> "simple English";
        };

        String triggeredRules = result.matches().isEmpty()
                ? "None"
                : result.matches().stream()
                .map(RuleMatch::reason)
                .distinct()
                .collect(Collectors.joining("; "));

        return "You are ScamShield, a helpful cyber-safety assistant for people in India.\n"
                + "Explain the following rule-based scam check result in 3-4 short, simple sentences in " + langName + ".\n"
                + "Strict rules:\n"
                + "- Do NOT change or contradict the rule-based score (" + result.score() + "/100, level: "
                + result.riskLevel().getLabel() + ").\n"
                + "- NEVER say the message is '100% safe' or 'completely safe'.\n"
                + "- Do NOT advise clicking any link.\n"
                + "- Masked message: " + result.maskedText() + "\n"
                + "- Triggered rule reasons: " + triggeredRules;
    }

    private Optional<String> callGemini(String prompt) throws Exception {
        String url = "https://generativelanguage.googleapis.com/v1beta/models/"
                + model + ":generateContent?key=" + apiKey;

        Map<String, Object> body = Map.of(
                "contents", List.of(
                        Map.of("parts", List.of(Map.of("text", prompt)))
                )
        );

        HttpRequest request = HttpRequest.newBuilder()
                .uri(URI.create(url))
                .timeout(Duration.ofSeconds(10))
                .header("Content-Type", "application/json")
                .POST(HttpRequest.BodyPublishers.ofString(objectMapper.writeValueAsString(body)))
                .build();

        HttpResponse<String> response = httpClient.send(request, HttpResponse.BodyHandlers.ofString());
        if (response.statusCode() < 200 || response.statusCode() >= 300) {
            log.warn("Gemini API returned HTTP {}", response.statusCode());
            return Optional.empty();
        }

        JsonNode root = objectMapper.readTree(response.body());
        String text = root.path("candidates").path(0).path("content").path("parts").path(0).path("text").asText("");
        return text.isBlank() ? Optional.empty() : Optional.of(text.trim());
    }

    private Optional<String> callOpenAiCompatible(String prompt) throws Exception {
        String url = openAiBaseUrl.endsWith("/")
                ? openAiBaseUrl + "chat/completions"
                : openAiBaseUrl + "/chat/completions";

        Map<String, Object> body = Map.of(
                "model", model,
                "messages", List.of(
                        Map.of("role", "user", "content", prompt)
                ),
                "temperature", 0.2
        );

        HttpRequest request = HttpRequest.newBuilder()
                .uri(URI.create(url))
                .timeout(Duration.ofSeconds(10))
                .header("Content-Type", "application/json")
                .header("Authorization", "Bearer " + apiKey)
                .POST(HttpRequest.BodyPublishers.ofString(objectMapper.writeValueAsString(body)))
                .build();

        HttpResponse<String> response = httpClient.send(request, HttpResponse.BodyHandlers.ofString());
        if (response.statusCode() < 200 || response.statusCode() >= 300) {
            log.warn("OpenAI-compatible API returned HTTP {}", response.statusCode());
            return Optional.empty();
        }

        JsonNode root = objectMapper.readTree(response.body());
        String text = root.path("choices").path(0).path("message").path("content").asText("");
        return text.isBlank() ? Optional.empty() : Optional.of(text.trim());
    }
}
