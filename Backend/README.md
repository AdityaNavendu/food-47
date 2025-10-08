# Backend setup

Create a `.env` file in `Backend/`:

```
MONGO_URI=your-mongodb-uri
PORT=5000
```

Install and run:

```
npm install
npm run dev
```

API routes:
- POST `/api/food/add` form-data: name, price, description, category, image(file)
- GET `/api/food/list`
- DELETE `/api/food/remove/:id`

