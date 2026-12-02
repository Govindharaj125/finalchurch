<?php
/**
 * Front-controller / router for the plain-PHP backend.
 *
 * Run with PHP's built-in server using this file as the router:
 *   php -S localhost:8080 index.php
 *
 * so that clean URLs like /api/home work without needing /api/home.php
 * in the address, and without needing Apache mod_rewrite for local dev.
 * (If you deploy to Apache, the included .htaccess does the same thing.)
 */

$uri = parse_url($_SERVER['REQUEST_URI'], PHP_URL_PATH);

$routes = [
    '/api/home'               => __DIR__ . '/api/home.php',
    '/api/login'              => __DIR__ . '/api/login.php',
    '/api/forgot-password'    => __DIR__ . '/api/forgot-password.php',

    '/api/admin/login'        => __DIR__ . '/api/admin/login.php',
    '/api/admin/logout'       => __DIR__ . '/api/admin/logout.php',
    '/api/admin/me'           => __DIR__ . '/api/admin/me.php',
    '/api/admin/banners'      => __DIR__ . '/api/admin/banners.php',
    '/api/admin/events'       => __DIR__ . '/api/admin/events.php',
    '/api/admin/quotes'       => __DIR__ . '/api/admin/quotes.php',
    '/api/admin/card-members' => __DIR__ . '/api/admin/card-members.php',

    '/api/member/profile'     => __DIR__ . '/api/member/profile.php',
];

if (isset($routes[$uri])) {
    require $routes[$uri];
    return true;
}

// Anything else that looks like a real file on disk (e.g. during `php -S`
// serving static assets) — let PHP's built-in server handle it normally.
if ($uri !== '/' && file_exists(__DIR__ . $uri)) {
    return false;
}

http_response_code(404);
header('Content-Type: application/json');
echo json_encode(['message' => 'Not found: ' . $uri]);
