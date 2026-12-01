
-- Sample data for testing (all names are fictional).
-- Import database/database.sql first to create the database and table.
-- Import this file only once to avoid duplicate sample records.

USE student_records;

INSERT INTO students (name, course, year_level) VALUES
    ('Maria Clara Reyes', 'BSIT', 1),
    ('Juan Miguel Santos', 'BSIT', 2),
    ('Angelica Mae Cruz', 'BSCS', 3),
    ('Paolo Gabriel Mendoza', 'BSIS', 4),
    ('Kristine Joy O''Brien', 'BSIT', 2);
