-- =====================================================
-- IntelProfile IDPIN - Interview Tables
-- MySQL 8+ | UUID CHAR(36) | InnoDB
-- =====================================================

-- Interview Questions (company adds multiple questions)
CREATE TABLE IF NOT EXISTS interview_questions (
  id CHAR(36) NOT NULL PRIMARY KEY,
  company_id CHAR(36) NOT NULL,
  access_request_id CHAR(36) DEFAULT NULL,
  question_text TEXT NOT NULL,
  sort_order INT UNSIGNED DEFAULT 0,
  is_active TINYINT(1) DEFAULT 1,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  INDEX idx_interview_questions_company_id (company_id),
  INDEX idx_interview_questions_access_request_id (access_request_id),
  CONSTRAINT fk_interview_questions_company FOREIGN KEY (company_id) REFERENCES companies(id) ON DELETE CASCADE ON UPDATE CASCADE,
  CONSTRAINT fk_interview_questions_access_request FOREIGN KEY (access_request_id) REFERENCES access_requests(id) ON DELETE SET NULL ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Interview Responses (candidate uploads video per question; store video path)
CREATE TABLE IF NOT EXISTS interview_responses (
  id CHAR(36) NOT NULL PRIMARY KEY,
  interview_question_id CHAR(36) NOT NULL,
  candidate_id CHAR(36) NOT NULL,
  video_path VARCHAR(500) DEFAULT NULL,
  interview_status ENUM('REQUESTED','COMPLETED') DEFAULT 'REQUESTED',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  INDEX idx_interview_responses_candidate_id (candidate_id),
  INDEX idx_interview_responses_question_id (interview_question_id),
  CONSTRAINT fk_interview_responses_question FOREIGN KEY (interview_question_id) REFERENCES interview_questions(id) ON DELETE CASCADE ON UPDATE CASCADE,
  CONSTRAINT fk_interview_responses_candidate FOREIGN KEY (candidate_id) REFERENCES candidates(id) ON DELETE CASCADE ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Videos (store file path; can link to interview_responses or other entities)
CREATE TABLE IF NOT EXISTS videos (
  id CHAR(36) NOT NULL PRIMARY KEY,
  interview_response_id CHAR(36) DEFAULT NULL,
  file_path VARCHAR(500) NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  INDEX idx_videos_interview_response_id (interview_response_id),
  CONSTRAINT fk_videos_interview_response FOREIGN KEY (interview_response_id) REFERENCES interview_responses(id) ON DELETE SET NULL ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
