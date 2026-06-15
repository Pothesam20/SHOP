# ShopEZ Backend (MERN)

## Tech
- Node.js / Express
- MongoDB (Mongoose)
- JWT auth

## Setup
```bash
cd backend
cp .env.example .env
```
Update `MONGODB_URI` and `JWT_SECRET`.

### Stocks online source
Set:
- `STOCKS_API_URL` (required): base URL of your online stock source. The backend will append/update query param `symbols`.
- `STOCKS_API_KEY` (optional): sent as `Authorization: Bearer <STOCKS_API_KEY>`


## Install
```bash
npm install
```

## Run
```bash
npm run dev
```

## API
- `GET /health`
- `POST /api/auth/register` (body: `{ email, password }`)
- `POST /api/auth/login` (body: `{ email, password }`)
- `GET /api/auth/me` (Authorization: `Bearer <token>`)
- `GET /api/stocks` (Authorization required)

