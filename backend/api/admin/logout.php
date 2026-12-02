<?php
require_once __DIR__ . '/../../config.php';
require_once __DIR__ . '/../../auth.php';
api_headers();
session_start();

unset($_SESSION['adminData']);
session_destroy();

send_json(['success' => true]);
