<?php
require_once __DIR__ . '/includes/functions.php';

$id = $_GET['id'] ?? '';
$item = is_string($id) && $id !== '' ? getById('commondocument', $id) : null;
$stored = (string) ($item['file'] ?? '');
$uploads = realpath(__DIR__ . '/uploads');
$path = $stored !== '' && !str_contains($stored, "\0") ? realpath(__DIR__ . '/' . ltrim($stored, '/')) : false;
if (!$uploads || !$path || !str_starts_with($path, $uploads . DIRECTORY_SEPARATOR) || !is_file($path) || !is_readable($path)) {
    http_response_code(404);
    exit('找不到文件附件');
}

$filename = trim((string) preg_replace('~[\x00-\x1F\x7F/\\\\]+~u', '_', $item['name'] ?? '')) ?: basename($path);
$extension = pathinfo($path, PATHINFO_EXTENSION);
if ($extension !== '' && !str_ends_with(strtolower($filename), '.' . strtolower($extension))) {
    $filename .= '.' . $extension;
}
header('Content-Type: application/octet-stream');
header("Content-Disposition: attachment; filename=\"document\"; filename*=UTF-8''" . rawurlencode($filename));
header('Content-Length: ' . filesize($path));
session_write_close();
readfile($path);
