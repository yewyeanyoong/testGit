CREATE TABLE IF NOT EXISTS student (
  id SERIAL PRIMARY KEY,
  name VARCHAR(100) DEFAULT NULL,
  age INTEGER DEFAULT NULL
);

INSERT INTO student (id, name, age) VALUES
  (1, 'change', 10),
  (2, 'Mary', 22),
  (739, 'Jenat', NULL),
  (1055, 'Jenat', 18),
  (4624, 'Kent', NULL),
  (7391, 'Kelly', NULL),
  (7564, 'change', 56),
  (9392, 'Jenat', NULL)
ON CONFLICT (id) DO NOTHING;

SELECT setval(pg_get_serial_sequence('student', 'id'), COALESCE((SELECT MAX(id) FROM student), 1), true);
