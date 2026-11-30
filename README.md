# DB Docker Travel Equipment

Учебный проект по работе с базами данных и Docker.

## О проекте

Приложение предназначено для учета туристического снаряжения. Серверная часть написана на Node.js и использует PostgreSQL для хранения данных. Node.js и PostgreSQL запускаются вместе через Docker Compose.

## Технологии

- Node.js
- Express
- PostgreSQL
- Sequelize
- Docker
- Docker Compose

## Запуск

1. Установите Docker Desktop и дождитесь состояния Engine running.
2. Скопируйте `.env.example` в `.env` и задайте локальный пароль базы данных.
3. В корне проекта выполните `docker compose up --build -d`.
4. Откройте `http://localhost:6868`.

## Структура

- `app/` — сервер Node.js, настройки Sequelize и модель `equipment`.
- `docker-compose.yml` — сервисы приложения и PostgreSQL.
- `.env.example` — образец локальных переменных окружения.
