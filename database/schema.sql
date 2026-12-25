-- Room Rental Management System: V1 schema (MySQL 8.0.16+)
-- Frozen baseline: the InitialSchema migration runs this file. Do not edit it once applied;
-- add a migration instead (see README).
-- ENUM values must match packages/shared/src/index.ts.

CREATE DATABASE IF NOT EXISTS room_rental
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_0900_ai_ci;

USE room_rental;

CREATE TABLE users (
  id            INT UNSIGNED NOT NULL AUTO_INCREMENT,
  email         VARCHAR(255) NOT NULL,
  password_hash VARCHAR(255) NOT NULL,
  full_name     VARCHAR(150) NOT NULL,
  role          ENUM('OWNER', 'MANAGER', 'STAFF') NOT NULL DEFAULT 'STAFF',
  is_active     BOOLEAN NOT NULL DEFAULT TRUE,
  created_at    DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at    DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (id),
  UNIQUE KEY uq_users_email (email)
) ENGINE = InnoDB;

CREATE TABLE properties (
  id         INT UNSIGNED NOT NULL AUTO_INCREMENT,
  owner_id   INT UNSIGNED NOT NULL,
  name       VARCHAR(150) NOT NULL,
  address    VARCHAR(500) NOT NULL,
  created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (id),
  KEY idx_properties_owner (owner_id),
  CONSTRAINT fk_properties_owner FOREIGN KEY (owner_id) REFERENCES users (id)
) ENGINE = InnoDB;

CREATE TABLE rooms (
  id           INT UNSIGNED NOT NULL AUTO_INCREMENT,
  property_id  INT UNSIGNED NOT NULL,
  room_number  VARCHAR(30) NOT NULL,
  monthly_rent DECIMAL(12, 2) NOT NULL,
  status       ENUM('AVAILABLE', 'OCCUPIED', 'MAINTENANCE') NOT NULL DEFAULT 'AVAILABLE',
  created_at   DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at   DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (id),
  UNIQUE KEY uq_rooms_property_number (property_id, room_number),
  KEY idx_rooms_status (status),
  CONSTRAINT fk_rooms_property FOREIGN KEY (property_id) REFERENCES properties (id),
  CONSTRAINT chk_rooms_rent CHECK (monthly_rent >= 0)
) ENGINE = InnoDB;

CREATE TABLE tenants (
  id         INT UNSIGNED NOT NULL AUTO_INCREMENT,
  full_name  VARCHAR(150) NOT NULL,
  phone      VARCHAR(30) NOT NULL,
  email      VARCHAR(255) NULL,
  id_number  VARCHAR(50) NULL,
  created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (id),
  KEY idx_tenants_phone (phone)
) ENGINE = InnoDB;

CREATE TABLE leases (
  id             INT UNSIGNED NOT NULL AUTO_INCREMENT,
  room_id        INT UNSIGNED NOT NULL,
  tenant_id      INT UNSIGNED NOT NULL,
  start_date     DATE NOT NULL,
  end_date       DATE NULL,
  monthly_rent   DECIMAL(12, 2) NOT NULL,
  deposit_amount DECIMAL(12, 2) NOT NULL DEFAULT 0,
  status         ENUM('DRAFT', 'ACTIVE', 'ENDED', 'TERMINATED') NOT NULL DEFAULT 'DRAFT',
  created_at     DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at     DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (id),
  KEY idx_leases_room_status (room_id, status),
  KEY idx_leases_tenant (tenant_id),
  CONSTRAINT fk_leases_room FOREIGN KEY (room_id) REFERENCES rooms (id),
  CONSTRAINT fk_leases_tenant FOREIGN KEY (tenant_id) REFERENCES tenants (id),
  CONSTRAINT chk_leases_dates CHECK (end_date IS NULL OR end_date >= start_date),
  CONSTRAINT chk_leases_amounts CHECK (monthly_rent >= 0 AND deposit_amount >= 0)
) ENGINE = InnoDB;

