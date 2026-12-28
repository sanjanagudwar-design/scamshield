CREATE TABLE IF NOT EXISTS scam_reports (
    id BIGSERIAL PRIMARY KEY,
    masked_message TEXT NOT NULL,
    category VARCHAR(40) NOT NULL,
    risk_score INTEGER NOT NULL,
    risk_level VARCHAR(20) NOT NULL,
    rule_ids VARCHAR(255) NOT NULL DEFAULT '',
    created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_scam_reports_created_at ON scam_reports (created_at DESC);
CREATE INDEX IF NOT EXISTS idx_scam_reports_risk_level ON scam_reports (risk_level);
