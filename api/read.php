<?php
// Usage:
//   GET api/read.php               -> all students, sorted by name
//   GET api/read.php?search=bsit   -> students whose name or course contains "bsit"
// Responses: 200 {success, data}, 405 wrong method, 500 database error.
//John Isidore S. Granada: Read feature
require_once '../config/db.php';

// Only GET is allowed for reading records.
if ($_SERVER['REQUEST_METHOD'] !== 'GET') {
    respond(['success' => false, 'message' => 'Method not allowed'], 405);
}

// Optional ?search=text (matches name or course). Ignore non-string values
// such as ?search[]=x, which PHP would otherwise turn into an array.
$search = (isset($_GET['search']) && is_string($_GET['search'])) ? trim($_GET['search']) : '';

// Escape LIKE wildcards so a typed "%" or "_" is searched literally.
$like = '%' . addcslashes($search, '\\%_') . '%';

try {
    // Prepared statement only: user input is never joined into the SQL string.
    // An empty search becomes '%%', which matches every row.
    $stmt = $pdo->prepare(
        'SELECT id, name, course, year_level, created_at
         FROM students
         WHERE name LIKE :name OR course LIKE :course
         ORDER BY name ASC'
    );
    $stmt->execute([':name' => $like, ':course' => $like]);

    // MySQL may return numbers as strings; cast them so the JSON is clean.
    $students = array_map(function ($row) {
        $row['id'] = (int) $row['id'];
        $row['year_level'] = (int) $row['year_level'];
        return $row;
    }, $stmt->fetchAll());

    respond(['success' => true, 'data' => $students], 200);
} catch (PDOException $e) {
    // Do not leak the real database error to the browser.
    respond(['success' => false, 'message' => 'Failed to read student records'], 500);
}