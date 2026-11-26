<?php
/**
 * EnvaDure™ Web Inquiry SMTP Mailer
 * Automatically routes all website inquiries to: mehul@envadure.com
 * Powered by Gmail SMTP (testerbemain@gmail.com)
 * Built for Hostinger Shared & Cloud Hosting (Zero dependencies, pure PHP sockets)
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

// -----------------------------------------------------------------------------
// SMTP CREDENTIALS & CONFIGURATION
// -----------------------------------------------------------------------------
define('SMTP_HOST', 'smtp.gmail.com');
define('SMTP_PORT', 465); // SSL
define('SMTP_USER', 'testerbemain@gmail.com');
define('SMTP_PASS', 'qyquibvuwwefczsy');
define('RECIPIENT_EMAIL', 'mehul@envadure.com');
define('RECIPIENT_NAME', 'Mehul Parikh');
define('SENDER_NAME', 'EnvaDure™ Web Inquiries');

// Read JSON input or POST form data
$rawInput = file_get_contents('php://input');
$payload = json_decode($rawInput, true);
if (!$payload || !is_array($payload)) {
    $payload = $_POST;
}

if (empty($payload)) {
    http_response_code(400);
    echo json_encode(['success' => false, 'message' => 'No inquiry data received.']);
    exit;
}

// Extract & sanitize fields
$inquiryType = isset($payload['type']) ? trim($payload['type']) : 'General Website Inquiry';
$name = isset($payload['name']) ? trim($payload['name']) : (isset($payload['person']) ? trim($payload['person']) : 'Website Visitor');
$email = isset($payload['email']) ? trim($payload['email']) : '';
$phone = isset($payload['phone']) ? trim($payload['phone']) : (isset($payload['mobile']) ? trim($payload['mobile']) : '');
$company = isset($payload['company']) ? trim($payload['company']) : (isset($payload['org']) ? trim($payload['org']) : '');
$city = isset($payload['city']) ? trim($payload['city']) : '';
$stage = isset($payload['stage']) ? trim($payload['stage']) : '';
$segment = isset($payload['segment']) ? trim($payload['segment']) : '';
$areaSize = isset($payload['areaSize']) ? trim($payload['areaSize']) : '';
$topic = isset($payload['topic']) ? trim($payload['topic']) : '';
$eventName = isset($payload['eventName']) ? trim($payload['eventName']) : '';
$eventDate = isset($payload['eventDate']) ? trim($payload['eventDate']) : '';
$eventLocation = isset($payload['eventLocation']) ? trim($payload['eventLocation']) : '';
$message = isset($payload['message']) ? trim($payload['message']) : '';

// Timestamp & Request Info
$submittedAt = date('d M Y, h:i A (T)');
$ipAddress = isset($_SERVER['REMOTE_ADDR']) ? $_SERVER['REMOTE_ADDR'] : 'Unknown';
$userAgent = isset($_SERVER['HTTP_USER_AGENT']) ? substr($_SERVER['HTTP_USER_AGENT'], 0, 150) : 'Unknown';

// Determine email subject
$subject = "[EnvaDure Inquiry] {$inquiryType} - {$name}";
if (!empty($company)) {
    $subject .= " ({$company})";
}

// Build HTML email content
$htmlBody = '
<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <style>
    body { font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Arial, sans-serif; background-color: #f8fafc; color: #0f172a; margin: 0; padding: 24px; }
    .container { max-width: 620px; margin: 0 auto; background: #ffffff; border-radius: 10px; border: 1px solid #e2e8f0; overflow: hidden; box-shadow: 0 4px 6px -1px rgba(0,0,0,0.05); }
    .header { background: #0f172a; color: #ffffff; padding: 22px 28px; border-bottom: 4px solid #0d9488; }
    .brand-title { font-size: 20px; font-weight: 800; letter-spacing: -0.02em; margin: 0 0 4px 0; color: #ffffff; }
    .brand-sub { font-size: 11px; text-transform: uppercase; color: #14b8a6; font-weight: 700; letter-spacing: 0.08em; }
    .body { padding: 28px; }
    .badge { display: inline-block; background: #ccfbf1; color: #0f766e; font-size: 12px; font-weight: 700; padding: 4px 10px; border-radius: 4px; margin-bottom: 14px; text-transform: uppercase; letter-spacing: 0.05em; }
    .title { font-size: 18px; font-weight: 700; color: #0f172a; margin: 0 0 16px 0; }
    table { width: 100%; border-collapse: collapse; margin-bottom: 24px; font-size: 14px; }
    th { text-align: left; padding: 10px 12px; background: #f8fafc; border-bottom: 1px solid #e2e8f0; color: #475569; font-weight: 600; width: 35%; vertical-align: top; }
    td { padding: 10px 12px; border-bottom: 1px solid #e2e8f0; color: #0f172a; vertical-align: top; }
    .msg-box { background: #f1f5f9; border-left: 3px solid #0d9488; padding: 14px; border-radius: 4px; font-size: 14px; line-height: 1.6; margin-top: 10px; color: #1e293b; }
    .footer { background: #f8fafc; padding: 16px 28px; font-size: 12px; color: #64748b; border-top: 1px solid #e2e8f0; line-height: 1.5; }
    .reply-btn { display: inline-block; background: #0d9488; color: #ffffff; text-decoration: none; padding: 10px 20px; border-radius: 6px; font-size: 14px; font-weight: 700; margin-top: 10px; }
  </style>
</head>
<body>
  <div class="container">
    <div class="header">
      <div class="brand-title">EnvaDure™ Advisory</div>
      <div class="brand-sub">Earth-Conscious Building Sciences • Web Inquiry Portal</div>
    </div>
    <div class="body">
      <div class="badge">' . htmlspecialchars($inquiryType) . '</div>
      <h2 class="title">New Inquiry Received from Website</h2>
      <table>';

// Helper to append table rows
function addRow(&$html, $label, $val) {
    if (!empty($val)) {
        $html .= '<tr><th>' . htmlspecialchars($label) . '</th><td><strong>' . nl2br(htmlspecialchars($val)) . '</strong></td></tr>';
    }
}

addRow($htmlBody, 'Inquirer Name', $name);
addRow($htmlBody, 'Company / Organisation', $company);
addRow($htmlBody, 'Email Address', $email);
addRow($htmlBody, 'Phone / Mobile', $phone);
addRow($htmlBody, 'Project City / Location', $city);
addRow($htmlBody, 'Project Segment', $segment);
addRow($htmlBody, 'Built-up / Envelope Area', $areaSize);
addRow($htmlBody, 'Current Project Stage', $stage);
addRow($htmlBody, 'Proposed Topic Details', $topic);
addRow($htmlBody, 'Name of Event', $eventName);
addRow($htmlBody, 'Location of Event', $eventLocation);
addRow($htmlBody, 'Date of Event', $eventDate);

$htmlBody .= '</table>';

if (!empty($message)) {
    $htmlBody .= '<div style="font-weight: 600; font-size: 13px; color: #475569; text-transform: uppercase;">Message / Details:</div>';
    $htmlBody .= '<div class="msg-box">' . nl2br(htmlspecialchars($message)) . '</div>';
}

if (!empty($email)) {
    $htmlBody .= '<div style="margin-top: 22px;"><a href="mailto:' . htmlspecialchars($email) . '?subject=Re: ' . rawurlencode($subject) . '" class="reply-btn">Reply to ' . htmlspecialchars($name) . ' →</a></div>';
}

$htmlBody .= '
    </div>
    <div class="footer">
      <div><strong>Submitted:</strong> ' . htmlspecialchars($submittedAt) . ' • <strong>IP:</strong> ' . htmlspecialchars($ipAddress) . '</div>
      <div style="margin-top: 4px;">EnvaDure™ Autonomous Mail Gateway • Routed directly to mehul@envadure.com</div>
    </div>
  </div>
</body>
</html>';

// Build plain text fallback
$textBody = "=== ENVADURE™ NEW INQUIRY ===\n";
$textBody .= "Inquiry Type: {$inquiryType}\n";
$textBody .= "Name: {$name}\n";
if (!empty($company)) $textBody .= "Organisation: {$company}\n";
if (!empty($email)) $textBody .= "Email: {$email}\n";
if (!empty($phone)) $textBody .= "Phone: {$phone}\n";
if (!empty($city)) $textBody .= "City: {$city}\n";
if (!empty($stage)) $textBody .= "Stage: {$stage}\n";
if (!empty($segment)) $textBody .= "Segment: {$segment}\n";
if (!empty($areaSize)) $textBody .= "Area Size: {$areaSize}\n";
if (!empty($topic)) $textBody .= "Proposed Topic: {$topic}\n";
if (!empty($eventName)) $textBody .= "Event: {$eventName}\n";
if (!empty($eventLocation)) $textBody .= "Event Location: {$eventLocation}\n";
if (!empty($eventDate)) $textBody .= "Event Date: {$eventDate}\n";
if (!empty($message)) $textBody .= "\nMessage:\n{$message}\n";
$textBody .= "\nSubmitted: {$submittedAt} | IP: {$ipAddress}\n";

// -----------------------------------------------------------------------------
// PURE PHP SOCKET SMTP CLIENT (Gmail SSL Port 465)
// -----------------------------------------------------------------------------
class SimpleSMTP {
    private $socket;
    private $log = [];

    public function send($host, $port, $username, $password, $fromEmail, $fromName, $toEmail, $replyToEmail, $subject, $htmlBody, $textBody) {
        $context = stream_context_create([
            'ssl' => [
                'verify_peer' => false,
                'verify_peer_name' => false,
                'allow_self_signed' => true
            ]
        ]);

        $this->socket = @stream_socket_client(
            "ssl://{$host}:{$port}",
            $errno,
            $errstr,
            15,
            STREAM_CLIENT_CONNECT,
            $context
        );

        if (!$this->socket) {
            throw new Exception("Could not connect to SMTP server {$host}:{$port} - Error: {$errstr} ({$errno})");
        }

        stream_set_timeout($this->socket, 15);
        $this->readResponse();

        // EHLO
        $this->sendCommand("EHLO " . gethostname());
        
        // AUTH LOGIN
        $this->sendCommand("AUTH LOGIN");
        $this->sendCommand(base64_encode($username));
        $this->sendCommand(base64_encode($password));

        // MAIL FROM & RCPT TO
        $this->sendCommand("MAIL FROM:<{$username}>");
        $this->sendCommand("RCPT TO:<{$toEmail}>");

        // DATA
        $this->sendCommand("DATA");

        // Build MIME message
        $boundary = "----=_Part_" . md5(uniqid(time(), true));
        
        $headers = [];
        $headers[] = "From: =?UTF-8?B?" . base64_encode($fromName) . "?= <{$fromEmail}>";
        $headers[] = "To: <{$toEmail}>";
        if (!empty($replyToEmail) && filter_var($replyToEmail, FILTER_VALIDATE_EMAIL)) {
            $headers[] = "Reply-To: <{$replyToEmail}>";
        }
        $headers[] = "Subject: =?UTF-8?B?" . base64_encode($subject) . "?=";
        $headers[] = "Date: " . date('r');
        $headers[] = "Message-ID: <" . time() . "." . uniqid() . "@envadure.com>";
        $headers[] = "MIME-Version: 1.0";
        $headers[] = "Content-Type: multipart/alternative; boundary=\"{$boundary}\"";
        $headers[] = "X-Mailer: EnvaDure-Autonomous-Mailer/2.0";

        $mimeMsg = implode("\r\n", $headers) . "\r\n\r\n";
        
        // Plain text part
        $mimeMsg .= "--{$boundary}\r\n";
        $mimeMsg .= "Content-Type: text/plain; charset=UTF-8\r\n";
        $mimeMsg .= "Content-Transfer-Encoding: base64\r\n\r\n";
        $mimeMsg .= chunk_split(base64_encode($textBody)) . "\r\n";

        // HTML part
        $mimeMsg .= "--{$boundary}\r\n";
        $mimeMsg .= "Content-Type: text/html; charset=UTF-8\r\n";
        $mimeMsg .= "Content-Transfer-Encoding: base64\r\n\r\n";
        $mimeMsg .= chunk_split(base64_encode($htmlBody)) . "\r\n";

        $mimeMsg .= "--{$boundary}--\r\n";
        $mimeMsg .= "\r\n.\r\n";

        fwrite($this->socket, $mimeMsg);
        $this->readResponse();

        // QUIT
        $this->sendCommand("QUIT");
        fclose($this->socket);
        return true;
    }

    private function sendCommand($cmd) {
        fwrite($this->socket, $cmd . "\r\n");
        return $this->readResponse();
    }

    private function readResponse() {
        $response = "";
        while ($str = fgets($this->socket, 515)) {
            $response .= $str;
            if (substr($str, 3, 1) == " ") {
                break;
            }
        }
        $code = substr($response, 0, 3);
        if ($code >= 400) {
            throw new Exception("SMTP Server returned error [{$code}]: " . trim($response));
        }
        return $response;
    }
}

// -----------------------------------------------------------------------------
// EXECUTE DISPATCH & PERSIST BACKUP LOG
// -----------------------------------------------------------------------------
try {
    $mailer = new SimpleSMTP();
    $mailer->send(
        SMTP_HOST,
        SMTP_PORT,
        SMTP_USER,
        SMTP_PASS,
        SMTP_USER,
        SENDER_NAME,
        RECIPIENT_EMAIL,
        $email,
        $subject,
        $htmlBody,
        $textBody
    );

    // Also persist inquiry to data/inquiries.json as local backup
    $logDir = __DIR__ . '/../data';
    if (!is_dir($logDir)) {
        @mkdir($logDir, 0755, true);
    }
    $logFile = $logDir . '/inquiries.json';
    $existing = [];
    if (file_exists($logFile)) {
        $existing = json_decode(file_get_contents($logFile), true) ?: [];
    }
    $payload['submittedAt'] = $submittedAt;
    $payload['ip'] = $ipAddress;
    $payload['emailStatus'] = 'sent_to_' . RECIPIENT_EMAIL;
    array_unshift($existing, $payload);
    // keep last 200 inquiries
    $existing = array_slice($existing, 0, 200);
    @file_put_contents($logFile, json_encode($existing, JSON_PRETTY_PRINT | JSON_UNESCAPED_UNICODE));

    echo json_encode([
        'success' => true,
        'message' => 'Inquiry transmitted successfully to ' . RECIPIENT_EMAIL,
        'recipient' => RECIPIENT_EMAIL,
        'timestamp' => $submittedAt
    ]);

} catch (Exception $e) {
    http_response_code(500);
    echo json_encode([
        'success' => false,
        'message' => 'SMTP Dispatch Error: ' . $e->getMessage()
    ]);
}
