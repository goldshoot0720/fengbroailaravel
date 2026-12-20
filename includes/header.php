<!DOCTYPE html>
<html lang="zh-TW">

<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <meta name="robots" content="noindex, nofollow, noarchive">
    <meta name="csrf-token" content="<?php echo htmlspecialchars(fengbroCsrfToken(), ENT_QUOTES, 'UTF-8'); ?>">
    <title>鋒兄AI Laravel - <?php echo $pageTitle ?? 'Home'; ?></title>
    <link rel="icon" type="image/png" sizes="32x32" href="icon-32x32.png">
    <link rel="icon" type="image/png" sizes="16x16" href="icon-16x16.png">
    <link rel="icon" type="image/x-icon" href="favicon.ico">
    <link rel="shortcut icon" type="image/x-icon" href="favicon.ico">
    <link rel="manifest" href="manifest.json">
    <meta name="theme-color" content="#f8f7f2" media="(prefers-color-scheme: light)">
    <meta name="theme-color" content="#0f0f0e" media="(prefers-color-scheme: dark)">
    <meta name="apple-mobile-web-app-capable" content="yes">
    <meta name="apple-mobile-web-app-status-bar-style" content="black-translucent">
    <meta name="apple-mobile-web-app-title" content="鋒兄AI Laravel">
    <link rel="apple-touch-icon" href="icon-192x192.png">
    <link rel="apple-touch-icon" sizes="512x512" href="icon-512x512.png">
    <link rel="apple-touch-icon" sizes="192x192" href="icon-192x192.png">
    <link rel="apple-touch-icon" sizes="144x144" href="icon-144x144.png">
    <link rel="apple-touch-icon" sizes="128x128" href="icon-128x128.png">
    <link rel="apple-touch-icon-precomposed" href="icon-192x192.png">
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Manrope:wght@400;500;600;700;800&family=Fraunces:opsz,wght@9..144,500;9..144,600;9..144,700&display=swap" rel="stylesheet" media="print" onload="this.media='all'">
    <noscript><link href="https://fonts.googleapis.com/css2?family=Manrope:wght@400;500;600;700;800&family=Fraunces:opsz,wght@9..144,500;9..144,600;9..144,700&display=swap" rel="stylesheet"></noscript>
    <link rel="stylesheet" media="print" onload="this.media='all'" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.1/css/all.min.css">
    <noscript><link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.1/css/all.min.css"></noscript>
    <link rel="stylesheet" href="assets/css/style.css?v=20261213">
    <link rel="stylesheet" href="assets/css/inline-edit.css?v=20261124hallmark1">
    <?php if (($page ?? '') === 'home'): ?>
        <link rel="stylesheet" href="assets/css/home.css?v=20261213">
    <?php endif; ?>
    <?php if (($page ?? '') === 'shoppinglist'): ?>
        <link rel="stylesheet" href="assets/css/shoppinglist.css?v=20261127">
    <?php endif; ?>
    <?php if (($page ?? '') === 'food'): ?>
        <link rel="stylesheet" href="assets/css/food.css?v=20261127">
    <?php endif; ?>
    <?php if (($page ?? '') === 'routine'): ?>
        <link rel="stylesheet" href="assets/css/routine.css?v=20261127">
        <script defer src="assets/js/routine.js?v=20261127"></script>
    <?php endif; ?>
    <link rel="stylesheet" href="assets/css/workspace.css?v=20261209">
    <script src="assets/js/security.js?v=20260907b"></script>
    <script src="assets/js/ux-boost.js?v=20261125"></script>
    <script src="assets/js/optimistic-ui.js?v=20261011softnav1"></script>
    <script src="assets/js/soft-nav.js?v=20261213"></script>
</head>

<body data-page="<?php echo htmlspecialchars($page ?? '', ENT_QUOTES, 'UTF-8'); ?>" data-tool="<?php echo htmlspecialchars($bodyDataTool ?? '', ENT_QUOTES, 'UTF-8'); ?>">
    <a class="skip-link" href="#mainContent">跳至主要內容</a>
    <div class="container">
