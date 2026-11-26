<?php
/**
 * EnvaDure™ Admin Panel Server API - Load Content
 * Compatible with Hostinger Shared Hosting & VPS
 */

header('Content-Type: application/json; charset=utf-8');
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: GET, OPTIONS');

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit;
}

$dataFile = __DIR__ . '/../data/content.json';

if (file_exists($dataFile)) {
    echo file_get_contents($dataFile);
} else {
    http_response_code(404);
    echo json_encode([
        'success' => false,
        'message' => 'No custom server content found. Client should use default data.'
    ]);
}
