-- Optional sample data for local development. Run once, after schema.sql.
-- Never load this in production: the owner's password is public.

USE room_rental;

START TRANSACTION;

-- Password: password123 (bcrypt, cost 10)
INSERT INTO users (id, email, password_hash, full_name, role) VALUES
  (1, 'owner@example.com', '$2b$10$fkrVwGfh/g1uwjgGgip1jekxVOGGrvAhlwDfwBfjU7aC/Wp7c5h9e', 'Sample Owner', 'OWNER');

INSERT INTO properties (id, owner_id, name, address) VALUES
  (1, 1, 'Sunrise House', '12 Example Street');

INSERT INTO rooms (id, property_id, room_number, monthly_rent, status) VALUES
  (1, 1, '101', 250.00, 'OCCUPIED'),
  (2, 1, '102', 250.00, 'AVAILABLE'),
  (3, 1, '201', 300.00, 'MAINTENANCE');

INSERT INTO tenants (id, full_name, phone, email) VALUES
  (1, 'Sample Tenant', '555-0100', 'tenant@example.com');

INSERT INTO leases (id, room_id, tenant_id, start_date, end_date, monthly_rent, deposit_amount, status) VALUES
  (1, 1, 1, '2026-11-01', '2027-10-31', 250.00, 250.00, 'ACTIVE');

INSERT INTO meters (id, room_id, type, serial_number, unit_price) VALUES
  (1, 1, 'ELECTRICITY', 'E-101', 0.2500),
  (2, 1, 'WATER', 'W-101', 0.5000);

INSERT INTO meter_readings (meter_id, reading_date, value) VALUES
  (1, '2026-11-01', 100.000),
  (1, '2026-11-30', 160.000),
  (2, '2026-11-01', 10.000),
  (2, '2026-11-30', 14.000);

INSERT INTO invoices (id, lease_id, invoice_number, period_start, period_end, due_date, total_amount, status) VALUES
  (1, 1, 'INV-2026-0001', '2026-11-01', '2026-11-30', '2026-12-05', 267.00, 'PAID');

INSERT INTO invoice_items (invoice_id, description, quantity, unit_price, amount) VALUES
  (1, 'Rent, November 2026', 1, 250.0000, 250.00),
  (1, 'Electricity', 60, 0.2500, 15.00),
  (1, 'Water', 4, 0.5000, 2.00);

INSERT INTO payments (invoice_id, amount, method, paid_at) VALUES
  (1, 267.00, 'CASH', '2026-12-03 09:00:00');

INSERT INTO expenses (property_id, category, description, amount, expense_date) VALUES
  (1, 'Repairs', 'Plumbing in room 201', 45.00, '2026-11-20');

COMMIT;
