-- Add lastMessage column to chat_leads table if it doesn't exist
ALTER TABLE chat_leads ADD COLUMN IF NOT EXISTS last_message TEXT;

-- Update status enum values in chat_leads table
-- First, add new enum values
DO $$ 
BEGIN
    IF NOT EXISTS (SELECT 1 FROM pg_type WHERE typname = 'follow_up_status_new') THEN
        CREATE TYPE follow_up_status_new AS ENUM ('NEW', 'IN_PROGRESS', 'CLOSED');
    END IF;
END $$;

-- Migrate existing data
UPDATE chat_leads SET status = 
    CASE 
        WHEN status::text = 'REPLIED' THEN 'IN_PROGRESS'
        WHEN status::text = 'POSTPONED' THEN 'IN_PROGRESS'
        WHEN status::text = 'CONVERTED' THEN 'CLOSED'
        WHEN status::text = 'CANCELLED' THEN 'CLOSED'
        ELSE 'NEW'
    END::text::follow_up_status;

-- Create chat_messages table
CREATE TABLE IF NOT EXISTS chat_messages (
    id BIGSERIAL PRIMARY KEY,
    lead_id BIGINT NOT NULL,
    content TEXT NOT NULL,
    sender VARCHAR(10) NOT NULL CHECK (sender IN ('ADMIN', 'CLIENT')),
    timestamp TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT fk_lead FOREIGN KEY (lead_id) REFERENCES chat_leads(id) ON DELETE CASCADE
);

-- Create index for faster queries
CREATE INDEX IF NOT EXISTS idx_chat_messages_lead_id ON chat_messages(lead_id);
CREATE INDEX IF NOT EXISTS idx_chat_messages_timestamp ON chat_messages(timestamp);

-- Insert initial message for existing leads (optional)
INSERT INTO chat_messages (lead_id, content, sender, timestamp)
SELECT id, message, 'CLIENT', created_at
FROM chat_leads
WHERE message IS NOT NULL AND message != ''
ON CONFLICT DO NOTHING;

-- Update last_message for existing leads
UPDATE chat_leads 
SET last_message = message 
WHERE last_message IS NULL AND message IS NOT NULL;
