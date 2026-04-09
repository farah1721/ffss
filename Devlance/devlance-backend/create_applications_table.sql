-- Create applications table for developer proposals
CREATE TABLE IF NOT EXISTS applications (
    id BIGSERIAL PRIMARY KEY,
    project_id BIGINT NOT NULL,
    developer_id BIGINT NOT NULL,
    cover_letter TEXT NOT NULL,
    bid_amount DECIMAL(10, 2) NOT NULL,
    delivery_time INTEGER NOT NULL,
    status VARCHAR(20) NOT NULL DEFAULT 'PENDING',
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT fk_project FOREIGN KEY (project_id) REFERENCES projects(id) ON DELETE CASCADE,
    CONSTRAINT fk_developer FOREIGN KEY (developer_id) REFERENCES users(id) ON DELETE CASCADE,
    CONSTRAINT unique_application UNIQUE (project_id, developer_id)
);

-- Create index for faster queries
CREATE INDEX idx_applications_project_id ON applications(project_id);
CREATE INDEX idx_applications_developer_id ON applications(developer_id);
CREATE INDEX idx_applications_status ON applications(status);

-- Add comment
COMMENT ON TABLE applications IS 'Stores developer applications/proposals for projects';
