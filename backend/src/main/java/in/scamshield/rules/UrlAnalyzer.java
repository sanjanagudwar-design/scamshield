package in.scamshield.rules;

import org.springframework.stereotype.Component;

import java.net.URI;
import java.util.ArrayList;
import java.util.List;
import java.util.Locale;
import java.util.Set;
import java.util.regex.Matcher;
import java.util.regex.Pattern;

/**
 * Pure text-only URL analyzer.
 *
 * SAFETY RULE: This class NEVER opens, resolves, pings, or fetches any submitted URL.
 * All checks are strictly syntactic against the raw text.
 */
@Component
public class UrlAnalyzer {

    private static final Pattern URL_PATTERN = Pattern.compile(
            "(?i)(?:https?://|www\\.)[^\\s<>\"'()]+|\\b(?:[a-z0-9-]+\\.)+(?:bit\\.ly|tinyurl\\.com|t\\.co|rb\\.gy|is\\.gd|shorturl\\.at|cutt\\.ly|goo\\.gl|xyz|top|click|tk|ml|ga|cf|gq|zip|mov|buzz|loan|support|online|site|shop|club)(?:/[^\\s<>\"'()]*)?",
            Pattern.CASE_INSENSITIVE
    );

    private static final Set<String> SHORTENER_HOSTS = Set.of(
            "bit.ly", "tinyurl.com", "t.co", "rb.gy", "is.gd", "shorturl.at",
            "cutt.ly", "goo.gl", "tiny.cc", "ow.ly", "buff.ly", "rebrand.ly"
    );

    private static final Set<String> UNUSUAL_TLDS = Set.of(
            ".xyz", ".top", ".click", ".tk", ".ml", ".ga", ".cf", ".gq",
            ".zip", ".mov", ".buzz", ".loan", ".rest", ".work"
    );

    private static final Set<String> TRUSTED_BRAND_KEYWORDS = Set.of(
            "sbi", "onlinesbi", "hdfc", "hdfcbank", "icici", "icicibank",
            "axis", "axisbank", "kotak", "pnb", "paytm", "phonepe", "gpay",
            "googlepay", "bhim", "npci", "uidai", "incometax", "epfo",
            "indiapost", "irctc", "amazon", "flipkart", "bescom", "mahadiscom"
    );

    private static final Set<String> OFFICIAL_DOMAINS = Set.of(
            "sbi.co.in", "onlinesbi.sbi", "hdfcbank.com", "icicibank.com",
            "axisbank.com", "kotak.com", "pnbindia.in", "paytm.com",
            "phonepe.com", "pay.google.com", "bhimupi.org.in", "npci.org.in",
            "uidai.gov.in", "incometax.gov.in", "epfindia.gov.in",
            "indiapost.gov.in", "irctc.co.in", "amazon.in", "flipkart.com",
            "cybercrime.gov.in"
    );

    private static final Pattern IPV4_HOST = Pattern.compile(
            "^(?:[0-9]{1,3}\\.){3}[0-9]{1,3}$"
    );

