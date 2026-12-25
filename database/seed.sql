-- Optional sample data for local development. Run after schema.sql.
-- Safe to re-run (uses INSERT IGNORE) even if users.id = 1 already exists.
-- Never load this in production: the sample passwords are public.

USE room_rental;

START TRANSACTION;

-- 1. Users (Password for all sample accounts: password123, bcrypt cost 10)
INSERT IGNORE INTO users (id, email, password_hash, full_name, role, is_active) VALUES
  (1, 'owner@example.com', '$2b$10$fkrVwGfh/g1uwjgGgip1jekxVOGGrvAhlwDfwBfjU7aC/Wp7c5h9e', 'Sample Owner', 'OWNER', TRUE),
  (2, 'manager@roomrental.com', '$2b$10$fkrVwGfh/g1uwjgGgip1jekxVOGGrvAhlwDfwBfjU7aC/Wp7c5h9e', 'Sokha Mean', 'MANAGER', TRUE),
  (3, 'staff@roomrental.com', '$2b$10$fkrVwGfh/g1uwjgGgip1jekxVOGGrvAhlwDfwBfjU7aC/Wp7c5h9e', 'Dara Pov', 'STAFF', TRUE);

-- 2. Properties
INSERT IGNORE INTO properties (id, owner_id, name, address) VALUES
  (1, 1, 'BKK1 Residence', 'Street 282, Boeung Keng Kang 1, Phnom Penh'),
  (2, 1, 'Toul Kork Suites', 'Street 315, Boeung Kak 2, Toul Kork, Phnom Penh'),
  (3, 1, 'Riverside Studios', 'Sisowath Quay, Daun Penh, Phnom Penh');

-- 3. Rooms (5 OCCUPIED, 3 AVAILABLE, 1 MAINTENANCE)
INSERT IGNORE INTO rooms (id, property_id, room_number, monthly_rent, status) VALUES
  (1, 1, '101', 450.00, 'OCCUPIED'),
  (2, 1, '102', 520.00, 'OCCUPIED'),
  (3, 1, '201', 620.00, 'AVAILABLE'),
  (4, 2, 'A01', 350.00, 'OCCUPIED'),
  (5, 2, 'A02', 380.00, 'OCCUPIED'),
  (6, 2, 'B01', 320.00, 'MAINTENANCE'),
  (7, 3, '301', 480.00, 'OCCUPIED'),
  (8, 3, '302', 280.00, 'AVAILABLE'),
  (9, 3, '303', 410.00, 'AVAILABLE');

-- 4. Tenants
INSERT IGNORE INTO tenants (id, full_name, phone, email, id_number) VALUES
  (1, 'Sophea Chan', '+855 12 345 601', 'sophea.chan@example.com', 'KH-010293841'),
  (2, 'Vannak Kim', '+855 12 345 602', 'vannak.kim@example.com', 'KH-010293842'),
  (3, 'Bopha Meas', '+855 16 789 103', 'bopha.meas@example.com', 'KH-010293843'),
  (4, 'Rithy Seng', '+855 17 456 204', 'rithy.seng@example.com', 'KH-010293844'),
  (5, 'Channary Ly', '+855 77 890 305', 'channary.ly@example.com', 'KH-010293845'),
  (6, 'Piseth Nhem', '+855 89 123 406', 'piseth.nhem@example.com', 'KH-010293846'),
  (7, 'Kalyan Ouk', '+855 92 654 507', 'kalyan.ouk@example.com', 'KH-010293847');

-- 5. Leases (5 ACTIVE matching the 5 OCCUPIED rooms, 1 ENDED, 1 DRAFT)
INSERT IGNORE INTO leases (id, room_id, tenant_id, start_date, end_date, monthly_rent, deposit_amount, status) VALUES
  (1, 1, 1, '2026-06-01', '2027-05-31', 450.00, 900.00, 'ACTIVE'),
  (2, 2, 2, '2026-07-01', '2027-06-30', 520.00, 1040.00, 'ACTIVE'),
  (3, 4, 3, '2026-08-01', '2027-07-31', 350.00, 700.00, 'ACTIVE'),
  (4, 5, 4, '2026-09-01', '2027-08-31', 380.00, 760.00, 'ACTIVE'),
  (5, 7, 5, '2026-10-01', '2027-09-30', 480.00, 960.00, 'ACTIVE'),
  (6, 8, 6, '2025-11-01', '2026-10-31', 280.00, 560.00, 'ENDED'),
  (7, 3, 7, '2027-01-01', '2027-12-31', 620.00, 1240.00, 'DRAFT');

