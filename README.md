🚀 StayFinder – Full Stack Booking Platform

StayFinder is a full-stack web application that enables users to discover, list, and reviews stays. It connects guests and hosts through an intuitive platform with secure authentication and seamless property management.
📌 Live Demo
https://stayfinder-qkcq.onrender.com

🔄 Application Flow
User Entry
User visits the platform (client app)
Can browse listings without login
Authentication
User registers / logs in
JWT token is generated and stored
Property Browsing
Users view available stays
Filter/search properties
Host Flow
Host logs into dashboard
Adds/updates/deletes listings
Backend Processing
API handles requests
Database stores users, listings, bookings

⚙️ System Process
🧑‍💻 Client Side
Sends API requests (GET, POST, PUT, DELETE)
Displays UI dynamically using React/Next.js

🖥️ Server Side
Receives requests via Express routes
Validates data
Processes business logic

🗄️ Database Layer
MongoDB stores:
Users
Listings
Bookings

🧩 Modules Used
1. Authentication Module
User registration & login
JWT token generation
Protected routes
2. Listing Module
Create property
View listings
Update/delete listings
3. Host Module
Dedicated dashboard
Manage properties
4. API Module
RESTful endpoints
Handles communication between frontend & backend

▶️ Usage Guide
For Users
Open application
Browse listings
Login/Register
Select property
For Hosts
Login to host dashboard
Add property details
Manage listings


🏗️ Development Approach
Step-by-Step Development
Project Setup
Initialized frontend & backend separately
Backend Development
Created Express server
Connected MongoDB
Built REST APIs
Frontend Development
Designed UI using Next.js & Tailwind
Integrated APIs
Authentication Integration
Implemented JWT-based login system
Testing
Tested APIs using Postman
Checked UI interactions

🧪 Technologies Used
Frontend
Next.js
React.js
Tailwind CSS
Backend
Node.js
Express.js
Database
MongoDB (Mongoose ODM)
Authentication
JSON Web Token (JWT)
Tools
Git & GitHub
Postman

⚡ How It Works
User sends request
Request hits backend API
Server validates user using JWT
Business logic is executed
Data is stored/retrieved from MongoDB
Response is sent back to frontend
UI updates dynamically

📦 Dependencies
Backend Dependencies
express
mongoose
dotenv
jsonwebtoken
bcryptjs
cors
Frontend Dependencies
react
next
axios
tailwindcss
🧠 Conclusion

StayFinder demonstrates a complete full-stack architecture with real-world features like authentication, booking systems, and role-based dashboards.

It showcases:

Scalable MERN architecture
Clean separation of frontend & backend
RESTful API design
Secure authentication

This project is a strong example of industry-level web application development, suitable for learning and portfolio presentation.
