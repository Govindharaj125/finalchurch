<?php
require_once __DIR__ . '/../../config.php';
require_once __DIR__ . '/../../auth.php';
api_headers();
require_admin_session();

$conn = db();
$method = $_SERVER['REQUEST_METHOD'];

if ($method === 'GET') {
    $rows = [];
    $res = $conn->query('SELECT id, Quote FROM quote_table ORDER BY id ASC');
    while ($row = $res->fetch_assoc()) {
        $rows[] = $row;
    }
    send_json(['quotes' => $rows]);
}

if ($method === 'POST') {
    // The original admin panel only ever edits quotes (one per day-of-year,
    // 365/366 rows pre-seeded) — no create or delete, carried over as-is.
    $body = read_json_body();
    $id = isset($body['id']) ? (int) $body['id'] : null;
    $quote = $body['Quote'] ?? '';

    if (!$id) {
        send_json(['message' => 'Missing id.'], 422);
    }

    $stmt = $conn->prepare('UPDATE quote_table SET Quote=? WHERE id=?');
    $stmt->bind_param('si', $quote, $id);
    $stmt->execute();
    send_json(['success' => true]);
}

send_json(['message' => 'Method not allowed.'], 405);
