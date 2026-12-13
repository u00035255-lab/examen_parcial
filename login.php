<?php
// Datos de conexión (los mismos que en logincrud.sql)
$dbUser = 'henry';
$dbPass = '123';

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    exit;
}

$email = trim($_POST['email'] ?? '');
$password = $_POST['password'] ?? '';

try {
    $db = new PDO('mysql:host=localhost;dbname=logincrud;charset=utf8mb4', $dbUser, $dbPass, [
        PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION
    ]);

    $stmt = $db->prepare(
        'SELECT p.password_hash
           FROM mail m
           JOIN `password` p ON p.mail_id = m.id
          WHERE m.email = ?'
    );
    $stmt->execute([$email]);
    $hash = $stmt->fetchColumn();
} catch (PDOException $e) {
    error_log($e->getMessage());
    http_response_code(500);
    exit;
}

http_response_code($hash && password_verify($password, $hash) ? 200 : 401);