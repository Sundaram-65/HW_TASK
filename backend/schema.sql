-- schema.sql
-- Run this file in MySQL to set up the database

-- Create and select the database
CREATE DATABASE IF NOT EXISTS HW_db;
USE HW_db;

-- ─── Table 1: auth_user ────────────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS auth_user (
  id          INT AUTO_INCREMENT PRIMARY KEY,
  email       VARCHAR(255) NOT NULL UNIQUE,
  first_name  VARCHAR(100) NOT NULL,
  last_name   VARCHAR(100) NOT NULL,
  password    VARCHAR(255) NOT NULL,       -- bcrypt hashed
  created_at  TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- ─── Table 2: teachers ────────────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS teachers (
  id              INT AUTO_INCREMENT PRIMARY KEY,
  user_id         INT NOT NULL UNIQUE,     -- UNIQUE enforces one-to-one
  university_name VARCHAR(255) NOT NULL,
  gender          ENUM('Male', 'Female', 'Other') NOT NULL,
  year_joined     YEAR NOT NULL,
  created_at      TIMESTAMP DEFAULT CURRENT_TIMESTAMP,

  -- Foreign key: links to auth_user
  CONSTRAINT fk_teacher_user
    FOREIGN KEY (user_id) REFERENCES auth_user(id)
    ON DELETE CASCADE
);
