# MyShop - Modern E-Commerce Platform

A complete full-stack e-commerce application built with **Spring Boot** (Java 17) backend and vanilla **HTML/CSS/JavaScript** frontend with Bootstrap 5.

---

## 📋 Project Structure

```
ecommerce/
├── pom.xml                                  # Maven configuration
├── src/
│   └── main/
│       ├── java/com/myshop/onlineshop/
│       │   ├── OnlineshopApplication.java   # Spring Boot main class
│       │   ├── controller/
│       │   │   └── ProductController.java   # REST API endpoints
│       │   ├── model/
│       │   │   └── Product.java             # Product model
│       │   └── service/
│       │       └── ProductService.java      # Business logic & dummy data
│       └── resources/
│           ├── application.properties       # Spring Boot configuration
│           └── static/
│               ├── index.html               # Main HTML page
│               ├── style.css                # Responsive styling
│               ├── app.js                   # Frontend logic
│               └── images/
│                   ├── banner.jpg
│                   ├── no-image.jpg
│                   ├── tv/ (1.jpg, 2.jpg, 3.jpg...)
│                   ├── tshirt/ (1.jpg, 2.jpg, 3.jpg...)
│                   ├── sofa/ (1.jpg, 2.jpg, 3.jpg...)
│                   └── jeans/ (1.jpg, 2.jpg, 3.jpg...)
```

---

## 🚀 Features

### Backend (Spring Boot)
- ✅ **REST API** - GET `/api/products/{category}`
- ✅ **In-Memory Database** - Dummy data for 4 categories (TV, T-Shirt, Sofa, Jeans)
- ✅ **CORS Enabled** - Cross-origin requests allowed
- ✅ **Health Check** - GET `/api/health` endpoint
- ✅ **Product Model** - id, name, price, imagePath, category

### Frontend
- ✅ **Modern Navbar** - With logo, menu, and live cart counter
- ✅ **Hero Banner** - Full-width banner with CTA buttons
- ✅ **Collection Cards** - 4 category cards with hover animations
- ✅ **Product Grid** - Responsive product display with filters
- ✅ **Shopping Cart** - Add to cart, order flow, success modal
- ✅ **Responsive Design** - Mobile-first, works on all devices
- ✅ **Bootstrap 5** - Professional UI components
- ✅ **Font Awesome Icons** - Beautiful icons throughout

---

## 🛠️ Tech Stack

| Layer | Technology |
|-------|-----------|
| **Backend** | Java 17, Spring Boot 3.2.0, Maven |
| **Frontend** | HTML5, CSS3, JavaScript (Vanilla) |
| **UI Framework** | Bootstrap 5.3.0 |
| **Icons** | Font Awesome 6.4.0 |
| **Server** | Embedded Tomcat (Port 8081) |
| **Data** | In-Memory (No Database) |

---

## 📦 Prerequisites

Before running the project, ensure you have:

1. **Java 17** installed
   ```bash
   java -version
   ```

2. **Maven** installed
   ```bash
   mvn -version
   ```

---

## 🎯 How to Run

### Step 1: Navigate to Project Directory
```bash
cd c:\Users\Lenovo\Desktop\ecommerce
```

### Step 2: Build the Project
```bash
mvn clean install
```

This will:
- Download all dependencies (Spring Boot, Lombok, etc.)
- Compile Java code
- Package the application

### Step 3: Run the Application
```bash
mvn spring-boot:run
```

Or manually run the JAR:
```bash
java -jar target/onlineshop-1.0.0.jar
```

### Step 4: Access the Application

Open your browser and navigate to:
```
http://localhost:8081/index.html
```

---

## 🎨 UI Sections

### 1. **Navbar**
- Logo: MyShop with icon
- Navigation: Home | Collections | Offers
- Cart button with live item count

### 2. **Hero Banner**
- Full-width background image
- Headline: "Shop Your Perfect Style"
- Subtitle: "Best products at best prices"
- CTA Buttons: Shop Now | Discover

### 3. **Collections**
- 4 category cards: TV, T-Shirt, Sofa, Jeans
- Click to load products from that category
- Hover animations

### 4. **Product Grid**
- Displays all products in responsive grid
- Filter buttons: All | Featured | Top Seller
- Each product shows:
  - Image (with fallback)
  - Name
  - Star rating
  - Price in INR
  - Add to Cart button
  - Order Now button

### 5. **Shopping Cart**
- Click cart icon to see items
- Add to Cart increases counter
- Shows notification on add

### 6. **Order Flow**
- Click "Order Now" to place order
- Shows success modal
- Button changes to "Ordered ✓"
- Cart resets after order

### 7. **Footer**
- Company info
- Quick links
- Newsletter subscription
- Copyright

---

## 📡 API Endpoints

### 1. Get Products by Category
```
GET /api/products/{category}
```
**Categories:** `tv`, `tshirt`, `sofa`, `jeans`

