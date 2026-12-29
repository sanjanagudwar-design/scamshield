package in.scamshield.masking;

import org.springframework.stereotype.Component;

import java.util.regex.Matcher;
import java.util.regex.Pattern;

/**
 * Masks sensitive personal information (phone numbers, bank/card account numbers,
 * and OTP/PIN codes) before text is sent to an AI provider or saved in a community report.
 */
@Component
public class PiiMasker {

    // OTP / PIN / CVV codes near a label, e.g. "OTP is 482913", "OTP: 1234", "code 556677"
    private static final Pattern OTP_WITH_LABEL = Pattern.compile(
            "(?i)(\\b(?:otp|one[-\\s]?time[-\\s]?password|upi\\s*pin|mpin|atm\\s*pin|pin|cvv|passcode|verification\\s*code)\\b"
                    + "(?:\\s*(?:is|code|:|-|=|\\s)\\s*){0,2})([0-9]{3,8})\\b"
    );

    // 13-19 digit card numbers with optional spaces or hyphens
    private static final Pattern CARD_NUMBER = Pattern.compile(
            "(?<![0-9])(?:[0-9]{4}[\\s-]?){3}[0-9]{1,7}(?![0-9])"
    );

    // Account numbers explicitly labelled (9 to 18 digits), e.g. "Account No: 12345678901234"
    private static final Pattern ACCOUNT_WITH_LABEL = Pattern.compile(
            "(?i)(\\b(?:a/c|ac|acct|account|acc)(?:\\s*(?:no\\.?|number|#))?\\s*(?:[:\\-=]\\s*)?)([0-9]{9,18})\\b"
    );

    // Indian mobile numbers with optional +91 / 91 / 0 prefix and optional space/hyphen
    private static final Pattern INDIAN_PHONE = Pattern.compile(
            "(?<![0-9])(?:\\+91[\\s-]?|91[\\s-]?|0)?[6-9][0-9]{4}[\\s-]?[0-9]{5}(?![0-9])"
    );

    // Remaining standalone long numeric sequences (9-18 digits, e.g. unlabelled bank account numbers)
    private static final Pattern LONG_ACCOUNT_NUMBER = Pattern.compile(
            "(?<![0-9])[0-9]{9,18}(?![0-9])"
    );

    // UPI IDs (e.g. name@okaxis, 9876543210@ybl)
    private static final Pattern UPI_ID = Pattern.compile(
            "(?<![a-zA-Z0-9._-])([a-zA-Z0-9._-]{2,})@(okaxis|okhdfcbank|okicici|oksbi|ybl|ibl|axl|paytm|upi|apl|fbl|kotak|barodampay|sbi)(?![a-zA-Z0-9.-])",
            Pattern.CASE_INSENSITIVE
    );

    /**
     * Masks OTPs, card numbers, account numbers, Indian phone numbers, and UPI handles.
     */
    public String mask(String input) {
        if (input == null || input.isBlank()) {
            return "";
        }

        String result = input;
        result = replaceGroup2(OTP_WITH_LABEL, result, "[OTP_MASKED]");
        result = replaceGroup2(ACCOUNT_WITH_LABEL, result, "[ACCOUNT_MASKED]");
        result = CARD_NUMBER.matcher(result).replaceAll("[CARD_MASKED]");
        result = INDIAN_PHONE.matcher(result).replaceAll("[PHONE_MASKED]");
        result = LONG_ACCOUNT_NUMBER.matcher(result).replaceAll("[ACCOUNT_MASKED]");
        result = UPI_ID.matcher(result).replaceAll("[UPI_MASKED]");
        return result;
    }

    private String replaceGroup2(Pattern pattern, String input, String replacement) {
        Matcher matcher = pattern.matcher(input);
        StringBuffer sb = new StringBuffer();
        while (matcher.find()) {
            matcher.appendReplacement(sb, Matcher.quoteReplacement(matcher.group(1) + replacement));
        }
        matcher.appendTail(sb);
        return sb.toString();
    }
}
