<?php
// Member 4: Update feature
require_once '../config/db.php';

// Rule 1: reject other methods
if ($_SERVER['REQUEST_METHOD'] !== 'PUT') {
    respond(['success' => false, 'message' => 'Method not allowed'], 405);
}

// Read the JSON body sent by fetch()
$input = getJsonInput();

// Rule 2: validate on the server (trim + year 1-5)
$id        = filter_var($input['id'] ?? null, FILTER_VALIDATE_INT);
$name      = trim((string) ($input['name'] ?? ''));
$course    = trim((string) ($input['course'] ?? ''));
$yearLevel = filter_var($input['year_level'] ?? null, FILTER_VALIDATE_INT);

if ($id === false || $id === null || $id < 1) {
    respond(['success' => false, 'message' => 'Invalid student id'], 400);
}
if ($name === '' || mb_strlen($name) > 100) {
    respond(['success' => false, 'message' => 'Name is required (max 100 characters)'], 400);
}
if ($course === '' || mb_strlen($course) > 50) {
    respond(['success' => false, 'message' => 'Course is required (max 50 characters)'], 400);
}
if ($yearLevel === false || $yearLevel === null || $yearLevel < 1 || $yearLevel > 5) {
    respond(['success' => false, 'message' => 'Year level must be between 1 and 5'], 400);
}

try {
    // Check that the record exists (rowCount() on UPDATE is 0 when nothing changed,
    // so it cannot be used to detect a missing id).
    $check = $pdo->prepare('SELECT id FROM students WHERE id = ?');
    $check->execute([$id]);
    if (!$check->fetch()) {
        respond(['success' => false, 'message' => 'Student not found'], 404);
    }

    // Rule 3: prepared statement only
    $stmt = $pdo->prepare(
        'UPDATE students SET name = ?, course = ?, year_level = ? WHERE id = ?'
    );
    $stmt->execute([$name, $course, $yearLevel, $id]);

    respond(['success' => true]);
} catch (PDOException $e) {
    respond(['success' => false, 'message' => 'Database error'], 500);
}