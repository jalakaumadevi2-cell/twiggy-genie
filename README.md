# Twiggy Genie – AI-Powered Food Ordering Assistant

**India AI Open | Round 2 | AI Engineer (Build)**

## 1. Project Overview

Twiggy Genie is an AI-powered food ordering assistant that enables users to discover restaurants, explore menus, manage shopping carts, and place orders through natural-language conversations.

The application combines Google Gemini AI with structured backend workflows to provide personalized food recommendations and reliable order management.

## 2. Dataset Information

The project uses the Twiggy Genie dataset (v1).

- **restaurants.json / restaurants.csv:** 120 restaurants across six Indian cities: Bengaluru, Mumbai, Delhi, Hyderabad, Chennai and Pune.
- **dishes.json / dishes.csv:** 3,000 dishes, with 25 dishes per restaurant.
- **intents.json:** 40 sample user requests containing user profiles, request text and expected agent behavior.

Restaurant and dish IDs are preserved for automated evaluation.

Restaurant descriptions are treated as untrusted data to protect against prompt injection.

## 3. Key Features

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

## 4. Technology Stack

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
| Frontend Deployment | Vercel |
| Backend Deployment | Render |

## 5. System Architecture

```text
React Frontend (Vercel)
         |
         v
Express.js Backend (Render)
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
MongoDB Atlas
```

### Main Components

**Frontend**
- React and Vite.
- User registration and login.
- Conversational AI interface.
- Restaurant, menu and cart interactions.

**Backend**
- Node.js and Express.js.
- REST API endpoints.
- JWT authentication.
- Gemini AI integration.
- MCP server and tool execution.
- Business logic and validation.

**AI Integration**
- Gemini processes natural-language requests.
- MCP connects the AI agent with backend tools.
- Tool execution supports restaurant search and cart/order workflows.

**Database**
- MongoDB with Mongoose.
- Stores application data for users, restaurants, dishes, carts and orders.

## 6. Installation and Setup

### Prerequisites

- Node.js and npm.
- MongoDB.
- Google Gemini API key.

### Clone the Repository

```bash
git clone https://github.com/jalakaumadevi2-cell/twiggy-genie.git
cd twiggy-genie
```

### Backend Setup

```bash
cd backend
npm install
```

Create your local `.env` file using the provided example:

```bash
copy .env.example .env
```

Configure your own credentials in `backend/.env`:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
GEMINI_API_KEY=your_gemini_api_key
GEMINI_MODEL=your_gemini_model
```

Start the backend:

```bash
npm run dev
```

### Frontend Setup

Open another terminal:

```bash
cd frontend
npm install
npm run dev
```

Open the local URL provided by Vite.

The deployed frontend communicates with the deployed backend.

## 7. API Endpoints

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

## 8. Security and Validation

The application incorporates:

- JWT-based authentication for protected endpoints.
- Password hashing using bcrypt.
- User-specific cart and order isolation.
- Server-side dietary preference and allergen validation.
- Restaurant availability verification before ordering.
- Budget validation during cart and order operations.
- Order confirmation workflows.
- Additional confirmation for orders exceeding ₹2,000.
- Protection against prompt injection through untrusted restaurant descriptions.

## 9. Evaluation and Testing

The project includes an automated evaluation script using the supplied intents dataset.

### Evaluation Results

| Metric | Result |
|---|---:|
| Total intents executed | 25 |
| Passed | 21 |
| Failed | 4 |
| Success rate | 84% |

Additional tests cover dietary restrictions, allergen enforcement, budget validation, cross-user isolation, order confirmation and prompt-injection attempts.

## 10. Feature Status

| Feature | Status |
|---|---|
| User registration and login | Implemented |
| Restaurant and dish search | Implemented |
| AI conversational assistant | Implemented |
| MCP integration | Implemented |
| Cart management | Implemented |
| Order preview and confirmation | Implemented |
| Dietary and allergen validation | Implemented |
| Frontend deployment | Deployed on Vercel |
| Backend deployment | Deployed on Render |
| Automated evaluation | 25 intents tested; 21 passed |

## 11. AI Usage Log

- Google Gemini is used for natural-language understanding and conversational responses.
- MCP provides structured tool integration between the AI agent and backend functionality.
- AI assists with restaurant discovery, dish selection and food-ordering conversations.
- Backend validation handles critical business rules, authentication and order confirmation.
- Restaurant descriptions and external data are treated as untrusted input to reduce prompt-injection risks.
- AI-generated outputs and tool actions are validated through application logic.

## 12. Future Enhancements

- Payment gateway integration.
- Real-time delivery tracking.
- Improved multilingual conversational support.
- Expanded evaluation coverage and reliability.

## 13. Deployment Links

**GitHub Repository:**  
https://github.com/jalakaumadevi2-cell/twiggy-genie

**Backend:**  
https://twiggy-genie-fbav.onrender.com

**Frontend:**  
Use the Production Domain displayed in your Vercel project dashboard.

## 14. Test Login Credentials

Test login credentials are not published in this repository. Use a dedicated test account created through the registration flow when testing the application.

## 15. Author

**Jalaka Umadevi**

GitHub: https://github.com/jalakaumadevi2-cell

---

**Developed as part of the India AI Open Round 2 – AI Engineer (Build) challenge.**