CREATE TABLE meters (
  id            INT UNSIGNED NOT NULL AUTO_INCREMENT,
  room_id       INT UNSIGNED NOT NULL,
  type          ENUM('ELECTRICITY', 'WATER') NOT NULL,
  serial_number VARCHAR(100) NULL,
  unit_price    DECIMAL(12, 4) NOT NULL,
  created_at    DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at    DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (id),
  KEY idx_meters_room (room_id),
  CONSTRAINT fk_meters_room FOREIGN KEY (room_id) REFERENCES rooms (id),
  CONSTRAINT chk_meters_price CHECK (unit_price >= 0)
) ENGINE = InnoDB;

CREATE TABLE meter_readings (
  id           INT UNSIGNED NOT NULL AUTO_INCREMENT,
  meter_id     INT UNSIGNED NOT NULL,
  reading_date DATE NOT NULL,
  value        DECIMAL(12, 3) NOT NULL,
  created_at   DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (id),
  UNIQUE KEY uq_meter_readings_date (meter_id, reading_date),
  CONSTRAINT fk_meter_readings_meter FOREIGN KEY (meter_id) REFERENCES meters (id),
  CONSTRAINT chk_meter_readings_value CHECK (value >= 0)
) ENGINE = InnoDB;

CREATE TABLE invoices (
  id             INT UNSIGNED NOT NULL AUTO_INCREMENT,
  lease_id       INT UNSIGNED NOT NULL,
  invoice_number VARCHAR(30) NOT NULL,
  period_start   DATE NOT NULL,
  period_end     DATE NOT NULL,
  due_date       DATE NOT NULL,
  total_amount   DECIMAL(12, 2) NOT NULL DEFAULT 0,
  status         ENUM('DRAFT', 'ISSUED', 'PARTIALLY_PAID', 'PAID', 'OVERDUE', 'VOID') NOT NULL DEFAULT 'DRAFT',
  created_at     DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at     DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (id),
  UNIQUE KEY uq_invoices_number (invoice_number),
  KEY idx_invoices_lease (lease_id),
  KEY idx_invoices_status_due (status, due_date),
  CONSTRAINT fk_invoices_lease FOREIGN KEY (lease_id) REFERENCES leases (id),
  CONSTRAINT chk_invoices_period CHECK (period_end >= period_start)
) ENGINE = InnoDB;

CREATE TABLE invoice_items (
  id          INT UNSIGNED NOT NULL AUTO_INCREMENT,
  invoice_id  INT UNSIGNED NOT NULL,
  description VARCHAR(255) NOT NULL,
  quantity    DECIMAL(12, 3) NOT NULL DEFAULT 1,
  unit_price  DECIMAL(12, 4) NOT NULL,
  amount      DECIMAL(12, 2) NOT NULL,
  PRIMARY KEY (id),
  KEY idx_invoice_items_invoice (invoice_id),
  CONSTRAINT fk_invoice_items_invoice FOREIGN KEY (invoice_id) REFERENCES invoices (id) ON DELETE CASCADE
) ENGINE = InnoDB;

CREATE TABLE payments (
  id         INT UNSIGNED NOT NULL AUTO_INCREMENT,
  invoice_id INT UNSIGNED NOT NULL,
  amount     DECIMAL(12, 2) NOT NULL,
  method     ENUM('CASH', 'BANK_TRANSFER', 'CARD', 'E_WALLET') NOT NULL,
  reference  VARCHAR(100) NULL,
  paid_at    DATETIME NOT NULL,
  created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (id),
  KEY idx_payments_invoice (invoice_id),
  KEY idx_payments_paid_at (paid_at),
  CONSTRAINT fk_payments_invoice FOREIGN KEY (invoice_id) REFERENCES invoices (id),
  CONSTRAINT chk_payments_amount CHECK (amount > 0)
) ENGINE = InnoDB;

CREATE TABLE expenses (
  id           INT UNSIGNED NOT NULL AUTO_INCREMENT,
  property_id  INT UNSIGNED NOT NULL,
  category     VARCHAR(100) NOT NULL,
  description  VARCHAR(500) NULL,
  amount       DECIMAL(12, 2) NOT NULL,
  expense_date DATE NOT NULL,
  created_at   DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at   DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (id),
  KEY idx_expenses_property_date (property_id, expense_date),
  CONSTRAINT fk_expenses_property FOREIGN KEY (property_id) REFERENCES properties (id),
  CONSTRAINT chk_expenses_amount CHECK (amount > 0)
) ENGINE = InnoDB;
