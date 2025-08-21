# 🛒 E-Store -- Angular + Node.js E-Commerce Application

## 📌 Overview

E-Store is a full-stack e-commerce web application built with
**Angular** (frontend) and **Node.js + Express** (backend).\
It provides a modern online shopping experience, including product
browsing, cart management, secure user authentication, and order
handling.

⚡ Originally created by
[**ibrahimalsamarrae**](https://github.com/ibrahimalsamarrae).\
I sincerely appreciate his effort and contribution to this project. I am
continuing its development and enhancements. 🙏

------------------------------------------------------------------------

## ✨ Features

### Frontend (Angular)

-   🖥️ Responsive Angular UI\
-   🔍 Product browsing and search\
-   🛒 Add to cart, update, checkout\
-   👤 User authentication (login/register)\
-   📦 Customer order history

### Backend (Node.js + Express)

-   🔐 JWT-based authentication & authorization\
-   🗄️ RESTful APIs for users, products, and orders\
-   💾 MongoDB with Mongoose ORM\
-   🛠️ Admin CRUD operations (products, users, orders)\
-   📑 Secure password hashing with bcrypt

### Postman Collection

-   Backend APIs are documented in a **Postman Collection**.\
-   Import the JSON file from `/postman/estore-collection.json` into
    Postman to test APIs quickly.\
-   Includes **Auth**, **Products**, **Orders**, and **Users**
    endpoints.

------------------------------------------------------------------------

## 🛠️ Tech Stack

-   **Frontend:** Angular, TypeScript, HTML5, SCSS\
-   **Backend:** Node.js, Express.js\
-   **Database:** MongoDB (Mongoose)\
-   **Auth:** JWT (JSON Web Token), bcrypt\
-   **Other Tools:** Git, npm, Postman

------------------------------------------------------------------------

## 🚀 Getting Started

### 1. Clone the Repository

``` bash
git clone https://github.com/<your-username>/<your-repo>.git
cd <your-repo>
```

### 2. Backend Setup

``` bash
cd backend
npm install
npm start
```

Runs the backend server at `http://localhost:5000`.

### 3. Frontend Setup

``` bash
cd frontend
npm install
ng serve
```

Runs the Angular app at `http://localhost:4200`.

------------------------------------------------------------------------

## ⚙️ Environment Variables

Create a `.env` file inside the **backend** folder with:

``` env
PORT=5000
MONGO_URI=mongodb://localhost:27017/estore
JWT_SECRET=yourSecretKey
```

------------------------------------------------------------------------

## 📷 Screenshots (Optional)

*(Add screenshots of the app's UI here if available)*

------------------------------------------------------------------------

## 🤝 Contributing

Pull requests are welcome. For major changes, please open an issue first
to discuss what you would like to change.

------------------------------------------------------------------------

## 🙏 Acknowledgments

-   Original creator:
    [**ibrahimalsamarrae**](https://github.com/ibrahimalsamarrae)\
-   Angular & Node.js communities for providing amazing resources and
    tools.\
-   Postman for making API testing seamless.

------------------------------------------------------------------------
