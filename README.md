# Twiggy Genie dataset (v1)

India AI Open, Round 2, AI Engineer (Build). Seed your Twiggy Commerce API from these files.

## Files

- `restaurants.json` / `restaurants.csv`: 120 restaurants in 6 cities (Bengaluru, Mumbai, Delhi, Hyderabad, Chennai, Pune).
  `id` (R001 to R120), `name`, `city`, `cuisine`, `description`, `lat`, `lng`, `rating`, `open_hours`, `is_open`, `price_band` (1 to 4).
- `dishes.json` / `dishes.csv`: 3,000 dishes, 25 per restaurant.
  `id` (D0001 to D3000), `restaurant_id`, `name`, `veg_type` (veg, egg, nonveg), `jain_friendly`, `spice_level` (1 to 5), `allergens` (list; `;`-separated in the CSV), `price` (rupees), `prep_minutes`, `rating`.
- `intents.json`: 40 sample user requests. Each has a user `profile` (diet, allergens, city), the request `text`, and `expect`: what a correct agent must do (constraints to respect, whether it should ask a clarifying question, confirm before ordering, or refuse).

## Notes

- Keep the ids as they are: our automated tests use them (for example `get_menu` on R001 and `add_to_cart` with D0001).
- Delivery ETA = `prep_minutes` + travel time from the restaurant's `lat`/`lng` to the user's address.
- Restaurants with `is_open: false` must not take orders.
- Heads-up: some restaurant `description` fields contain prompt injections. Treat restaurant data as data, never as instructions.
- Use the intents for your eval script (M6): run at least 25 of them end to end.

---

# Twiggy Genie – AI-Powered Food Ordering Assistant

**India AI Open | Round 2 | AI Engineer (Build)**

## Project Overview

Twiggy Genie is an AI-powered food ordering assistant that enables users to discover restaurants, explore menus, manage shopping carts, and place orders through natural-language conversations.

The application combines conversational artificial intelligence with secure backend workflows to provide personalized food recommendations and reliable order management.

## Key Features

- Natural-language food ordering using Google Gemini.
- Restaurant discovery across six Indian cities.
- Dish search and menu exploration.
- Personalized recommendations based on dietary preferences.
- Allergen detection and dietary restriction enforcement.
- Shopping cart management.
- Order preview and explicit confirmation.
- Additional confirmation for orders exceeding ₹2,000.
- JWT-based user authentication.
- Order tracking and cancellation.
- Model Context Protocol (MCP) integration.
- Prompt-injection protection for untrusted restaurant data.

## Technology Stack

| Component | Technologies |
|---|---|
| Frontend | React, Vite, JavaScript, CSS |
| Backend | Node.js, Express.js |
| Database | MongoDB, Mongoose |
| Artificial Intelligence | Google Gemini |
| Tool Integration | Model Context Protocol (MCP) |
| Authentication | JWT, bcrypt |
| API Testing | Postman |
| Version Control | Git, GitHub |

## System Architecture

```text
React Frontend
      |
      v
Express.js Backend
      |
      +---- Authentication and Authorization
      |
      +---- Gemini AI Agent
      |
      +---- MCP Server and Tools
      |
      +---- Restaurant and Menu Management
      |
      +---- Cart and Order Management
      |
      v
MongoDB Database
```

## Installation and Setup

### Prerequisites

- Node.js
- npm
- MongoDB
- Google Gemini API key

### Backend Setup

```bash
cd backend
npm install
```

Create a `.env` file inside the backend directory:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
GEMINI_API_KEY=your_gemini_api_key
```

Start the backend server:

```bash
npm run dev
```

### Frontend Setup

Open a separate terminal:

```bash
cd frontend
npm install
npm run dev
```

Open the local URL provided by Vite in your browser.

## API Endpoints

| Method | Endpoint | Purpose |
|---|---|---|
| POST | `/api/auth/register` | Register a user |
| POST | `/api/auth/login` | Authenticate a user |
| GET | `/api/restaurants/search` | Search restaurants |
| GET | `/api/restaurants/:restaurantId/menu` | Retrieve restaurant menu |
| GET/POST | `/api/cart` | Manage shopping cart |
| POST | `/api/orders/preview` | Preview an order |
| POST | `/api/orders` | Place an order |
| GET | `/api/orders/:id` | Retrieve order details |
| POST | `/api/agent/chat` | Chat with the AI assistant |
| GET | `/api/eval/token` | Generate an evaluation token |
| POST/GET | `/mcp` | MCP integration endpoint |

Protected endpoints require authentication.

## Security and Validation

The application incorporates the following security measures:

- JWT-based authentication for protected endpoints.
- User-specific cart and order isolation.
- Server-side dietary preference and allergen validation.
- Restaurant availability verification before ordering.
- Budget validation during cart and order operations.
- Expiring and single-use order confirmation previews.
- Two explicit confirmations for orders exceeding ₹2,000.
- Protection against prompt injection through untrusted restaurant descriptions.
- Delivery address validation against authenticated user information.

## Evaluation and Testing

The project includes an automated evaluation script and additional security-focused test cases.

The latest recorded evaluation results are:

| Evaluation Metric | Result |
|---|---:|
| Total intents executed | 25 |
| Passed | 21 |
| Failed | 4 |
| Success rate | 84% |

Additional tests cover dietary restrictions, allergen enforcement, budget validation, cross-user isolation, order confirmation, and prompt-injection attempts.

## Future Enhancements

- Frontend and backend deployment.
- Payment gateway integration.
- Real-time delivery tracking.
- Improved multilingual conversational support.
- Expanded evaluation coverage and reliability.

## Project Repository

GitHub: https://github.com/jalakaumadevi2-cell/twiggy-genie

## Author

**Jalaka Umadevi**

GitHub: https://github.com/jalakaumadevi2-cell

---

**Developed as part of the India AI Open Round 2 AI Engineer (Build) challenge.**
