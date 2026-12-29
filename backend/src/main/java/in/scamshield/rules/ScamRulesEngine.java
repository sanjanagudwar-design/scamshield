package in.scamshield.rules;

import in.scamshield.masking.PiiMasker;
import org.springframework.stereotype.Component;

import java.util.ArrayList;
import java.util.Comparator;
import java.util.EnumSet;
import java.util.List;
import java.util.Set;
import java.util.regex.Matcher;
import java.util.regex.Pattern;

/**
 * Deterministic rule-based scam detector for messages, job offers, UPI requests, and links in India.
 *
 * The risk score (0-100) comes strictly from these rules, never from an AI model.
 */
@Component
public class ScamRulesEngine {

    private static final int MAX_SCORE = 100;

    private record RuleDefinition(
            String ruleId,
            RuleCategory category,
            Pattern pattern,
            int points,
            String reason,
            String reasonKey
    ) {
    }

    private static final List<RuleDefinition> TEXT_RULES = List.of(
            // 1. Sensitive information requests (OTP, PIN, password, bank/KYC details)
            new RuleDefinition(
                    "INFO_OTP_PIN",
                    RuleCategory.SENSITIVE_INFO,
                    Pattern.compile(
                            "(?i)\\b(?:share|send|enter|tell|provide|verify|submit|forward|give|bhejo|batao|dena|patva|dya)\\s+(?:your\\s+|the\\s+|ur\\s+|aapka\\s+|tumcha\\s+)?(?:otp|one[-\\s]?time[-\\s]?password|upi\\s*pin|mpin|atm\\s*pin|pin|cvv|password|passcode)\\b"
                                    + "|\\b(?:otp|upi\\s*pin|mpin|cvv)\\b",
                            Pattern.CASE_INSENSITIVE
                    ),
                    35,
                    "Asks for or refers to a secret OTP, PIN, CVV, or password. Banks and UPI apps never ask you to share these.",
                    "rule.info.otp"
            ),
            new RuleDefinition(
                    "INFO_BANK_KYC",
                    RuleCategory.SENSITIVE_INFO,
                    Pattern.compile(
                            "(?i)\\b(?:bank\\s+(?:account|details)|aadhaar\\s*(?:number|card|no)?|pan\\s*(?:card|number|no)?|kyc\\s*(?:update|pending|expired|verification)|update\\s+your\\s+kyc|debit\\s+card\\s+number|credit\\s+card\\s+details)\\b",
                            Pattern.CASE_INSENSITIVE
                    ),
                    30,
                    "Requests sensitive bank, Aadhaar, PAN, or KYC details.",
                    "rule.info.bankKyc"
            ),

            // 2. Upfront fee or payment
            new RuleDefinition(
                    "FEE_UPFRONT",
                    RuleCategory.UPFRONT_FEE,
                    Pattern.compile(
                            "(?i)\\b(?:registration\\s+fee|processing\\s+fee|security\\s+deposit|refundable\\s+(?:deposit|fee|amount)|joining\\s+fee|training\\s+fee|pay\\s+(?:rs\\.?|₹|inr)?\\s*[0-9,]+\\s+(?:to|for|first|now)|advance\\s+payment|customs\\s+(?:fee|duty|clearance)|release\\s+fee|unlock\\s+fee)\\b"
                                    + "|(?:₹|rs\\.?|inr)\\s*[0-9,]+\\s*(?:only\\s+)?(?:registration|processing|deposit|fee|charge)",
                            Pattern.CASE_INSENSITIVE
                    ),
                    30,
                    "Asks for an upfront fee, deposit, or payment before giving a job, prize, loan, or refund.",
                    "rule.fee.upfront"
            ),
            new RuleDefinition(
                    "FEE_UPI_COLLECT",
                    RuleCategory.UPFRONT_FEE,
                    Pattern.compile(
                            "(?i)\\b(?:enter\\s+(?:your\\s+)?pin\\s+to\\s+receive|approve\\s+(?:the\\s+)?(?:upi|collect|payment)\\s+request|scan\\s+(?:this\\s+)?qr\\s+to\\s+receive|accept\\s+request\\s+to\\s+get\\s+(?:money|cashback|refund))\\b",
                            Pattern.CASE_INSENSITIVE
                    ),
                    35,
                    "You never need to enter a UPI PIN or scan a QR code to receive money or a refund.",
                    "rule.fee.upiCollect"
            ),

            // 3. Urgency or fear tactics
            new RuleDefinition(
                    "URGENCY_ACCOUNT_BLOCKED",
                    RuleCategory.URGENCY_FEAR,
                    Pattern.compile(
                            "(?i)\\b(?:account\\s+(?:will\\s+be\\s+|has\\s+been\\s+|is\\s+)?(?:blocked|suspended|frozen|deactivated|closed)(?:\\s+today|\\s+immediately|\\s+in\\s+[0-9]+\\s*(?:hours?|hrs?|minutes?|mins?))?|sim\\s+(?:will\\s+be\\s+)?blocked|electricity\\s+(?:power\\s+)?(?:will\\s+be\\s+)?disconnected|power\\s+cut\\s+tonight)\\b",
                            Pattern.CASE_INSENSITIVE
                    ),
                    25,
                    "Uses fear of sudden account, SIM, or electricity disconnection to rush you into acting.",
                    "rule.urgency.blocked"
            ),
            new RuleDefinition(
                    "URGENCY_THREAT_TIME",
                    RuleCategory.URGENCY_FEAR,
                    Pattern.compile(
                            "(?i)\\b(?:urgent|immediately|act\\s+now|last\\s+chance|final\\s+warning|within\\s+[0-9]+\\s*(?:hours?|hrs?|minutes?|mins?)|legal\\s+action|arrest\\s+warrant|digital\\s+arrest|cbi\\s+case|cyber\\s+police\\s+notice|expire[sd]?\\s+today|hurry)\\b",
                            Pattern.CASE_INSENSITIVE
                    ),
                    20,
                    "Creates urgency, time pressure, or legal fear so you don't pause to verify.",
                    "rule.urgency.pressure"
            ),

            // 4. Prizes, easy money, or no-interview jobs
            new RuleDefinition(
                    "EASY_MONEY_PRIZE",
                    RuleCategory.EASY_MONEY_JOB,
                    Pattern.compile(
                            "(?i)\\b(?:congratulations|you\\s+(?:have\\s+)?won|lottery\\s+winner|kbc\\s+(?:winner|lottery|prize)|lucky\\s+(?:draw|winner)|cash\\s+prize|claim\\s+your\\s+(?:prize|reward|gift|bonus)|double\\s+your\\s+money|guaranteed\\s+return[s]?|risk[-\\s]?free\\s+(?:income|profit|return))\\b",
                            Pattern.CASE_INSENSITIVE
                    ),
                    25,
                    "Promises unexpected prizes, lottery wins, or guaranteed easy money.",
                    "rule.easy.prize"
            ),
            new RuleDefinition(
                    "EASY_MONEY_JOB",
                    RuleCategory.EASY_MONEY_JOB,
                    Pattern.compile(
                            "(?i)\\b(?:no\\s+interview|without\\s+(?:any\\s+)?interview|selected\\s+directly|direct\\s+selection|earn\\s+(?:rs\\.?|₹|inr)?\\s*[0-9,]+\\s*(?:per\\s+day|daily|/day|weekly)|like\\s+(?:and\\s+)?subscribe\\s+(?:youtube\\s+)?(?:task|job)|telegram\\s+(?:task|job)|part[-\\s]?time\\s+job.{0,30}(?:daily|earn|telegram|whatsapp))\\b",
                            Pattern.CASE_INSENSITIVE
                    ),
                    25,
                    "Offers a job with no interview or unrealistic daily earnings for simple tasks.",
                    "rule.easy.job"
            )
    );

