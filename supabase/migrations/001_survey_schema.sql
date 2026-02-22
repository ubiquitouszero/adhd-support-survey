-- ADHD Community Survey — Database Schema
-- Run against your Supabase project

CREATE TABLE IF NOT EXISTS adhd_survey_responses (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),

    -- Key demographics (extracted for querying)
    has_adhd VARCHAR(50) NOT NULL,
    diagnosis_timing VARCHAR(50),
    medicated VARCHAR(50),
    gender VARCHAR(50),
    age_range VARCHAR(20),

    -- All responses as JSONB (includes everything)
    responses JSONB NOT NULL,

    -- Open text fields (extracted for easy reading)
    make_easier TEXT,
    anything_else TEXT,

    -- Contact
    email VARCHAR(255),

    -- Metadata
    completion_time_seconds INT,
    referrer TEXT,
    utm_source VARCHAR(100),
    utm_medium VARCHAR(100),
    utm_campaign VARCHAR(100),
    user_agent TEXT,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Row Level Security
ALTER TABLE adhd_survey_responses ENABLE ROW LEVEL SECURITY;

-- Anyone can submit a response (anonymous insert)
CREATE POLICY "anyone_can_submit"
    ON adhd_survey_responses
    FOR INSERT
    TO public
    WITH CHECK (true);

-- Anyone can view responses (for aggregate dashboard)
CREATE POLICY "anyone_can_view"
    ON adhd_survey_responses
    FOR SELECT
    TO public
    USING (true);
