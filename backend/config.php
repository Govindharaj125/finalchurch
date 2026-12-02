<?php
/**
 * Database connection + shared helpers for the plain-PHP backend.
 * Same database as before — just no framework around it.
 */

date_default_timezone_set('Asia/Kolkata');

define('DB_HOST', 'localhost');
define('DB_USER', 'u311059687_csistmarkschur');
define('DB_PASS', 'xS=5ukcwp0S');
define('DB_NAME', 'u311059687_csistmarkschur');

function db(): mysqli
{
    static $conn = null;
    if ($conn === null) {
        mysqli_report(MYSQLI_REPORT_ERROR | MYSQLI_REPORT_STRICT);
        $conn = new mysqli(DB_HOST, DB_USER, DB_PASS, DB_NAME);
        $conn->set_charset('utf8mb4');
    }
    return $conn;
}

/**
 * Sends CORS headers so the Vite dev server (localhost:5173) can call this API,
 * and sets the response as JSON. Call this at the top of every api/*.php file.
 */
function api_headers(): void
{
    $allowedOrigin = 'http://localhost:5173';
    header("Access-Control-Allow-Origin: $allowedOrigin");
    header('Access-Control-Allow-Methods: GET, POST, OPTIONS');
    header('Access-Control-Allow-Headers: Content-Type');
    header('Access-Control-Allow-Credentials: true');
    header('Content-Type: application/json');

    // Preflight request — just acknowledge it, no body needed.
    if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
        http_response_code(204);
        exit;
    }
}

/** Reads and decodes a JSON request body as an associative array. */
function read_json_body(): array
{
    $raw = file_get_contents('php://input');
    $data = json_decode($raw, true);
    return is_array($data) ? $data : [];
}

function send_json($data, int $status = 200): void
{
    http_response_code($status);
    echo json_encode($data);
    exit;
}
