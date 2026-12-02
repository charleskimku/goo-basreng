<?php
declare(strict_types=1);

/**
 * Goo Basreng — Store Catalog & Initial State
 * File: data/store.php
 */

function formatRupiah(int $amount): string {
    return 'Rp. ' . number_format($amount, 0, ',', '.');
}

$categories = [
    ['id' => 'all', 'label' => 'All', 'icon' => 'flame'],
    ['id' => 'pedas', 'label' => 'basreng pedas', 'image' => 'assets/basreng-original.jpg'],
    ['id' => 'manis', 'label' => 'basreng manis', 'image' => 'assets/basreng-karamel.jpg'],
];

$products = [
    [
        'id' => 'basreng-original',
        'name' => 'Basreng',
        'detail_title' => 'basreng original',
        'subtitle' => 'Camilan Gurih & Pedas',
        'tag' => 'Basreng Rasa Original',
        'category' => 'pedas',
        'price' => 10000,
        'rating' => '4.7',
        'eta' => '20 min',
        'delivery' => 'free',
        'image' => 'assets/basreng-original.jpg',
    ],
    [
        'id' => 'basreng-coklat',
        'name' => 'Basreng Coklat',
        'detail_title' => 'basreng coklat',
        'subtitle' => 'Camilan Gurih & Manis',
        'tag' => 'Basreng Rasa Manis',
        'category' => 'manis',
        'price' => 10000,
        'rating' => '4.8',
        'eta' => '20 min',
        'delivery' => 'free',
        'image' => 'assets/basreng-coklat.jpg',
    ],
    [
        'id' => 'basreng-karamel',
        'name' => 'Basreng Karamel',
        'detail_title' => 'basreng karamel',
        'subtitle' => 'Camilan Gurih & Manis',
        'tag' => 'Basreng Rasa Manis',
        'category' => 'manis',
        'price' => 10000,
        'rating' => '4.7',
        'eta' => '20 min',
        'delivery' => 'free',
        'image' => 'assets/basreng-karamel.jpg',
    ],
    [
        'id' => 'basreng-balado',
        'name' => 'Basreng Balado',
        'detail_title' => 'basreng rasa balado',
        'subtitle' => 'Camilan Gurih & Pedas',
        'tag' => 'Basreng Rasa Pedas',
        'category' => 'pedas',
        'price' => 10000,
        'rating' => '4.7',
        'eta' => '20 min',
        'delivery' => 'free',
        'image' => 'assets/basreng-balado.jpg',
    ],
];

$defaultOrders = [
    [
        'id' => '#162432',
        'category' => 'Food',
        'status' => 'Completed',
        'title' => 'basreng original',
        'price' => 30000,
        'date' => '29 JAN, 12:30',
        'items_label' => '3 Items',
        'image' => 'assets/basreng-original.jpg',
    ],
    [
        'id' => '#162433',
        'category' => 'Food',
        'status' => 'Ongoing',
        'title' => 'basreng Balado',
        'price' => 30000,
        'date' => '29 JAN, 12:30',
        'items_label' => '2 Items',
        'image' => 'assets/basreng-balado.jpg',
    ],
    [
        'id' => '#162434',
        'category' => 'Food',
        'status' => 'Canceled',
        'title' => 'basreng karamel',
        'price' => 30000,
        'date' => '29 JAN, 12:30',
        'items_label' => '1 Item',
        'image' => 'assets/basreng-karamel.jpg',
    ],
];
