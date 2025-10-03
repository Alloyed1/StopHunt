# 🚀 Локальный запуск StopHunt

## Быстрый старт

### 1. Установка зависимостей

```bash
# PHP зависимости
composer install

# Node.js зависимости  
npm install
```

### 2. Настройка окружения

Создайте файл `.env` в корне проекта:

```env
APP_NAME=StopHunt
APP_ENV=local
APP_KEY=
APP_DEBUG=true
APP_URL=http://localhost:8000

LOG_CHANNEL=stack
LOG_LEVEL=debug

DB_CONNECTION=mysql
DB_HOST=127.0.0.1
DB_PORT=3306
DB_DATABASE=stophunt
DB_USERNAME=root
DB_PASSWORD=

CACHE_DRIVER=file
SESSION_DRIVER=file
QUEUE_CONNECTION=sync

MAIL_MAILER=log
```

### 3. Генерация ключа

```bash
php artisan key:generate
```

### 4. База данных

```bash
# Создайте базу данных в MySQL
# CREATE DATABASE stophunt;

# Запустите миграции
php artisan migrate
```

### 5. Запуск

**Терминал 1:**
```bash
php artisan serve
```

**Терминал 2:**
```bash
npm run dev
```

### 6. Открыть в браузере

```
http://localhost:8000
```

## Альтернативный способ (без Vite)

Если есть проблемы с Vite, можно собрать статически:

```bash
npm run build
php artisan serve
```

## Минимальные требования

- PHP 8.0+
- MySQL
- Node.js 16+
- Composer

## Проверка работы

1. Откройте http://localhost:8000
2. Должен загрузиться график
3. В логах справа должны появиться сигналы DP Long Model

Готово! 🎉


