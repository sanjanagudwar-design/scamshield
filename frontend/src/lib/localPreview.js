// Local rules preview ONLY used when the Spring Boot backend on :8080 is offline.
// Mirrors backend/src/main/java/in/scamshield/rules/ScamRulesEngine.java so users
// can preview the Result page immediately during UI testing.

const PREVIEW_RULES = [
  {
    ruleId: 'INFO_OTP_PIN',
    category: 'SENSITIVE_INFO',
    regex: /\b(?:otp|upi\s*pin|mpin|atm\s*pin|cvv|password|passcode)\b/i,
    points: 35,
    reasonKey: 'rule.info.otp',
    reason: 'Asks for or refers to a secret OTP, PIN, CVV, or password.',
  },
  {
    ruleId: 'INFO_BANK_KYC',
    category: 'SENSITIVE_INFO',
    regex: /\b(?:bank\s+(?:account|details)|aadhaar|pan\s*card|kyc\s*(?:update|pending|expired|verification))\b/i,
    points: 30,
    reasonKey: 'rule.info.bankKyc',
    reason: 'Requests sensitive bank, Aadhaar, PAN, or KYC details.',
  },
  {
    ruleId: 'FEE_UPFRONT',
    category: 'UPFRONT_FEE',
    regex: /\b(?:registration\s+fee|processing\s+fee|security\s+deposit|joining\s+fee|advance\s+payment|pay\s+(?:rs\.?|₹|inr)?\s*[0-9,]+)\b/i,
    points: 30,
    reasonKey: 'rule.fee.upfront',
    reason: 'Asks for an upfront fee, deposit, or advance payment.',
  },
  {
    ruleId: 'FEE_UPI_COLLECT',
    category: 'UPFRONT_FEE',
    regex: /\b(?:enter\s+(?:your\s+)?(?:upi\s+)?pin\s+to\s+receive|scan\s+(?:this\s+)?qr\s+to\s+receive)\b/i,
    points: 35,
    reasonKey: 'rule.fee.upiCollect',
    reason: 'You never need to enter a UPI PIN or scan a QR code to receive money.',
  },
  {
    ruleId: 'URGENCY_ACCOUNT_BLOCKED',
    category: 'URGENCY_FEAR',
    regex: /\b(?:account\s+(?:will\s+be\s+|has\s+been\s+)?(?:blocked|suspended|frozen|deactivated)|electricity\s+disconnected|sim\s+blocked)\b/i,
    points: 25,
    reasonKey: 'rule.urgency.blocked',
    reason: 'Uses fear of account, SIM, or power disconnection to rush you.',
  },
  {
    ruleId: 'URGENCY_THREAT_TIME',
    category: 'URGENCY_FEAR',
    regex: /\b(?:urgent|immediately|act\s+now|last\s+chance|digital\s+arrest|legal\s+action|expire[sd]?\s+today|hurry)\b/i,
    points: 20,
    reasonKey: 'rule.urgency.pressure',
    reason: 'Creates urgency or legal fear so you do not pause to verify.',
  },
  {
    ruleId: 'EASY_MONEY_PRIZE',
    category: 'EASY_MONEY_JOB',
    regex: /\b(?:congratulations|you\s+won|lottery|kbc|cash\s+prize|guaranteed\s+returns?|double\s+your\s+money)\b/i,
    points: 25,
    reasonKey: 'rule.easy.prize',
    reason: 'Promises unexpected prizes, lottery wins, or guaranteed easy money.',
  },
  {
    ruleId: 'EASY_MONEY_JOB',
    category: 'EASY_MONEY_JOB',
    regex: /\b(?:no\s+interview|selected\s+directly|earn\s+(?:rs\.?|₹|inr)?\s*[0-9,]+\s*(?:daily|per\s+day)|telegram\s+task)\b/i,
    points: 25,
    reasonKey: 'rule.easy.job',
    reason: 'Offers a job with no interview or unrealistic daily earnings.',
  },
  {
    ruleId: 'LINK_SHORTENER',
    category: 'SUSPICIOUS_LINK',
    regex: /(?:https?:\/\/)?(?:bit\.ly|tinyurl\.com|t\.co|rb\.gy|is\.gd|cutt\.ly)\/[^\s]+/i,
    points: 25,
    reasonKey: 'rule.link.shortener',
    reason: 'Shortened link that hides the real destination website.',
  },
  {
    ruleId: 'LINK_LOOKALIKE',
    category: 'SUSPICIOUS_LINK',
    regex: /https?:\/\/[a-z0-9-]*(?:sbi|hdfc|icici|paytm|phonepe|gpay)[a-z0-9-]*\.(?!co\.in|com\/|sbi\/)[a-z.]+[^\s]*/i,
    points: 35,
    reasonKey: 'rule.link.lookalike',
    reason: 'Looks similar to a trusted bank/UPI name but is not the official domain.',
  },
];

export function runLocalPreviewCheck(text) {
  const matches = [];
  for (const rule of PREVIEW_RULES) {
    const m = rule.regex.exec(text);
    if (m) {
      matches.push({
        ruleId: rule.ruleId,
        category: rule.category,
        matchedText: m[0],
        startIndex: m.index,
        endIndex: m.index + m[0].length,
        points: rule.points,
        reason: rule.reason,
        reasonKey: rule.reasonKey,
      });
    }
  }

  matches.sort((a, b) => a.startIndex - b.startIndex);
  const rawScore = matches.reduce((sum, item) => sum + item.points, 0);
  const score = Math.min(100, rawScore);
  const riskLevel = score >= 60 ? 'HIGH' : score >= 25 ? 'MEDIUM' : 'NO_RED_FLAGS';
  const riskLabel =
    riskLevel === 'HIGH' ? 'High' : riskLevel === 'MEDIUM' ? 'Medium' : 'No red flags found';

  const nextSteps = [];
  if (riskLevel === 'HIGH') {
    nextSteps.push('Do NOT share any OTP, UPI PIN, CVV, password, or click the link.');
    nextSteps.push('If you already paid or shared details, call 1930 immediately or visit cybercrime.gov.in.');
  } else if (riskLevel === 'MEDIUM') {
    nextSteps.push('Pause and verify directly with the official company or bank number.');
    nextSteps.push('Never act under time pressure.');
  } else {
    nextSteps.push('No common red flags found, but no message can be guaranteed safe.');
    nextSteps.push('Still verify directly before sending money or clicking links.');
  }

  return {
    score,
    riskLevel,
    riskLabel,
    originalText: text,
    maskedText: text.replace(/\b\d{10}\b/g, '[PHONE_MASKED]'),
    matches,
    nextSteps,
    safetyNote:
      'Local UI preview mode (Spring Boot backend on port 8080 is offline). Links are never opened.',
    aiExplanation: null,
    aiAvailable: false,
    isLocalPreview: true,
  };
}