    private final UrlAnalyzer urlAnalyzer;
    private final PiiMasker piiMasker;

    public ScamRulesEngine(UrlAnalyzer urlAnalyzer, PiiMasker piiMasker) {
        this.urlAnalyzer = urlAnalyzer;
        this.piiMasker = piiMasker;
    }

    public CheckResult check(String rawText) {
        String text = rawText == null ? "" : rawText;
        if (text.isBlank()) {
            return new CheckResult(
                    0,
                    RiskLevel.NO_RED_FLAGS,
                    List.of(),
                    defaultNextSteps(RiskLevel.NO_RED_FLAGS, Set.of()),
                    safetyNote(RiskLevel.NO_RED_FLAGS),
                    ""
            );
        }

        List<RuleMatch> candidates = new ArrayList<>();

        for (RuleDefinition rule : TEXT_RULES) {
            Matcher matcher = rule.pattern().matcher(text);
            if (matcher.find()) {
                candidates.add(new RuleMatch(
                        rule.ruleId(),
                        rule.category(),
                        matcher.group(),
                        matcher.start(),
                        matcher.end(),
                        rule.points(),
                        rule.reason(),
                        rule.reasonKey()
                ));
            }
        }

        candidates.addAll(urlAnalyzer.analyze(text));

        List<RuleMatch> resolved = deduplicateOverlaps(candidates);

        int rawScore = 0;
        Set<RuleCategory> hitCategories = EnumSet.noneOf(RuleCategory.class);
        for (RuleMatch match : resolved) {
            rawScore += match.points();
            hitCategories.add(match.category());
        }

        int finalScore = Math.min(MAX_SCORE, rawScore);
        RiskLevel riskLevel = RiskLevel.fromScore(finalScore);

        return new CheckResult(
                finalScore,
                riskLevel,
                resolved,
                defaultNextSteps(riskLevel, hitCategories),
                safetyNote(riskLevel),
                piiMasker.mask(text)
        );
    }

