<?php
require_once __DIR__ . '/../../config.php';
require_once __DIR__ . '/../../auth.php';
api_headers();
require_admin_session();

$conn = db();
$method = $_SERVER['REQUEST_METHOD'];

if ($method === 'GET') {
    $rows = [];
    $res = $conn->query('SELECT id, Name, Description, image, Status FROM banner_table ORDER BY id DESC');
    while ($row = $res->fetch_assoc()) {
        $row['imageUrl'] = $row['image'] ? '/uploads/' . $row['image'] : null;
        $rows[] = $row;
    }
    send_json(['banners' => $rows]);
}

if ($method === 'POST') {
    // Sent as multipart/form-data (because of the optional image file), so
    // fields come through $_POST and the file (if any) through $_FILES.
    $action = $_POST['_action'] ?? 'create';
    $id = isset($_POST['id']) ? (int) $_POST['id'] : null;

    if ($action === 'delete') {
        if (!$id) {
            send_json(['message' => 'Missing id.'], 422);
        }
        $stmt = $conn->prepare('DELETE FROM banner_table WHERE id = ?');
        $stmt->bind_param('i', $id);
        $stmt->execute();
        send_json(['success' => true]);
    }

    $name = $_POST['Name'] ?? '';
    $description = $_POST['Description'] ?? '';
    $status = $_POST['Status'] ?? 'Active';
    $imageName = null;

    if (!empty($_FILES['image']['name'])) {
        $imageName = basename($_FILES['image']['name']);
        $dest = __DIR__ . '/../../uploads/' . $imageName;
        move_uploaded_file($_FILES['image']['tmp_name'], $dest);
    }

    if ($action === 'update' && $id) {
        if ($imageName !== null) {
            $stmt = $conn->prepare(
                'UPDATE banner_table SET Name=?, Description=?, Status=?, image=? WHERE id=?'
            );
            $stmt->bind_param('ssssi', $name, $description, $status, $imageName, $id);
        } else {
            $stmt = $conn->prepare(
                'UPDATE banner_table SET Name=?, Description=?, Status=? WHERE id=?'
            );
            $stmt->bind_param('sssi', $name, $description, $status, $id);
        }
        $stmt->execute();
        send_json(['success' => true]);
    }

    // create
    $stmt = $conn->prepare(
        'INSERT INTO banner_table (Name, Description, Status, image, created_at) VALUES (?, ?, ?, ?, NOW())'
    );
    $stmt->bind_param('ssss', $name, $description, $status, $imageName);
    $stmt->execute();
    send_json(['success' => true, 'id' => $stmt->insert_id]);
}

send_json(['message' => 'Method not allowed.'], 405);