-- 6. Meters (Electricity & Water for each occupied room)
INSERT IGNORE INTO meters (id, room_id, type, serial_number, unit_price) VALUES
  (1, 1, 'ELECTRICITY', 'EL-BKK1-101', 0.2500),
  (2, 1, 'WATER',       'WA-BKK1-101', 0.6000),
  (3, 2, 'ELECTRICITY', 'EL-BKK1-102', 0.2500),
  (4, 2, 'WATER',       'WA-BKK1-102', 0.6000),
  (5, 4, 'ELECTRICITY', 'EL-TK-A01',   0.2500),
  (6, 4, 'WATER',       'WA-TK-A01',   0.6000),
  (7, 5, 'ELECTRICITY', 'EL-TK-A02',   0.2500),
  (8, 5, 'WATER',       'WA-TK-A02',   0.6000),
  (9, 7, 'ELECTRICITY', 'EL-RS-301',   0.2500),
  (10, 7, 'WATER',      'WA-RS-301',   0.6000);

-- 7. Meter Readings (2026-11 and 2026-12, monotonically increasing)
INSERT IGNORE INTO meter_readings (id, meter_id, reading_date, value) VALUES
  (1,  1, '2026-11-01', 1200.000),
  (2,  1, '2026-12-01', 1360.000),
  (3,  2, '2026-11-01', 85.000),
  (4,  2, '2026-12-01', 95.000),
  (5,  3, '2026-11-01', 2100.000),
  (6,  3, '2026-12-01', 2300.000),
  (7,  4, '2026-11-01', 110.000),
  (8,  4, '2026-12-01', 125.000),
  (9,  5, '2026-11-01', 950.000),
  (10, 5, '2026-12-01', 1070.000),
  (11, 6, '2026-11-01', 60.000),
  (12, 6, '2026-12-01', 70.000),
  (13, 7, '2026-11-01', 740.000),
  (14, 7, '2026-12-01', 880.000),
  (15, 8, '2026-11-01', 42.000),
  (16, 8, '2026-12-01', 52.000),
  (17, 9, '2026-11-01', 510.000),
  (18, 9, '2026-12-01', 690.000),
  (19, 10, '2026-11-01', 30.000),
  (20, 10, '2026-12-01', 40.000);

-- 8. Invoices (Nov 2026 & Dec 2026, mixed statuses)
INSERT IGNORE INTO invoices (id, lease_id, invoice_number, period_start, period_end, due_date, total_amount, status) VALUES
  (1, 1, 'INV-202611-0001', '2026-11-01', '2026-11-30', '2026-11-10', 489.80, 'PAID'),
  (2, 2, 'INV-202611-0002', '2026-11-01', '2026-11-30', '2026-11-10', 572.20, 'PAID'),
  (3, 3, 'INV-202611-0003', '2026-11-01', '2026-11-30', '2026-11-10', 382.90, 'OVERDUE'),
  (4, 1, 'INV-202612-0001', '2026-12-01', '2026-12-31', '2026-12-10', 496.00, 'PAID'),
  (5, 2, 'INV-202612-0002', '2026-12-01', '2026-12-31', '2026-12-10', 579.00, 'PAID'),
  (6, 3, 'INV-202612-0003', '2026-12-01', '2026-12-31', '2026-12-15', 386.00, 'PARTIALLY_PAID'),
  (7, 4, 'INV-202612-0004', '2026-12-01', '2026-12-31', '2026-12-28', 421.00, 'ISSUED'),
  (8, 5, 'INV-202612-0005', '2026-12-01', '2026-12-31', '2026-12-30', 531.00, 'DRAFT');