    public List<RuleMatch> analyze(String text) {
        List<RuleMatch> matches = new ArrayList<>();
        if (text == null || text.isBlank()) {
            return matches;
        }

        Matcher matcher = URL_PATTERN.matcher(text);
        while (matcher.find()) {
            String rawUrl = trimTrailingPunctuation(matcher.group());
            int start = matcher.start();
            int end = start + rawUrl.length();

            String normalized = rawUrl.toLowerCase(Locale.ROOT);
            String candidate = normalized.startsWith("http://") || normalized.startsWith("https://")
                    ? rawUrl
                    : "https://" + rawUrl;

            String host = extractHost(candidate);
            if (host == null || host.isBlank()) {
                continue;
            }
            host = host.toLowerCase(Locale.ROOT);
            if (host.startsWith("www.")) {
                host = host.substring(4);
            }

            if (SHORTENER_HOSTS.contains(host)) {
                matches.add(new RuleMatch(
                        "LINK_SHORTENER",
                        RuleCategory.SUSPICIOUS_LINK,
                        rawUrl,
                        start,
                        end,
                        25,
                        "This is a shortened link, which hides the real destination website.",
                        "rule.link.shortener"
                ));
                continue;
            }

            if (IPV4_HOST.matcher(host).matches()) {
                matches.add(new RuleMatch(
                        "LINK_IP_ADDRESS",
                        RuleCategory.SUSPICIOUS_LINK,
                        rawUrl,
                        start,
                        end,
                        30,
                        "This link uses a raw IP address instead of a real website name.",
                        "rule.link.ip"
                ));
                continue;
            }

            if (host.contains("xn--")) {
                matches.add(new RuleMatch(
                        "LINK_PUNYCODE",
                        RuleCategory.SUSPICIOUS_LINK,
                        rawUrl,
                        start,
                        end,
                        30,
                        "This link uses encoded characters (punycode) that can mimic a trusted site.",
                        "rule.link.punycode"
                ));
                continue;
            }

            if (rawUrl.contains("@") && rawUrl.indexOf('@') < candidate.indexOf('/', 8)
                    || (rawUrl.contains("@") && !rawUrl.contains("mailto:"))) {
                matches.add(new RuleMatch(
                        "LINK_AT_TRICK",
                        RuleCategory.SUSPICIOUS_LINK,
                        rawUrl,
                        start,
                        end,
                        25,
                        "This link contains '@' to disguise the real website address.",
                        "rule.link.atTrick"
                ));
                continue;
            }

            if (isLookalikeDomain(host)) {
                matches.add(new RuleMatch(
                        "LINK_LOOKALIKE",
                        RuleCategory.SUSPICIOUS_LINK,
                        rawUrl,
                        start,
                        end,
                        35,
                        "This link looks similar to a known bank, UPI, or government name but is not the official domain.",
                        "rule.link.lookalike"
                ));
                continue;
            }

            if (hasUnusualTld(host)) {
                matches.add(new RuleMatch(
                        "LINK_UNUSUAL_TLD",
                        RuleCategory.SUSPICIOUS_LINK,
                        rawUrl,
                        start,
                        end,
                        20,
                        "This link uses an unusual domain ending often seen in scam messages.",
                        "rule.link.tld"
                ));
            }
        }
        return matches;
    }

    private String extractHost(String url) {
        try {
            URI uri = URI.create(url);
            if (uri.getHost() != null) {
                return uri.getHost();
            }
        } catch (IllegalArgumentException ignored) {
            // Fall through to simple authority parsing without any network access.
        }
        String withoutScheme = url.replaceFirst("(?i)^https?://", "");
        int slash = withoutScheme.indexOf('/');
        String authority = slash >= 0 ? withoutScheme.substring(0, slash) : withoutScheme;
        int at = authority.lastIndexOf('@');
        if (at >= 0) {
            authority = authority.substring(at + 1);
        }
        int colon = authority.indexOf(':');
        return colon >= 0 ? authority.substring(0, colon) : authority;
    }

    private boolean isLookalikeDomain(String host) {
        if (OFFICIAL_DOMAINS.contains(host)) {
            return false;
        }
        for (String official : OFFICIAL_DOMAINS) {
            if (host.endsWith("." + official)) {
                return false;
            }
        }
        for (String brand : TRUSTED_BRAND_KEYWORDS) {
            if (host.contains(brand)) {
                return true;
            }
        }
        return false;
    }

    private boolean hasUnusualTld(String host) {
        for (String tld : UNUSUAL_TLDS) {
            if (host.endsWith(tld)) {
                return true;
            }
        }
        return false;
    }

    private String trimTrailingPunctuation(String raw) {
        int end = raw.length();
        while (end > 0) {
            char c = raw.charAt(end - 1);
            if (c == '.' || c == ',' || c == ';' || c == ':' || c == '!' || c == '?') {
                end--;
            } else {
                break;
            }
        }
        return raw.substring(0, end);
    }
}
