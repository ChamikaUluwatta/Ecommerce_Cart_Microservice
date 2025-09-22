# E-commerce Cart Microservice Platform ( NestJs | PostgresSQL | gRPC | Typeorm )

A modern, scalable e-commerce platform built with a microservices architecture, showcasing best practices in distributed systems design.


## Project Overview

This project demonstrates a complete e-commerce platform architecture with a focus on cart functionality, implemented using a microservices approach. The system is designed with scalability, maintainability, and performance in mind, making it suitable for high-traffic e-commerce applications.

### Key Features

- **Microservice Architecture**: Separation of concerns with dedicated services for products, cart, and user management
- **Inter-Service Communication**: gRPC for efficient, type-safe service-to-service communication
- **API Gateway**: Unified REST API entry point for frontend clients
- **Modern Frontend**: React-based UI with responsive design using TailwindCSS
- **Containerization**: Docker setup for consistent development and deployment environments
- **Database Independence**: Each microservice manages its own data store

## Architecture

The system follows a microservices architecture with the following components:

### Backend Services

1. **API Gateway**: Entry point for all client requests, routing to appropriate microservices
   - Technologies: NestJS, gRPC client
   - Handles RESTful API requests and translates them to gRPC calls

2. **Product Service**: Manages product catalog and inventory
   - Technologies: NestJS, TypeORM, PostgreSQL, gRPC
   - Handles product CRUD operations, inventory management

3. **Cart Service**: Manages shopping cart functionality
   - Technologies: NestJS, TypeORM, PostgreSQL, gRPC
   - Handles cart operations, item management, and communicates with product service

4. **User Service**: Manages user accounts and authentication
   - Technologies: NestJS, TypeORM, PostgreSQL, gRPC
   - Handles user registration, authentication, and profile management


### Communication

- **Service-to-Service**: gRPC with Protocol Buffers
- **Client-to-Gateway**: RESTful HTTP APIs


## Getting Started

### Prerequisites

- Docker and Docker Compose
- Node.js (for local development)
- pnpm (package manager)

### Running the Application

1. **Clone the repository**
   ```bash
   git clone https://github.com/yourusername/ecommerce_cart_microservice.git
   cd ecommerce_cart_microservice
   ```

2. **Start the microservices**
   ```bash
   cd microservice
   docker-compose up -d
   ```

3. **Start the frontend (development mode)**
   ```bash
   cd Frontend
   pnpm install
   pnpm dev
   ```

4. **Access the application**
   - Frontend: http://localhost:3001
   - API Gateway: http://localhost:3000



### Protocol Buffers (Proto Files)

The system uses Protocol Buffers for defining service contracts:

- `product.proto`: Defines product-related messages and services
- `cart.proto`: Defines cart-related messages and services
- `user.proto`: Defines user-related messages and services

### Database Schema

Each microservice maintains its own database with schemas specific to its domain:

- **Product Service**: Products, categories, inventory
- **Cart Service**: Carts, cart items, pricing
- **User Service**: Users, authentication, profiles

### API Gateway Routing

The API Gateway routes client requests to the appropriate microservice:

- `/products/*`: Routes to Product Service
- `/cart/*`: Routes to Cart Service 
- `/users/*`: Routes to User Service

