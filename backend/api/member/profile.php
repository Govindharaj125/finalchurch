<?php
require_once __DIR__ . '/../../config.php';
require_once __DIR__ . '/../../auth.php';
api_headers();
$session = require_member_session();

$conn = db();
$method = $_SERVER['REQUEST_METHOD'];
$id = (int) $session['id'];

// A deliberately smaller field list than the admin card-members endpoint —
// a member can update their own contact details, not church-internal fields
// like Status, Relationship, or CardNo. That's a judgment call, not something
// the original site specified either way.
const SELF_EDIT_FIELDS = [
    'Email', 'MobNo', 'SecMobNo', 'Landline',
    'Address', 'Address1', 'Address2', 'Address3', 'Address4', 'PinCode',
    'Qualification', 'Profession', 'Company',
];

if ($method === 'GET') {
    $stmt = $conn->prepare('SELECT * FROM masterdb WHERE id = ?');
    $stmt->bind_param('i', $id);
    $stmt->execute();
    $member = $stmt->get_result()->fetch_assoc();
    if ($member) {
        unset($member['User_Password']);
    }
    send_json(['member' => $member]);
}

if ($method === 'POST') {
    $body = read_json_body();
    $fields = [];
    $values = [];
    $types = '';
    foreach (SELF_EDIT_FIELDS as $field) {
        if (array_key_exists($field, $body)) {
            $fields[] = $field;
            $values[] = $body[$field];
            $types .= 's';
        }
    }

    if (empty($fields)) {
        send_json(['message' => 'No editable fields were sent.'], 422);
    }

    $setClause = implode(', ', array_map(fn ($f) => "$f = ?", $fields));
    $stmt = $conn->prepare("UPDATE masterdb SET $setClause WHERE id = ?");
    $stmt->bind_param($types . 'i', ...[...$values, $id]);
    $stmt->execute();

    send_json(['success' => true]);
}

send_json(['message' => 'Method not allowed.'], 405);