**Response:**
```json
[
  {
    "id": 1,
    "name": "Samsung 4K Smart TV 55\"",
    "price": 45999.0,
    "imagePath": "/images/tv/1.jpg",
    "category": "tv"
  }
]
```

### 2. Get All Categories
```
GET /api/categories
```

**Response:**
```json
["tv", "tshirt", "sofa", "jeans"]
```

### 3. Health Check
```
GET /api/health
```

**Response:**
```json
{
  "status": "UP",
  "message": "E-Commerce API is running!"
}
```

---

## 💾 Sample Data

Each category has **6 products** with realistic prices:

### TV Collection
- Samsung 4K Smart TV 55" - ₹45,999
- LG OLED TV 65" - ₹89,999
- Sony Bravia 4K 50" - ₹58,999
- Mi LED TV 43" - ₹24,999
- Panasonic 4K UHD TV 55" - ₹42,999
- TCL 4K Smart TV 55" - ₹32,999

### T-Shirt Collection
- Premium Cotton T-Shirt - ₹499
- Trendy Graphic T-Shirt - ₹599
- Casual Stripe T-Shirt - ₹549
- Fashion Print T-Shirt - ₹599
- Classic Solid T-Shirt - ₹449
- Premium Branded T-Shirt - ₹799

### Sofa Collection
- Modern L-Shaped Sofa - ₹35,999
- Luxury Leather Sofa - ₹62,999
- Comfortable 3-Seater Sofa - ₹28,999
- Contemporary Sofa Set - ₹45,999
- Fabric Sofa with Storage - ₹39,999
- Premium Reclining Sofa - ₹72,999

### Jeans Collection
- Slim Fit Blue Jeans - ₹1,299
- Premium Denim Dark Jeans - ₹1,599
- Classic Straight Cut Jeans - ₹1,199
- Skinny Fit Black Jeans - ₹1,399
- Distressed Blue Jeans - ₹1,499
- Stretch Comfort Jeans - ₹1,299

---

## 🎯 Functional Features

✅ **Dynamic Category Loading** - Click collection cards to load products
✅ **Live Cart Counter** - Updates in real-time
✅ **Product Filtering** - Filter by All, Featured, Top Seller
✅ **Add to Cart** - With notification toast
✅ **Order Flow** - Complete order with success modal
✅ **Responsive Images** - Fallback to no-image.jpg if not found
✅ **Mobile Responsive** - Works seamlessly on mobile, tablet, desktop
✅ **Smooth Animations** - Transitions and hover effects
✅ **Modern UI** - Professional design inspired by Flipkart, Myntra

---

## 📱 Responsive Breakpoints

- **Mobile** - < 576px
- **Tablet** - 576px - 992px
- **Desktop** - > 992px

---

## 🔧 Configuration

### Application Port
Located in `src/main/resources/application.properties`:
```properties
server.port=8081
```

### Logging Level
```properties
logging.level.root=INFO
logging.level.com.myshop.onlineshop=DEBUG
```

---

## 🐛 Troubleshooting

### Port 8081 Already in Use
Change the port in `application.properties`:
```properties
server.port=8082
```

### Maven Build Issues
Clear Maven cache:
```bash
mvn clean install -DskipTests
```

### Images Not Loading
- Check images are in: `src/main/resources/static/images/{category}/`
- Browser fallback to `no-image.jpg` if path is incorrect

### JavaScript Not Working
- Ensure Bootstrap CSS is loaded (CDN link in HTML)
- Check browser console for errors (F12)

---

## 🎓 Learning Outcomes

This project demonstrates:

1. **Backend Development**
   - Spring Boot REST APIs
   - Service layer pattern
   - Dependency injection
   - CORS configuration

2. **Frontend Development**
   - Vanilla JavaScript (No frameworks)
   - Async/await with fetch API
   - DOM manipulation
   - Event handling

3. **Full-Stack Integration**
   - Frontend-backend communication
   - Responsive web design
   - Modern CSS (Grid, Flexbox)
   - Bootstrap component usage

4. **Project Structure**
   - Maven project organization
   - Package naming conventions
   - Static file serving
   - Configuration management

---

## 🚀 Deployment Ready

This project is ready for interview presentations:
- ✅ Professional UI design
- ✅ Working backend API
- ✅ Complete feature set
- ✅ Responsive design
- ✅ Clean code structure
- ✅ Easy to understand and modify

---

## 📝 Notes

- **No Database** - Uses in-memory data (easy to swap with real DB later)
- **No Authentication** - Simple public API (can be added later)
- **No Payments** - Order flow is mock (can integrate with payment gateway later)
- **Single Page Experience** - Dynamically loads products without page refresh

---

## 📞 Support

For issues or questions, check:
1. Application logs in console
2. Browser developer console (F12)
3. Network tab to verify API calls
4. Verify Java and Maven installations

---

## 📄 License

This project is created for educational and portfolio purposes.

---

**Happy Coding! 🎉**

Built with ❤️ for interviews and learning