    private List<RuleMatch> deduplicateOverlaps(List<RuleMatch> matches) {
        List<RuleMatch> sorted = new ArrayList<>(matches);
        sorted.sort(Comparator.comparingInt(RuleMatch::points).reversed()
                .thenComparing((a, b) -> Integer.compare(
                        b.endIndex() - b.startIndex(),
                        a.endIndex() - a.startIndex()))
                .thenComparingInt(RuleMatch::startIndex));

        List<RuleMatch> accepted = new ArrayList<>();
        for (RuleMatch candidate : sorted) {
            boolean overlaps = accepted.stream().anyMatch(existing ->
                    candidate.startIndex() < existing.endIndex() && candidate.endIndex() > existing.startIndex()
            );
            if (!overlaps) {
                accepted.add(candidate);
            }
        }
        accepted.sort(Comparator.comparingInt(RuleMatch::startIndex));
        return accepted;
    }

    private List<String> defaultNextSteps(RiskLevel level, Set<RuleCategory> categories) {
        List<String> steps = new ArrayList<>();
        if (categories.contains(RuleCategory.SENSITIVE_INFO)) {
            steps.add("Do NOT share any OTP, UPI PIN, CVV, password, or KYC details.");
        }
        if (categories.contains(RuleCategory.UPFRONT_FEE)) {
            steps.add("Do NOT pay any fee, deposit, or approve any UPI collect request to receive money.");
        }
        if (categories.contains(RuleCategory.SUSPICIOUS_LINK)) {
            steps.add("Do NOT click the link. Open your bank or app directly from your phone instead.");
        }
        if (categories.contains(RuleCategory.EASY_MONEY_JOB)) {
            steps.add("Verify the company or contest independently through its official website.");
        }
        if (level == RiskLevel.HIGH) {
            steps.add("Block and report the sender. If you already paid or shared details, call 1930 immediately or visit cybercrime.gov.in.");
        } else if (level == RiskLevel.MEDIUM) {
            steps.add("Pause and verify with the sender using a trusted official number before responding.");
            steps.add("Never act under time pressure. You can report suspected scams on cybercrime.gov.in or call 1930.");
        } else {
            steps.add("We found no common red flags, but scammers constantly change tactics.");
            steps.add("Still verify directly with the sender or official website before clicking links or sending money.");
        }
        return steps;
    }

    private String safetyNote(RiskLevel level) {
        if (level == RiskLevel.NO_RED_FLAGS) {
            return "No message can be guaranteed safe. Stay cautious and never share OTPs, PINs, or passwords.";
        }
        return "This score is calculated strictly by ScamShield's rules engine. ScamShield never visits submitted links.";
    }
}
