-- Create messages table
CREATE TABLE IF NOT EXISTS messages (
    id BIGSERIAL PRIMARY KEY,
    sender_id BIGINT NOT NULL,
    receiver_id BIGINT NOT NULL,
    project_id BIGINT NOT NULL,
    content TEXT NOT NULL,
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (sender_id) REFERENCES users(id) ON DELETE CASCADE,
    FOREIGN KEY (receiver_id) REFERENCES users(id) ON DELETE CASCADE,
    FOREIGN KEY (project_id) REFERENCES projects(id) ON DELETE CASCADE
);

-- Create indexes for better query performance
CREATE INDEX IF NOT EXISTS idx_messages_project_id ON messages(project_id);
CREATE INDEX IF NOT EXISTS idx_messages_sender_id ON messages(sender_id);
CREATE INDEX IF NOT EXISTS idx_messages_receiver_id ON messages(receiver_id);
CREATE INDEX IF NOT EXISTS idx_messages_created_at ON messages(created_at);

-- Insert sample messages for testing
INSERT INTO messages (sender_id, receiver_id, project_id, content, created_at) VALUES
(1, 2, 1, 'Hi! I would like to discuss the project requirements.', NOW() - INTERVAL '2 days'),
(2, 1, 1, 'Sure! What specific aspects would you like to clarify?', NOW() - INTERVAL '2 days' + INTERVAL '10 minutes'),
(1, 2, 1, 'I need the design to be mobile-responsive. Can you handle that?', NOW() - INTERVAL '2 days' + INTERVAL '30 minutes'),
(2, 1, 1, 'Absolutely! Mobile-first design is my specialty.', NOW() - INTERVAL '2 days' + INTERVAL '45 minutes'),
(1, 2, 1, 'Great! When can you start?', NOW() - INTERVAL '1 day'),
(2, 1, 1, 'I can start immediately. Expected completion in 2 weeks.', NOW() - INTERVAL '1 day' + INTERVAL '1 hour');

COMMENT ON TABLE messages IS 'Stores messages between developers and clients for specific projects';
COMMENT ON COLUMN messages.sender_id IS 'User ID of the message sender';
COMMENT ON COLUMN messages.receiver_id IS 'User ID of the message receiver';
COMMENT ON COLUMN messages.project_id IS 'Project ID this conversation is about';
COMMENT ON COLUMN messages.content IS 'Message content/text';
COMMENT ON COLUMN messages.created_at IS 'Timestamp when message was sent';
