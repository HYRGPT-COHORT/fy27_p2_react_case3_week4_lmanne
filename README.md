# PinkCart Online Shopping Application

## Candidate Information

Name: Lahari Manne

## Project Overview

PinkCart is a React frontend for an online shopping application. Users can register, log in, browse and search products, view product details, manage their cart, complete checkout, and view order history.

## Features

- User registration and login
- Product browsing and search
- Product details
- Shopping cart management
- Checkout
- Order history
- Product images
- Responsive Bootstrap interface

## Technology Stack

- React
- JavaScript
- Axios
- Bootstrap
- React Router
- ASP.NET Core Web API
- SQL Server

## Setup Instructions

1. Clone this repository.
2. Run `npm install`.
3. Create a `.env` file in the project root.
4. Add `REACT_APP_API_URL=http://localhost:5234/api` to `.env`.
5. Start the ASP.NET Core Web API.
6. Run `npm start`.
7. Open `http://localhost:3000`.

## Assumptions

- The API runs at `http://localhost:5234`.
- Product data exists in the SQL Server database.
- Users must log in before accessing the cart and order history.

## Known Limitations

- Login information is stored in localStorage.
- JWT authentication is not implemented.
- Product administration is outside the user module.