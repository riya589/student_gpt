# 📚 StudentGPT - AI Study Partner

**StudentGPT** is a modern, full-stack web application that serves as an AI-powered study companion for students. It helps with coding assignments, project development, exam preparation, and general academic support using advanced AI models.

![StudentGPT Banner](./Actual.png)

---

## 🎯 Features

- **AI-Powered Chat Interface**: Real-time conversations with AI for studying and problem-solving
- **Multiple AI Models**: Seamless switching between Google Gemini and OpenAI models
- **User Authentication**: Secure signup, login, and password reset functionality
- **Session Management**: Save and access multiple chat conversations
- **Dark/Light Mode**: Customizable UI theme for comfortable studying
- **Markdown & Code Highlighting**: Full support for markdown rendering with syntax highlighting
- **Export to PDF**: Download chat conversations as PDF documents
- **Responsive Design**: Works seamlessly on desktop, tablet, and mobile devices
- **User Profile Management**: Track user sessions and activity

---

## 🛠️ Tech Stack

### **Frontend**
- HTML5, CSS3, JavaScript (Vanilla)
- **Libraries**:
  - [Marked.js](https://marked.js.org/) - Markdown parsing
  - [Highlight.js](https://highlightjs.org/) - Code syntax highlighting
  - [Google Generative AI](https://ai.google.dev/) - Gemini API integration
  - [OpenAI](https://openai.com/) - GPT integration

### **Backend**
- **Runtime**: Node.js
- **Framework**: Express.js (v5.1.0)
- **Database**: MongoDB with Mongoose
- **Authentication**: JWT (jsonwebtoken), bcryptjs
- **Email**: Nodemailer
- **AI**: Google Generative AI SDK
- **Utilities**: CORS, dotenv

---

## 📁 Project Structure

```
studentgpt-main/
├── index.html              # Landing page
├── Login.html              # Login page
├── signup.html             # Signup page
├── chat.html               # Main chat interface
├── features.html           # Features page
├── privacy.html            # Privacy policy
├── terms.html              # Terms of service
├── ResetPassword.html      # Password reset page
├── chatbot.js              # Chat logic & AI integration
├── login.js                # Login form handling
├── signup.js               # Signup form handling
├── landing.js              # Landing page interactions
├── package.json            # Frontend dependencies
└── studentgpt-backend/     # Backend server
    ├── server.js           # Express server & API routes
    ├── find_ids.js         # Utility for ID management
    ├── models.json         # Database model definitions
    └── package.json        # Backend dependencies
```

---

## 🚀 Installation & Setup

### **Prerequisites**
- Node.js (v14 or higher)
- MongoDB (local or cloud instance)
- Google Gemini API key
- OpenAI API key (optional)

### **Backend Setup**

1. Navigate to the backend directory:
   ```bash
   cd studentgpt-backend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Create a `.env` file in the backend directory:
   ```env
   MONGODB_URI=your_mongodb_connection_string
   JWT_SECRET=your_jwt_secret_key
   GEMINI_API_KEY=your_gemini_api_key
   OPENAI_API_KEY=your_openai_api_key
   EMAIL_USER=your_email@gmail.com
   EMAIL_PASS=your_email_password
   ```

4. Start the backend server:
   ```bash
   npm start
   ```
   The server will run on `http://localhost:4000`

### **Frontend Setup**

1. Install frontend dependencies:
   ```bash
   npm install
   ```

2. Serve the frontend (use any local server):
   ```bash
   # Using Python
   python -m http.server 5500
   
   # Or using Node.js http-server
   npx http-server -p 5500
   ```

3. Open your browser and navigate to:
   ```
   http://localhost:5500
   ```

---

## 📖 Usage

### **User Registration**
1. Click on "Sign Up" on the landing page
2. Fill in your name, email, and password
3. Account created successfully!

### **Login**
1. Navigate to the login page
2. Enter your credentials
3. Access the chat interface

### **Chat Features**
- **New Chat**: Start a new conversation session
- **Model Selection**: Switch between available AI models
- **Clear History**: Delete current conversation
- **Export PDF**: Download conversation as a PDF file
- **Logout**: Securely log out of your account

### **Password Reset**
1. Click "Forgot Password?" on the login page
2. Enter your email address
3. Check your email for reset instructions
4. Create a new password

---

## 🔌 API Endpoints

### **Authentication**
- `POST /api/auth/signup` - Register a new user
- `POST /api/auth/login` - Login user
- `POST /api/auth/reset-password` - Reset password

### **Chat**
- `POST /api/chat` - Send a message to AI
- `GET /api/sessions` - Retrieve user's chat sessions
- `DELETE /api/sessions/:id` - Delete a session

### **User**
- `GET /api/user/profile` - Get user profile
- `PUT /api/user/profile` - Update user profile

---

## 🔐 Security Features

- **Password Hashing**: Passwords are hashed using bcryptjs
- **JWT Authentication**: Secure token-based authentication
- **CORS Protection**: Whitelist allowed origins
- **Environment Variables**: Sensitive data stored in `.env` files
- **Email Verification**: Optional email verification for accounts

---

## 📝 Configuration

### **Allowed Origins (CORS)**
The backend accepts requests from:
- `http://localhost:4000`
- `http://localhost:5500`
- `http://127.0.0.1:5500`
- `http://localhost:5501`
- `https://student-gpt.onrender.com`

Update the `allowedOrigins` in `server.js` for production deployment.

### **AI Models**
- **Gemini Model**: `gemini-2.5-flash` (default)
- **OpenAI Model**: Configurable in environment

---

## 🚀 Deployment

### **Backend Deployment (Render, Heroku, etc.)**
1. Push your repository to GitHub
2. Connect to your hosting platform
3. Set environment variables in the platform dashboard
4. Deploy!

### **Frontend Deployment (Vercel, Netlify, etc.)**
1. Push to GitHub
2. Connect repository to hosting platform
3. Set build command: (none needed for static files)
4. Deploy!

---

## 📦 Dependencies

### Backend:
- `express` - Web framework
- `mongoose` - MongoDB ODM
- `bcryptjs` - Password hashing
- `jsonwebtoken` - JWT authentication
- `nodemailer` - Email sending
- `@google/generative-ai` - Gemini API
- `cors` - Cross-origin requests
- `dotenv` - Environment variables

### Frontend:
- `@google/generative-ai` - Gemini API
- `openai` - OpenAI API
- `dotenv` - Environment variables (for build time)

---

## 🤝 Contributing

Contributions are welcome! Please feel free to:
1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

---

## 📄 License

This project is licensed under the ISC License.

---

## 🎓 Support

For issues, questions, or suggestions, please open an issue on the GitHub repository.

---

## 🙏 Acknowledgments

- Google Generative AI for the Gemini API
- OpenAI for the GPT API
- All contributors and users of StudentGPT

---

**Happy Studying! 🚀📚**
