<?php
declare(strict_types=1);

/**
 * Goo Basreng — Front Controller & Session Router
 * File: index.php
 */

session_start();

require_once __DIR__ . '/data/store.php';
require_once __DIR__ . '/components/logo.php';
require_once __DIR__ . '/components/product-card.php';
require_once __DIR__ . '/views/auth.php';
require_once __DIR__ . '/views/home.php';
require_once __DIR__ . '/views/detail.php';
require_once __DIR__ . '/views/cart.php';
require_once __DIR__ . '/views/checkout.php';
require_once __DIR__ . '/views/tracking.php';

if (!isset($_SESSION['cart'])) {
    $_SESSION['cart'] = [
        [
            'id' => 'basreng-balado',
            'name' => 'basreng Balado',
            'subtitle' => 'Camilan Gurih & Pedas',
            'price' => 10000,
            'size' => '14',
            'qty' => 2,
            'image' => 'assets/basreng-balado.jpg',
        ],
        [
            'id' => 'basreng-karamel',
            'name' => 'basreng Karamel',
            'subtitle' => 'Camilan Gurih & Pedas',
            'price' => 10000,
            'size' => '14',
            'qty' => 1,
            'image' => 'assets/basreng-karamel.jpg',
        ],
    ];
}

if (!isset($_SESSION['address'])) {
    $_SESSION['address'] = 'JLN. SAMRATAULANGI III, KOTA KUPANG';
}

if (!isset($_SESSION['messages'])) {
    $_SESSION['messages'] = [
        ['sender' => 'me', 'time' => '8:10 pm', 'text' => 'Are you coming?'],
        ['sender' => 'courier', 'time' => '8:11 pm', 'text' => 'Hay, Congratulation for order'],
        ['sender' => 'me', 'time' => '8:11 pm', 'text' => 'Hey Where are you now?'],
        ['sender' => 'courier', 'time' => '8:12 pm', 'text' => 'I’m Coming , just wait ...'],
    ];
}

$action = $_GET['action'] ?? '';
if ($_SERVER['REQUEST_METHOD'] === 'POST' && $action !== '') {
    if ($action === 'add_to_cart') {
        $pid = $_POST['product_id'] ?? '';
        $size = $_POST['size'] ?? '15';
        $qty = max(1, (int)($_POST['qty'] ?? 1));
        foreach ($products as $p) {
            if ($p['id'] === $pid) {
                $_SESSION['cart'][] = [
                    'id' => $p['id'],
                    'name' => $p['name'],
                    'subtitle' => $p['subtitle'],
                    'price' => $p['price'],
                    'size' => $size,
                    'qty' => $qty,
                    'image' => $p['image'],
                ];
                break;
            }
        }
        header('Location: ?page=cart');
        exit;
    }

    if ($action === 'remove_item') {
        $idx = (int)($_POST['index'] ?? -1);
        if (isset($_SESSION['cart'][$idx])) {
            array_splice($_SESSION['cart'], $idx, 1);
        }
        header('Location: ?page=cart');
        exit;
    }

    if ($action === 'login') {
        header('Location: ?page=verify');
        exit;
    }

    if ($action === 'signup' || $action === 'verify') {
        header('Location: ?page=location');
        exit;
    }

    if ($action === 'place_order') {
        $_SESSION['address'] = trim($_POST['address'] ?? $_SESSION['address']);
        header('Location: ?page=payment');
        exit;
    }

    if ($action === 'save_card') {
        $num = preg_replace('/\D/', '', $_POST['number'] ?? '436');
        $_SESSION['saved_card'] = substr($num, -3) ?: '436';
        header('Location: ?page=success');
        exit;
    }

    if ($action === 'send_message') {
        $msg = trim($_POST['message'] ?? '');
        if ($msg !== '') {
            $_SESSION['messages'][] = ['sender' => 'me', 'time' => date('g:i a'), 'text' => $msg];
        }
        header('Location: ?page=chat');
        exit;
    }
}

$page = $_GET['page'] ?? 'home';
$cartCount = array_sum(array_column($_SESSION['cart'], 'qty'));
$cartTotal = 0;
foreach ($_SESSION['cart'] as $c) {
    $cartTotal += $c['price'] * $c['qty'];
}

$bodyHtml = match ($page) {
    'splash' => renderSplashView(),
    'onboarding' => renderOnboardingView(),
    'login' => renderLoginView(),
    'signup' => renderSignupView(),
    'verify' => renderVerifyView(),
    'location' => renderLocationView(),
    'detail' => (function () use ($products) {
        $id = $_GET['id'] ?? 'basreng-balado';
        $size = $_GET['size'] ?? '15';
        $selected = $products[0];
        foreach ($products as $p) {
            if ($p['id'] === $id) {
                $selected = $p;
                break;
            }
        }
        return renderDetailView($selected, $size);
    })(),
    'cart' => renderCartView($_SESSION['cart'], $_SESSION['address']),
    'payment' => renderPaymentView($cartTotal, $_GET['method'] ?? 'mastercard', $_SESSION['saved_card'] ?? ''),
    'add-card' => renderAddCardView(),
    'success' => renderSuccessView(),
    'track' => renderTrackOrderView(),
    'chat' => renderChatView($_SESSION['messages']),
    'call' => renderCallView(),
    'orders' => renderOrdersView($defaultOrders, $_GET['tab'] ?? 'history'),
    default => renderHomeView($products, $categories, $_GET['cat'] ?? 'all', $_GET['q'] ?? '', $cartCount),
};
?>
<!doctype html>
<html lang="id">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Goo Basreng — Food Ordering App</title>
  <link rel="stylesheet" href="styles.css">
</head>
<body>
  <?= $bodyHtml ?>
</body>
</html>
