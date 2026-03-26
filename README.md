# Express Middleware Server

Навчальний Express-проєкт для практики middleware: логування, перевірка авторизації, валідація тіла запиту та контроль доступу за роллю.

## Вимоги

- Node.js 18+
- npm

## Встановлення та запуск

```bash
npm install
npm start
```

Сервер запускається на `http://localhost:3000`.

## Middleware у проєкті

- `logRequests` - логує час, HTTP-метод і URL запиту.
- `basicAuth` - перевіряє наявність заголовка `Authorization` для роутів `/users`.
- `validateUserInput` - вимагає поля `username` і `password` у `req.body`.
- `checkArticleAccess` - дозволяє доступ до `/articles` лише з заголовком `role: admin`.

## Роути

### Root

- `GET /` - повертає тестову відповідь root-роута.

### Users (потрібен заголовок `Authorization`)

- `GET /users`
- `POST /users` (потрібні `username` і `password` у JSON body)
- `GET /users/:userId`
- `PUT /users/:userId` (потрібні `username` і `password` у JSON body)
- `DELETE /users/:userId`

### Articles (потрібен заголовок `role: admin`)

- `GET /articles`
- `POST /articles`
- `GET /articles/:articleId`
- `PUT /articles/:articleId`
- `DELETE /articles/:articleId`