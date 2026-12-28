package in.scamshield.masking;

import org.junit.jupiter.api.Test;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertFalse;
import static org.junit.jupiter.api.Assertions.assertTrue;

class PiiMaskerTest {

    private final PiiMasker masker = new PiiMasker();

    @Test
    void masksOtpWithLabel() {
        String input = "Your OTP is 482913. Do not share OTP: 9911.";
        String result = masker.mask(input);
        assertFalse(result.contains("482913"));
        assertFalse(result.contains("9911"));
        assertTrue(result.contains("[OTP_MASKED]"));
    }

    @Test
    void masksIndianPhoneNumbers() {
        String input = "Call +91 9876543210 or 87654-32109 immediately.";
        String result = masker.mask(input);
        assertFalse(result.contains("9876543210"));
        assertFalse(result.contains("87654-32109"));
        assertTrue(result.contains("[PHONE_MASKED]"));
    }

    @Test
    void masksBankAccountAndCardNumbers() {
        String input = "Account No: 12345678901234 and card 4532 1234 5678 9010.";
        String result = masker.mask(input);
        assertFalse(result.contains("12345678901234"));
        assertFalse(result.contains("4532 1234 5678 9010"));
        assertTrue(result.contains("[ACCOUNT_MASKED]"));
        assertTrue(result.contains("[CARD_MASKED]"));
    }

    @Test
    void masksUpiHandles() {
        String input = "Send Rs 500 to fakejob.hr@okaxis now.";
        String result = masker.mask(input);
        assertFalse(result.contains("fakejob.hr@okaxis"));
        assertTrue(result.contains("[UPI_MASKED]"));
    }

    @Test
    void handlesBlankAndNullSafely() {
        assertEquals("", masker.mask(null));
        assertEquals("", masker.mask("   "));
    }
}
