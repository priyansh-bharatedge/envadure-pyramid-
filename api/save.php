<?php
/**
 * EnvaDure™ Admin Panel Server API - Save Content
 * Compatible with Hostinger Shared Hosting & VPS
 */

header('Content-Type: application/json; charset=utf-8');
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: POST, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type');

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit;
}

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode(['success' => false, 'message' => 'Method Not Allowed. Use POST.']);
    exit;
}

// Receive payload
$rawInput = file_get_contents('php://input');
$payload = json_decode($rawInput, true);

if (!$payload || !isset($payload['data'])) {
    http_response_code(400);
    echo json_encode(['success' => false, 'message' => 'Invalid JSON payload.']);
    exit;
}

// Default admin password verification (can be configured)
$configuredPassword = 'pyramidadmin@2224';
$providedPassword = isset($payload['password']) ? trim($payload['password']) : '';

if (!empty($configuredPassword) && $providedPassword !== $configuredPassword) {
    http_response_code(401);
    echo json_encode(['success' => false, 'message' => 'Authentication failed: Invalid admin password.']);
    exit;
}

// Ensure data directory exists
$dataDir = __DIR__ . '/../data';
if (!is_dir($dataDir)) {
    mkdir($dataDir, 0755, true);
}

$dataFile = $dataDir . '/content.json';
$jsonData = json_encode($payload['data'], JSON_PRETTY_PRINT | JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES);

if (file_put_contents($dataFile, $jsonData, LOCK_EX) !== false) {
    echo json_encode([
        'success' => true,
        'message' => 'Content saved successfully to Hostinger server storage.',
        'bytes' => strlen($jsonData),
        'timestamp' => date('Y-m-d H:i:s')
    ]);
} else {
    http_response_code(500);
    echo json_encode(['success' => false, 'message' => 'Failed to write content.json on server. Check file permissions.']);
}
