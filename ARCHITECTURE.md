# Twiggy Genie — Architecture

## 1. System Overview

Twiggy Genie is an AI-powered food ordering assistant built using React, Node.js, Express, MongoDB, Google Gemini AI and Model Context Protocol (MCP).

The system allows users to discover restaurants, search dishes, manage carts and place orders through natural-language conversations.

## 2. Architecture Diagram

```mermaid
flowchart TD
    A[React + Vite Frontend] --> B[Express.js Backend]
    B --> C[JWT Authentication]
    B --> D[Gemini AI Agent]
    D --> E[MCP Server]
    E --> F[Restaurant Search Tools]
    E --> G[Cart Management Tools]
    E --> H[Order Management Tools]
    B --> I[Business Logic and Validation]
    I --> J[(MongoDB Database)]
    F --> J
    G --> J
    H --> J
```

## 3. Main Components

### Frontend
- React and Vite
- JavaScript and CSS
- User registration and login
- Conversational AI interface
- Restaurant and dish discovery
- Cart and order interaction

### Backend
- Node.js and Express.js
- REST API endpoints
- JWT authentication and authorization
- Gemini AI integration
- MCP server and tool execution
- Business logic and validation

### AI Integration
- Google Gemini processes natural-language requests.
- MCP connects the AI agent with backend tools.
- Tool execution supports restaurant search, cart operations and order workflows.
- Untrusted restaurant descriptions are treated as data, not instructions.

### Database
- MongoDB with Mongoose.
- Stores application data for users, restaurants, dishes, carts and orders.

## 4. Logical Data Model

The main logical entities are:

| Entity | Important information |
|---|---|
| User | Authentication and user profile |
| Restaurant | ID, name, city, cuisine, location, rating and availability |
| Dish | ID, restaurant ID, name, price, dietary type, allergens and preparation time |
| Cart | User-specific selected dishes and quantities |
| Order | User, items, total, delivery information and order status |

Restaurant and dish seed data are supplied through JSON and CSV datasets.

Relationships:
- A restaurant has multiple dishes.
- A user has an associated cart.
- A user can have multiple orders.
- An order contains selected dishes.

## 5. Important Workflows

### Restaurant Discovery
1. User sends a natural-language request.
2. Backend processes the request.
3. Gemini determines the appropriate action.
4. MCP tools retrieve matching restaurant or dish information.
5. Results are returned to the frontend.

### Cart Management
1. User selects a dish.
2. Backend validates the requested dish.
3. The authenticated user's cart is updated.
4. Updated cart details are returned.

### Order Placement
1. User requests an order.
2. Backend validates availability, dietary restrictions and budget.
3. An order preview is generated.
4. User explicitly confirms the order.
5. Backend processes the order and stores the result.

## 6. Security and Validation

- JWT-based authentication for protected endpoints.
- Password hashing using bcrypt.
- User-specific cart and order isolation.
- Server-side dietary and allergen validation.
- Restaurant availability checks.
- Budget validation.
- Explicit order confirmation.
- Additional confirmation for orders exceeding ₹2,000.
- Prompt-injection protection for untrusted restaurant descriptions.

## 7. Design Trade-offs

| Decision | Reason |
|---|---|
| React and Vite | Component-based frontend and fast development |
| Express.js | Lightweight REST API backend |
| MongoDB | Flexible document-oriented data storage |
| Gemini AI | Natural-language understanding and conversational interaction |
| MCP | Structured integration between AI and application tools |
| JWT | Stateless authentication for protected API requests |
| Server-side validation | Prevents relying only on AI responses for critical operations |

AI is used to interpret user requests, while important business rules and ordering validations are handled by the backend.

## 8. Deployment

- Frontend: Vercel
- Backend: Render
- Database: MongoDB Atlas
- Source control: GitHub

The frontend communicates with the deployed Express backend through HTTP API requests.

## 9. Conclusion

Twiggy Genie combines conversational AI with structured backend tools to create a food ordering experience. Its architecture separates frontend interaction, AI reasoning, backend business logic and database operations to support reliable and secure workflows.