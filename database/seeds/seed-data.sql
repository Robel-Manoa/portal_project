INSERT INTO roles (key, name, description) VALUES
  ('hr_admin', 'HR Admin', 'Enterprise-level content and user administration.'),
  ('department_admin', 'Department Admin', 'Local department content management.'),
  ('employee', 'Employee', 'Read-only employee access with feedback capabilities.');

INSERT INTO departments (code, name, description) VALUES
  ('HR', 'Human Resources', 'Human Resources department and enterprise administration.'),
  ('ENG', 'Engineering', 'Engineering department and operational content.'),
  ('SALES', 'Sales', 'Sales department and customer-facing operational content.');

INSERT INTO employees (email, first_name, last_name, department_id, role_id, active) VALUES
  ('hr.admin@example.com', 'HR', 'Admin', 1, 1, TRUE),
  ('eng.admin@example.com', 'Engineering', 'Admin', 2, 2, TRUE),
  ('employee@example.com', 'Sample', 'Employee', 2, 3, TRUE);

INSERT INTO announcements (title, content, published, published_at, author_id) VALUES
  ('Welcome to Nexus Internal Portal', 'This portal is the primary channel for controlled announcements and departmental operations.', TRUE, now(), 1);

INSERT INTO feedback (author_id, department_id, message, status, created_at) VALUES
  (3, 2, 'The department space looks good, but I would like more onboarding resources.', 'pending', now());
