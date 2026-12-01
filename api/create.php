<?php
// Member 2 (Mikaela Denisse J. Del Rosario): Create feature
require_once '../config/db.php';

// Allow POST only
if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    respond(['success' => false, 'message' => 'Method not allowed'], 405);
}

$input = getJsonInput();
$name = $input['name'] ?? '';
$course = $input['course'] ?? '';
$yearLevel = $input['year_level'] ?? '';

// Prepared statement: user input is never joined into the SQL
$stmt = $pdo->prepare('INSERT INTO students (name, course, year_level) VALUES (?, ?, ?)');
$stmt->execute([$name, $course, $yearLevel]);

respond(['success' => true, 'id' => (int) $pdo->lastInsertId()], 201);