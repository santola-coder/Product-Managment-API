# 🛒 Product CRUD API (Express + MySQL + Image Upload)

A simple and clean RESTful API for managing products with image upload functionality using **Node.js, Express, MySQL2, and Multer**.

---

# 🚀 Features

* ✅ Create product with image upload
* ✅ Get all products
* ✅ Get single product by ID
* ✅ Update product (with image replacement)
* ✅ Delete product (removes images files) 
* ✅ Clean architecture (Controller → Service → Model)

---

# 🧱 Tech Stack

* Node.js
* Express.js
* MySQL (mysql2)
* Multer (file upload)
* REST API

---

# 📁 Project Structure

```
project/

│
├── config/
│   └── db.js
├── models/
│   └── productModel.js
├── services/
│   └── productService.js
├── controllers/
│   └── productController.js
├── routes/
│   └── productRoutes.js
├── middleware/
│   └── upload.js
├── uploads/
├── app.js

```

---

# ⚙️ Installation

### 1. Clone the repository

```bash
git clone https://github.com/santola-coder/Product-Managment-API
cd Product-Mangement-API

```

---

### 2. Install dependencies

```bash
npm install
```

---

### 3. Setup environment variables

Create `.env` file:

```
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=
DB_NAME=products_db
PORT=3000
```

---

### 4. Run the server

```bash
npm start
```

Server will run at:

```
http://localhost:3000
```

---

# 🗄️ Database Setup

```sql
CREATE DATABASE products_db;
USE products_db;

CREATE TABLE products (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    category VARCHAR(100),
    description TEXT,
    image VARCHAR(255)
);
```

---

# 📡 API Endpoints

## ➕ Create Product

```
POST /api/products
```

**Body (form-data):**

* name
* category
* description
* image (file)

---

## 📄 Get All Products

```
GET /api/products
```

---

## 🔍 Get Product by ID

```
GET /api/products/:id
```

---

## ✏️ Update Product

```
PUT /api/products/:id
```

**Body (form-data):**

* name
* category
* description
* image (optional)

---

## ❌ Delete Product

```
DELETE /api/products/:id

```

---

# 🖼️ Image Access

Uploaded images are stored in:

```
/uploads
```

Access image via:

```
http://localhost:3000/uploads/<filename>
```

---

# 🧠 Architecture

```
Route → Controller → Service → Model → Database
                          ↓
                        File System (images)
```

---

# ⚠️ Notes

* Only image files (jpg, png) are allowed
* Old image is deleted when updating
* Image is deleted when product is removed

---

# 🔥 Future Improvements

* Add validation (Joi / express-validator)
* Add authentication (JWT)
* Use Cloudinary or AWS S3 for image storage
* Add pagination & filtering
* Add global error handling

---

# 👨‍💻 Author

Your Name
GitHub: https://github.com/santola-coder

---
