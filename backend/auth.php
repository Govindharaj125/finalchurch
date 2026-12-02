<?php
/**
 * Session helpers for the admin panel and member area.
 * Uses plain PHP sessions — same idea as CodeIgniter's session, just direct.
 */

function require_admin_session(): array
{
    if (session_status() !== PHP_SESSION_ACTIVE) {
        session_start();
    }
    if (empty($_SESSION['adminData'])) {
        send_json(['message' => 'Not logged in as admin.'], 401);
    }
    return $_SESSION['adminData'];
}

function require_member_session(): array
{
    if (session_status() !== PHP_SESSION_ACTIVE) {
        session_start();
    }
    if (empty($_SESSION['userData'])) {
        send_json(['message' => 'Not logged in.'], 401);
    }
    return $_SESSION['userData'];
}
