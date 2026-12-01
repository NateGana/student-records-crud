<?php
// Member 2 (Mikaela Denisse J. Del Rosario): Create feature
require_once '../config/db.php';

// Allow POST only
if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    respond(['success' => false, 'message' => 'Method not allowed'], 405);
}

$input = getJsonInput();
if (!is_array($input)) {
    respond(['success' => false, 'message' => 'Invalid input'], 400);
}

// Accept only text for name and course, then remove extra spaces
$name = is_string($input['name'] ?? null) ? trim($input['name']) : '';
$course = is_string($input['course'] ?? null) ? trim($input['course']) : '';
$yearLevel = $input['year_level'] ?? null;

if ($name === '' || $course === '') {
    respond(['success' => false, 'message' => 'Name and course are required'], 400);
}

// Same limits as the database columns
if (mb_strlen($name) > 100 || mb_strlen($course) > 50) {
    respond(['success' => false, 'message' => 'Name or course is too long'], 400);
}

// Year level must be a whole number from 1 to 5
$yearLevel = is_bool($yearLevel) ? false : filter_var($yearLevel, FILTER_VALIDATE_INT, [
    'options' => ['min_range' => 1, 'max_range' => 5],
]);
if ($yearLevel === false) {
    respond(['success' => false, 'message' => 'Year level must be from 1 to 5'], 400);
}

try {
    // Prepared statement: user input is never joined into the SQL
    $stmt = $pdo->prepare('INSERT INTO students (name, course, year_level) VALUES (?, ?, ?)');
    $stmt->execute([$name, $course, $yearLevel]);
} catch (PDOException $e) {
    respond(['success' => false, 'message' => 'Could not save the student'], 500);
}

respond(['success' => true, 'id' => (int) $pdo->lastInsertId()], 201);