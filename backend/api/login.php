<?php
require_once __DIR__ . '/../config.php';
api_headers();
session_start();

$body = read_json_body();
$username = trim($body['username'] ?? '');
$password = trim($body['password'] ?? '');

if ($username === '' || $password === '') {
    send_json(['success' => false, 'message' => 'Username and password are required.'], 422);
}

$conn = db();
$stmt = $conn->prepare('SELECT * FROM masterdb WHERE MobNo = ? AND User_Password = ? LIMIT 1');
$stmt->bind_param('ss', $username, $password);
$stmt->execute();
$result = $stmt->get_result();
$user = $result->fetch_assoc();
$stmt->close();

if (!$user) {
    send_json(['success' => false, 'message' => 'Invalid Mobile Number or Password. Try Again.'], 401);
}

unset($user['User_Password']);
$user['user_logged_in'] = true;
$_SESSION['userData'] = $user;

send_json(['success' => true]);
