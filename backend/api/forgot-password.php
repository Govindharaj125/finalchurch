<?php
require_once __DIR__ . '/../config.php';
api_headers();

$body = read_json_body();
$mobile = trim($body['mobile_number'] ?? '');

if ($mobile === '') {
    send_json(['message' => 'Mobile number is required.'], 422);
}

$conn = db();
// NOTE: the original site queried the 'Mobile_1' column here (not 'MobNo',
// which is what login.php uses) — carried over as-is from the old code.
// If your masterdb table doesn't actually have a Mobile_1 column, this is a
// pre-existing mismatch from the original site, not something new.
$stmt = $conn->prepare('SELECT id, User_Password FROM masterdb WHERE Mobile_1 = ? LIMIT 1');
$stmt->bind_param('s', $mobile);
$stmt->execute();
$user = $stmt->get_result()->fetch_assoc();
$stmt->close();

if (!$user) {
    send_json(['message' => 'ERROR: Invalid Mobile Number. Try Again.'], 404);
}

$newPass = ($user['User_Password'] ?? '') === '' ? (string) random_int(100000, 999999) : $user['User_Password'];

$update = $conn->prepare('UPDATE masterdb SET User_Password = ? WHERE id = ?');
$update->bind_param('si', $newPass, $user['id']);
$update->execute();
$update->close();

// The original site sent this via a third-party SMS API (textmysms.com),
// using the function CallAPI() in the old app/Helpers/login_helper.php.
// That's reproduced below, commented out. To turn it on, uncomment it —
// but note the API key below is the real one from the original site's
// code, so it's already "live" if left in place. If this project will be
// public (e.g. pushed to GitHub), move it to an environment variable
// instead of leaving it in this file, and consider asking the provider
// (textmysms.com) for a new key, since this one has now been copied
// around a few times across backups.
//
// $message = 'Dear Member, Your OTP is ' . $newPass
//     . ' for login to miestalin account. Please do not share this OTP'
//     . ' Regards, CSI St. Marks Church Team';
//
// $smsParams = [
//     'contacts'    => $mobile,
//     'msg'         => $message,
//     'template_id' => '1207162502635534317',
//     'key'         => '460388BDD625F9',
//     'campaign'    => 0,
//     'routeid'     => 13,
//     'type'        => 'text',
//     'senderid'    => 'STMRKS',
// ];
// $smsUrl = 'http://sms.textmysms.com/app/smsapi/index.php?' . http_build_query($smsParams);
// $curl = curl_init($smsUrl);
// curl_setopt($curl, CURLOPT_RETURNTRANSFER, 1);
// $smsResult = curl_exec($curl);
// curl_close($curl);

send_json([
    'message' => 'Password has been generated. SMS sending is not wired into this endpoint yet.',
]);
