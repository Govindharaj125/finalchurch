<?php
require_once __DIR__ . '/../../config.php';
require_once __DIR__ . '/../../auth.php';
api_headers();
session_start();

$body = read_json_body();
$emailOrMobile = trim($body['email'] ?? '');
$password = trim($body['password'] ?? '');

if ($emailOrMobile === '' || $password === '') {
    send_json(['success' => false, 'message' => 'Email/mobile and password are required.'], 422);
}

$conn = db();
// Same lookup as the original admin panel: match on email OR mobile_no,
// password compared as md5 (same hashing the original "users" table used).
$stmt = $conn->prepare(
    'SELECT * FROM users WHERE (email = ? OR mobile_no = ?) AND password = ? LIMIT 1'
);
$hashed = md5($password);
$stmt->bind_param('sss', $emailOrMobile, $emailOrMobile, $hashed);
$stmt->execute();
$admin = $stmt->get_result()->fetch_assoc();
$stmt->close();

if (!$admin) {
    send_json(['success' => false, 'message' => 'Invalid Email or Password. Try Again.'], 401);
}

unset($admin['password']);
$admin['admin_logged_in'] = true;
$_SESSION['adminData'] = $admin;

send_json(['success' => true, 'admin' => $admin]);
