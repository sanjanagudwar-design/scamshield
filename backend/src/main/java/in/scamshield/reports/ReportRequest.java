package in.scamshield.reports;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;

/**
 * Payload submitted only when a user explicitly chooses to report a message to the community.
 */
public record ReportRequest(
        @NotBlank(message = "Message text is required.")
        @Size(max = 5000, message = "Message must be 5,000 characters or fewer.")
        String text,
        String category
) {
}
