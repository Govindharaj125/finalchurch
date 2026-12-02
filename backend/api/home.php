<?php
require_once __DIR__ . '/../config.php';
api_headers();

$conn = db();

// Active banners
$banners = [];
$res = $conn->query("SELECT image FROM banner_table WHERE Status = 'Active'");
while ($row = $res->fetch_assoc()) {
    $banners[] = ['image' => '/uploads/' . $row['image']];
}

// Quote of the day — same logic as before: one quote per day-of-year
$dayOfYear = (int) date('z') + 1;
$quote = '';
$stmt = $conn->prepare('SELECT Quote FROM quote_table WHERE id = ?');
$stmt->bind_param('i', $dayOfYear);
$stmt->execute();
$result = $stmt->get_result();
if ($row = $result->fetch_assoc()) {
    $quote = $row['Quote'];
}
$stmt->close();

// Birthday wishes — members whose DOBday/DOBMon match today
$birthdayWishes = [];
$res = $conn->query(
    'SELECT MemberName FROM masterdb WHERE DOBday = DAY(CURDATE()) AND DOBMon = MONTH(CURDATE())'
);
while ($row = $res->fetch_assoc()) {
    $birthdayWishes[] = $row['MemberName'];
}

// Wedding wishes — members whose DOMDay/DOMMon match today
$weddingWishes = [];
$res = $conn->query(
    'SELECT MemberName FROM masterdb WHERE DOMDay = DAY(CURDATE()) AND DOMMon = MONTH(CURDATE())'
);
while ($row = $res->fetch_assoc()) {
    $weddingWishes[] = $row['MemberName'];
}

send_json([
    'banners'        => $banners,
    'quote'          => $quote,
    'weddingWishes'  => $weddingWishes,
    'birthdayWishes' => $birthdayWishes,
]);
