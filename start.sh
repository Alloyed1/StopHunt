#!/bin/bash

echo "🚀 Запуск StopHunt локально..."

echo ""
echo "📦 Установка зависимостей..."
composer install
npm install

echo ""
echo "🔑 Генерация ключа приложения..."
php artisan key:generate

echo ""
echo "🗄️ Запуск миграций..."
php artisan migrate

echo ""
echo "🌐 Запуск серверов..."
echo ""
echo "Откройте два терминала и выполните:"
echo ""
echo "Терминал 1: php artisan serve"
echo "Терминал 2: npm run dev"
echo ""
echo "Затем откройте: http://localhost:8000"
echo ""


