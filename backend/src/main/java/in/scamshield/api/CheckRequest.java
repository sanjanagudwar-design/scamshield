package in.scamshield.api;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;

/**
 * Request body for POST /api/check.
 * Submitted text is analyzed in memory and never stored unless the user reports it.
 */
public record CheckRequest(
        @NotBlank(message = "Please paste a message or link to check.")
        @Size(max = 5000, message = "Message must be 5,000 characters or fewer.")
        String text,
        String language
) {
    public String normalizedLanguage() {
        if (language == null || language.isBlank()) {
            return "en";
        }
        return switch (language.trim().toLowerCase()) {
            case "hi", "hindi" -> "hi";
            case "mr", "marathi" -> "mr";
            default -> "en";
        };
    }
}
