<?php
require_once __DIR__ . '/../../config.php';
require_once __DIR__ . '/../../auth.php';
api_headers();
require_admin_session();

$conn = db();
$method = $_SERVER['REQUEST_METHOD'];

// Same column list as the original CardMembersModel's $allowedFields.
const MEMBER_FIELDS = [
    'MembershipDt', 'Title', 'Name', 'MemberName', 'NewCardNo', 'Suffix', 'CardNo',
    'Relationship', 'Gender', 'MaritalStatus', 'Status', 'MobNo', 'SecMobNo', 'Landline',
    'DOB', 'DOBday', 'DOBMon', 'DOBNameList', 'DOM', 'DOMDay', 'DOMMon', 'CoupleName',
    'DOMNameList', 'Address', 'Address1', 'Address2', 'Address3', 'Address4', 'PinCode',
    'CarolRoundArea', 'Qualification', 'Profession', 'Company', 'Email', 'BloodGroup',
];

if ($method === 'GET') {
    if (isset($_GET['id'])) {
        $id = (int) $_GET['id'];
        $stmt = $conn->prepare('SELECT * FROM masterdb WHERE id = ?');
        $stmt->bind_param('i', $id);
        $stmt->execute();
        $member = $stmt->get_result()->fetch_assoc();
        send_json(['member' => $member]);
    }

    $rows = [];
    $res = $conn->query(
        'SELECT id, MemberName, CardNo, MobNo, Status FROM masterdb ORDER BY id DESC LIMIT 500'
    );
    while ($row = $res->fetch_assoc()) {
        $rows[] = $row;
    }
    send_json(['members' => $rows]);
}

if ($method === 'POST') {
    $body = read_json_body();
    $action = $body['_action'] ?? 'create';
    $id = isset($body['id']) ? (int) $body['id'] : null;

    if ($action === 'delete') {
        if (!$id) {
            send_json(['message' => 'Missing id.'], 422);
        }
        $stmt = $conn->prepare('DELETE FROM masterdb WHERE id = ?');
        $stmt->bind_param('i', $id);
        $stmt->execute();
        send_json(['success' => true]);
    }

    // Only accept known columns — same intent as the original model's
    // $allowedFields (protects against arbitrary column names being sent).
    $fields = [];
    $values = [];
    $types = '';
    foreach (MEMBER_FIELDS as $field) {
        if (array_key_exists($field, $body)) {
            $fields[] = $field;
            $values[] = $body[$field];
            $types .= 's';
        }
    }

    if ($action === 'update' && $id) {
        if (empty($fields)) {
            send_json(['message' => 'No fields to update.'], 422);
        }
        $setClause = implode(', ', array_map(fn ($f) => "$f = ?", $fields));
        $stmt = $conn->prepare("UPDATE masterdb SET $setClause WHERE id = ?");
        $stmt->bind_param($types . 'i', ...[...$values, $id]);
        $stmt->execute();
        send_json(['success' => true]);
    }

    // create
    if (empty($fields)) {
        send_json(['message' => 'No fields to create with.'], 422);
    }
    $columns = implode(', ', $fields);
    $placeholders = implode(', ', array_fill(0, count($fields), '?'));
    $stmt = $conn->prepare("INSERT INTO masterdb ($columns) VALUES ($placeholders)");
    $stmt->bind_param($types, ...$values);
    $stmt->execute();
    send_json(['success' => true, 'id' => $stmt->insert_id]);
}

send_json(['message' => 'Method not allowed.'], 405);
