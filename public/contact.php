<?php
/**
 * Dimit – Kontaktformular
 * ------------------------------------------------------------
 * Empfängt die Formulardaten (JSON) von der Angular-Seite und
 * schickt sie per PHP mail() an dm@dimit.at.
 *
 * Liegt in public/ → wird beim `ng build` automatisch nach
 * dist/dimit-at/browser/contact.php kopiert und mit hochgeladen.
 *
 * Schutz:
 *  - nur POST + JSON
 *  - nur Anfragen von dimit.at (Origin-Check)
 *  - Honeypot-Feld "website" + Mindestzeit (Bots sind zu schnell)
 *  - Rate-Limit: max. 5 Nachrichten pro Stunde und IP
 *  - Header-Injection-Schutz (keine Zeilenumbrüche in Name/E-Mail)
 */

// ── Einstellungen ────────────────────────────────────────────
const MAIL_TO        = 'dm@dimit.at';
const MAIL_FROM      = 'noreply@dimit.at';   // muss zur Domain gehören, sonst landet es im Spam
const ALLOWED_HOSTS  = ['dimit.at', 'www.dimit.at'];
const MIN_SECONDS    = 3;                     // schneller ausgefüllt = Bot
const RATE_LIMIT     = 5;                     // Nachrichten …
const RATE_WINDOW    = 3600;                  // … pro Stunde und IP

// Themen aus dem Formular (id → Text im Betreff). Muss zu CONTACT_TOPICS in service.model.ts passen.
const TOPICS = [
    'web'        => 'Website',
    'webapp'     => 'Web-App / Software',
    'app'        => 'Mobile App',
    'automation' => 'Automatisierung & KI',
    'backend'    => 'Backend & APIs',
    'seo'        => 'SEO & Sichtbarkeit',
    'hosting'    => 'Hosting, Domain & E-Mail',
    'care'       => 'Wartung & IT-Support',
    'fakturio'   => 'Fakturio',
    'custom'     => 'Eigene Lösung',
    'other'      => 'Sonstiges',
];

header('Content-Type: application/json; charset=utf-8');
header('X-Content-Type-Options: nosniff');

function respond(int $code, bool $ok, string $error = ''): void {
    http_response_code($code);
    echo json_encode($error ? ['ok' => $ok, 'error' => $error] : ['ok' => $ok]);
    exit;
}

// ── Nur POST ─────────────────────────────────────────────────
if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    header('Allow: POST');
    respond(405, false, 'method_not_allowed');
}

// ── Nur von der eigenen Seite ────────────────────────────────
$origin = $_SERVER['HTTP_ORIGIN'] ?? '';
if ($origin !== '') {
    $host = parse_url($origin, PHP_URL_HOST);
    if (!in_array($host, ALLOWED_HOSTS, true)) {
        respond(403, false, 'forbidden');
    }
}

// ── JSON lesen ───────────────────────────────────────────────
$raw  = file_get_contents('php://input', false, null, 0, 20000);
$data = json_decode($raw ?: '', true);
if (!is_array($data)) {
    respond(400, false, 'invalid_json');
}

$name    = trim((string)($data['name']    ?? ''));
$email   = trim((string)($data['email']   ?? ''));
$message = trim((string)($data['message'] ?? ''));
$privacy = ($data['privacy'] ?? false) === true;
$website = trim((string)($data['website'] ?? ''));
$elapsed = (int)($data['elapsed'] ?? 0);
$lang    = in_array($data['lang'] ?? '', ['de', 'en', 'sr'], true) ? $data['lang'] : 'de';
$topicId = (string)($data['topic'] ?? '');
$topic   = TOPICS[$topicId] ?? '';   // nur bekannte Werte, sonst leer

// ── Spam: Honeypot oder zu schnell → so tun, als hätte es geklappt ──
if ($website !== '' || $elapsed < MIN_SECONDS * 1000) {
    respond(200, true);
}

// ── Validierung ──────────────────────────────────────────────
$len = fn(string $s) => mb_strlen($s, 'UTF-8');

if (
    $len($name) < 2 || $len($name) > 100 ||
    !filter_var($email, FILTER_VALIDATE_EMAIL) || $len($email) > 200 ||
    $len($message) < 10 || $len($message) > 5000 ||
    !$privacy
) {
    respond(422, false, 'validation');
}

// Header-Injection verhindern
if (preg_match('/[\r\n]/', $name . $email)) {
    respond(422, false, 'validation');
}

// ── Rate-Limit pro IP (einfach, dateibasiert) ────────────────
$ip       = $_SERVER['REMOTE_ADDR'] ?? 'unknown';
$rateFile = sys_get_temp_dir() . '/dimit_contact_' . hash('sha256', $ip);
$now      = time();
$hits     = [];

if (is_file($rateFile)) {
    $hits = array_filter(
        (array)json_decode((string)file_get_contents($rateFile), true),
        fn($t) => is_int($t) && $t > $now - RATE_WINDOW
    );
}
if (count($hits) >= RATE_LIMIT) {
    respond(429, false, 'rate_limited');
}
$hits[] = $now;
@file_put_contents($rateFile, json_encode(array_values($hits)), LOCK_EX);

// ── Mail bauen ───────────────────────────────────────────────
$subject = 'Neue Anfrage über dimit.at von ' . $name . ($topic ? " – {$topic}" : '');

$body  = "Neue Nachricht über das Kontaktformular auf dimit.at\n";
$body .= str_repeat('-', 50) . "\n\n";
$body .= "Name:    {$name}\n";
$body .= "E-Mail:  {$email}\n";
$body .= "Thema:   " . ($topic ?: '–') . "\n";
$body .= "Sprache: " . strtoupper($lang) . "\n";
$body .= "Datum:   " . date('d.m.Y H:i') . "\n\n";
$body .= "Nachricht:\n{$message}\n\n";
$body .= str_repeat('-', 50) . "\n";
$body .= "Datenschutz akzeptiert: ja\n";

$headers = [
    'From: Dimit Website <' . MAIL_FROM . '>',
    'Reply-To: ' . $name . ' <' . $email . '>',   // „Antworten" geht direkt an den Absender
    'MIME-Version: 1.0',
    'Content-Type: text/plain; charset=UTF-8',
    'Content-Transfer-Encoding: 8bit',
    'X-Mailer: Dimit-Contact',
];

$sent = mail(
    MAIL_TO,
    mb_encode_mimeheader($subject, 'UTF-8', 'B'),
    $body,
    implode("\r\n", $headers),
    '-f' . MAIL_FROM
);

$sent ? respond(200, true) : respond(500, false, 'mail_failed');
