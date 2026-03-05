-- =====================================================
-- IntelProfile IDPIN - Candidate Tables
-- MySQL 8+ | UUID CHAR(36) | InnoDB
-- =====================================================

-- Candidates (linked to users for login; candidate_number format: IDP-000001-2026)
CREATE TABLE IF NOT EXISTS candidates (
  id CHAR(36) NOT NULL PRIMARY KEY,
  user_id CHAR(36) NOT NULL,
  candidate_number VARCHAR(30) NOT NULL UNIQUE,
  first_name VARCHAR(100) NOT NULL,
  last_name VARCHAR(100) NOT NULL,
  phone VARCHAR(50) DEFAULT NULL,
  date_of_birth DATE DEFAULT NULL,
  address TEXT DEFAULT NULL,
  reference_name VARCHAR(255) DEFAULT NULL,
  reference_contact VARCHAR(100) DEFAULT NULL,
  registration_status ENUM('PENDING','APPROVED','REJECTED','HOLD') DEFAULT 'PENDING',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  INDEX idx_candidates_candidate_number (candidate_number),
  INDEX idx_candidates_user_id (user_id),
  INDEX idx_candidates_registration_status (registration_status),
  CONSTRAINT fk_candidates_user FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- QR Codes (file path storage)
CREATE TABLE IF NOT EXISTS qr_codes (
  id CHAR(36) NOT NULL PRIMARY KEY,
  candidate_id CHAR(36) NOT NULL,
  file_path VARCHAR(500) NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  INDEX idx_qr_codes_candidate_id (candidate_id),
  CONSTRAINT fk_qr_codes_candidate FOREIGN KEY (candidate_id) REFERENCES candidates(id) ON DELETE CASCADE ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Candidate Education (multiple rows)
CREATE TABLE IF NOT EXISTS candidate_education (
  id CHAR(36) NOT NULL PRIMARY KEY,
  candidate_id CHAR(36) NOT NULL,
  institution VARCHAR(255) NOT NULL,
  degree VARCHAR(100) DEFAULT NULL,
  field_of_study VARCHAR(150) DEFAULT NULL,
  start_date DATE DEFAULT NULL,
  end_date DATE DEFAULT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  INDEX idx_candidate_education_candidate_id (candidate_id),
  CONSTRAINT fk_candidate_education_candidate FOREIGN KEY (candidate_id) REFERENCES candidates(id) ON DELETE CASCADE ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Candidate Experience (multiple rows)
CREATE TABLE IF NOT EXISTS candidate_experience (
  id CHAR(36) NOT NULL PRIMARY KEY,
  candidate_id CHAR(36) NOT NULL,
  company_name VARCHAR(255) NOT NULL,
  job_title VARCHAR(150) DEFAULT NULL,
  start_date DATE DEFAULT NULL,
  end_date DATE DEFAULT NULL,
  description TEXT DEFAULT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  INDEX idx_candidate_experience_candidate_id (candidate_id),
  CONSTRAINT fk_candidate_experience_candidate FOREIGN KEY (candidate_id) REFERENCES candidates(id) ON DELETE CASCADE ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Candidate Verifications (verification_type, status, date, rating 1-10, remarks)
CREATE TABLE IF NOT EXISTS candidate_verifications (
  id CHAR(36) NOT NULL PRIMARY KEY,
  candidate_id CHAR(36) NOT NULL,
  verification_type VARCHAR(100) NOT NULL,
  status ENUM('PENDING','VERIFIED','FAILED') DEFAULT 'PENDING',
  verification_date DATE DEFAULT NULL,
  rating TINYINT UNSIGNED DEFAULT NULL COMMENT '1-10',
  remarks TEXT DEFAULT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  INDEX idx_candidate_verifications_candidate_id (candidate_id),
  INDEX idx_candidate_verifications_status (status),
  CONSTRAINT chk_rating_range CHECK (rating IS NULL OR (rating >= 1 AND rating <= 10)),
  CONSTRAINT fk_candidate_verifications_candidate FOREIGN KEY (candidate_id) REFERENCES candidates(id) ON DELETE CASCADE ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Access Requests (Company requests profile access; candidate approval required)
CREATE TABLE IF NOT EXISTS access_requests (
  id CHAR(36) NOT NULL PRIMARY KEY,
  company_id CHAR(36) NOT NULL,
  candidate_id CHAR(36) NOT NULL,
  requested_by_user_id CHAR(36) NOT NULL,
  status ENUM('PENDING','APPROVED','REJECTED') DEFAULT 'PENDING',
  approved_by_candidate_id CHAR(36) DEFAULT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  INDEX idx_access_requests_company_id (company_id),
  INDEX idx_access_requests_candidate_id (candidate_id),
  INDEX idx_access_requests_status (status),
  CONSTRAINT fk_access_requests_company FOREIGN KEY (company_id) REFERENCES companies(id) ON DELETE CASCADE ON UPDATE CASCADE,
  CONSTRAINT fk_access_requests_candidate FOREIGN KEY (candidate_id) REFERENCES candidates(id) ON DELETE CASCADE ON UPDATE CASCADE,
  CONSTRAINT fk_access_requests_requested_by FOREIGN KEY (requested_by_user_id) REFERENCES users(id) ON DELETE CASCADE ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
