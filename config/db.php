<?php
// Shared database connection.
// Every file in api/ includes this file with require_once '../config/db.php';

// Database settings (default local Docker/XAMPP-style login).
// If your MySQL has a password, change it on YOUR laptop only
// and do NOT commit that change.
$host   = 'localhost';
$dbname = 'student_records';
$user   = 'root';
$pass   = '';

// Every response from the API is JSON.
header('Content-Type: application/json');

// Connect using PDO. utf8mb4 supports all characters (like ñ).
try {
    $pdo = new PDO("mysql:host=$host;dbname=$dbname;charset=utf8mb4", $user, $pass, [
        PDO::ATTR_ERRMODE            => PDO::ERRMODE_EXCEPTION, // throw errors as exceptions
        PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,       // rows come back as arrays
    ]);
} catch (PDOException $e) {
    // Do not show the real error message to the browser.
    http_response_code(500);
    echo json_encode(['success' => false, 'message' => 'Database connection failed']);
    exit;
}

// Send a JSON response and stop.
// Example: respond(['success' => true], 200);
function respond($data, $status = 200) {
    http_response_code($status);
    echo json_encode($data);
    exit;
}

// Read the JSON body sent by fetch().
// Returns an empty array if there is no body or it is not valid JSON.
function getJsonInput() {
    return json_decode(file_get_contents('php://input'), true) ?? [];
}
