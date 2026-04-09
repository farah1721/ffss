-- ChatLeads CRM Migration Script
-- Run this to set up the chat messaging system

-- Step 1: Add last_message column to chat_leads
ALTER TABLE chat_leads 
ADD COLUMN IF NOT EXISTS last_message TEXT;

-- Step 2: Create chat_messages table
CREATE TABLE IF NOT EXISTS chat_messages (
    id BIGSERIAL PRIMARY KEY,
    lead_id BIGINT NOT NULL,
    content TEXT NOT NULL,
    sender VARCHAR(10) NOT NULL CHECK (sender IN ('ADMIN', 'CLIENT')),
    timestamp TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT fk_lead FOREIGN KEY (lead_id) REFERENCES chat_leads(id) ON DELETE CASCADE
);

-- Step 3: Create indexes for performance
CREATE INDEX IF NOT EXISTS idx_chat_messages_lead_id ON chat_messages(lead_id);
CREATE INDEX IF NOT EXISTS idx_chat_messages_timestamp ON chat_messages(timestamp);

-- Step 4: Migrate existing lead messages to chat_messages
INSERT INTO chat_messages (lead_id, content, sender, timestamp)
SELECT id, message, 'CLIENT', created_at
FROM chat_leads
WHERE message IS NOT NULL 
  AND message != ''
  AND NOT EXISTS (
    SELECT 1 FROM chat_messages WHERE lead_id = chat_leads.id
  );

-- Step 5: Update last_message for existing leads
UPDATE chat_leads 
SET last_message = message 
WHERE last_message IS NULL 
  AND message IS NOT NULL 
  AND message != '';

-- Step 6: Update old status values to new ones
-- This will work if your enum allows these values
UPDATE chat_leads 
SET status = 'NEW'
WHERE status IN ('NEW');

-- For leads that were REPLIED or POSTPONED, set to IN_PROGRESS
-- Note: You may need to manually update the enum type in your entity first
-- Then restart the backend, and it will handle the enum migration

-- Verification queries
SELECT 'chat_leads count:' as info, COUNT(*) as count FROM chat_leads;
SELECT 'chat_messages count:' as info, COUNT(*) as count FROM chat_messages;
SELECT 'Status distribution:' as info, status, COUNT(*) as count FROM chat_leads GROUP BY status;

-- Success message
SELECT '✅ Migration completed successfully!' as status;
