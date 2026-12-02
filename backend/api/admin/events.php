<?php
require_once __DIR__ . '/../../config.php';
require_once __DIR__ . '/../../auth.php';
api_headers();
require_admin_session();

$conn = db();
$method = $_SERVER['REQUEST_METHOD'];

if ($method === 'GET') {
    $rows = [];
    $res = $conn->query('SELECT id, Name, Description, Type, Link, Date FROM events_table ORDER BY id DESC');
    while ($row = $res->fetch_assoc()) {
        $rows[] = $row;
    }
    send_json(['events' => $rows]);
}

if ($method === 'POST') {
    $body = read_json_body();
    $action = $body['_action'] ?? 'create';
    $id = isset($body['id']) ? (int) $body['id'] : null;

    if ($action === 'delete') {
        if (!$id) {
            send_json(['message' => 'Missing id.'], 422);
        }
        $stmt = $conn->prepare('DELETE FROM events_table WHERE id = ?');
        $stmt->bind_param('i', $id);
        $stmt->execute();
        send_json(['success' => true]);
    }

    $name = $body['Name'] ?? '';
    $description = $body['Description'] ?? '';
    $type = $body['Type'] ?? '';
    $link = $body['Link'] ?? '';
    $date = $body['Date'] ?? null;

    if ($action === 'update' && $id) {
        $stmt = $conn->prepare(
            'UPDATE events_table SET Name=?, Description=?, Type=?, Link=?, Date=? WHERE id=?'
        );
        $stmt->bind_param('sssssi', $name, $description, $type, $link, $date, $id);
        $stmt->execute();
        send_json(['success' => true]);
    }

    $stmt = $conn->prepare(
        'INSERT INTO events_table (Name, Description, Type, Link, Date, created_at) VALUES (?, ?, ?, ?, ?, NOW())'
    );
    $stmt->bind_param('sssss', $name, $description, $type, $link, $date);
    $stmt->execute();
    send_json(['success' => true, 'id' => $stmt->insert_id]);
}

send_json(['message' => 'Method not allowed.'], 405);