-- 9. Invoice Items (SUM(amount) matches each invoice's total_amount)
INSERT IGNORE INTO invoice_items (id, invoice_id, description, quantity, unit_price, amount) VALUES
  (1,  1, 'Monthly Rent (Nov 2026)', 1.000,   450.0000, 450.00),
  (2,  1, 'Electricity (140 kWh)',   140.000, 0.2500,   35.00),
  (3,  1, 'Water (8 m3)',            8.000,   0.6000,   4.80),
  (4,  2, 'Monthly Rent (Nov 2026)', 1.000,   520.0000, 520.00),
  (5,  2, 'Electricity (180 kWh)',   180.000, 0.2500,   45.00),
  (6,  2, 'Water (12 m3)',           12.000,  0.6000,   7.20),
  (7,  3, 'Monthly Rent (Nov 2026)', 1.000,   350.0000, 350.00),
  (8,  3, 'Electricity (110 kWh)',   110.000, 0.2500,   27.50),
  (9,  3, 'Water (9 m3)',            9.000,   0.6000,   5.40),
  (10, 4, 'Monthly Rent (Dec 2026)', 1.000,   450.0000, 450.00),
  (11, 4, 'Electricity (160 kWh)',   160.000, 0.2500,   40.00),
  (12, 4, 'Water (10 m3)',           10.000,  0.6000,   6.00),
  (13, 5, 'Monthly Rent (Dec 2026)', 1.000,   520.0000, 520.00),
  (14, 5, 'Electricity (200 kWh)',   200.000, 0.2500,   50.00),
  (15, 5, 'Water (15 m3)',           15.000,  0.6000,   9.00),
  (16, 6, 'Monthly Rent (Dec 2026)', 1.000,   350.0000, 350.00),
  (17, 6, 'Electricity (120 kWh)',   120.000, 0.2500,   30.00),
  (18, 6, 'Water (10 m3)',           10.000,  0.6000,   6.00),
  (19, 7, 'Monthly Rent (Dec 2026)', 1.000,   380.0000, 380.00),
  (20, 7, 'Electricity (140 kWh)',   140.000, 0.2500,   35.00),
  (21, 7, 'Water (10 m3)',           10.000,  0.6000,   6.00),
  (22, 8, 'Monthly Rent (Dec 2026)', 1.000,   480.0000, 480.00),
  (23, 8, 'Electricity (180 kWh)',   180.000, 0.2500,   45.00),
  (24, 8, 'Water (10 m3)',           10.000,  0.6000,   6.00);

-- 10. Payments (covering all PAID & PARTIALLY_PAID invoices; 3 in Dec 2026)
INSERT IGNORE INTO payments (id, invoice_id, amount, method, reference, paid_at) VALUES
  (1, 1, 489.80, 'BANK_TRANSFER', 'ABA-20261105-001',  '2026-11-05 09:30:00'),
  (2, 2, 572.20, 'E_WALLET',      'KHQR-20261106-002', '2026-11-06 14:15:00'),
  (3, 4, 496.00, 'BANK_TRANSFER', 'ABA-20261204-003',  '2026-12-04 10:05:00'),
  (4, 5, 579.00, 'CARD',          'VISA-20261206-004', '2026-12-06 16:40:00'),
  (5, 6, 200.00, 'CASH',          'RCPT-20261212-005', '2026-12-12 11:20:00');

-- 11. Expenses (all in Dec 2026 across all 3 properties)
INSERT IGNORE INTO expenses (id, property_id, category, description, amount, expense_date) VALUES
  (1, 1, 'Maintenance', 'Air conditioner servicing for rooms 101 and 102', 85.00,  '2026-12-03'),
  (2, 1, 'Utilities',   'Common hallway and lobby electricity bill',       42.50,  '2026-12-05'),
  (3, 2, 'Cleaning',    'Weekly common area and stairwell cleaning',       60.00,  '2026-12-08'),
  (4, 2, 'Internet',    'Building fiber internet monthly subscription',    55.00,  '2026-12-10'),
  (5, 3, 'Security',    'Night guard and CCTV monitoring service',         120.00, '2026-12-12'),
  (6, 2, 'Repairs',     'Plumbing pipe replacement in room B01',           95.00,  '2026-12-15');

COMMIT;
