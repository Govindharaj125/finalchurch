<?php
require_once __DIR__ . '/../../config.php';
require_once __DIR__ . '/../../auth.php';
api_headers();
session_start();

if (empty($_SESSION['adminData'])) {
    send_json(['loggedIn' => false]);
}

send_json(['loggedIn' => true, 'admin' => $_SESSION['adminData']]);
