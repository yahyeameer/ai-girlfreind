# SomChat - AI Girlfriend/Boyfriend Chat Platform

A highly interactive AI chat platform for Somali and Ethiopian users, featuring customizable AI companions with support for Somali, Amharic, and English languages.

## Features

- 🌍 **Multi-language Support**: Chat in Somali, Amharic, or English
- 💕 **Customizable Companions**: Choose from various personality types
- 🎨 **Beautiful UI**: Glowing, futuristic design with smooth animations
- 🔒 **Safety First**: Built-in content moderation and safety controls
- 🎤 **Voice Features**: Optional voice input/output (coming soon)
- 💾 **Memory System**: AI remembers your conversations
- ⚡ **Real-time Chat**: WebSocket-powered streaming responses

## Tech Stack

### Frontend
- React 19 with TypeScript
- Tailwind CSS for styling
- Framer Motion for animations
- React i18next for internationalization
- WebSocket for real-time communication

### Backend
- Node.js with Express
- WebSocket for real-time chat
- Gemini AI for chat responses
- Content moderation system
- Joi for validation

## Quick Start

### Prerequisites
- Node.js 16+ 
- npm or yarn
- Gemini API key

### Backend Setup

1. Navigate to the backend directory:
```bash
cd backend
```

2. Install dependencies:
```bash
npm install
```

3. Create environment file:
```bash
cp .env.example .env
```

4. Add your Gemini API key to `.env`:
```
GEMINI_API_KEY=your_gemini_api_key_here
```

5. Start the backend server:
```bash
npm run dev
```

The backend will run on `http://localhost:5000`

### Frontend Setup

1. Navigate to the frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Create environment file:
```bash
cp .env.example .env
```

4. Start the development server:
```bash
npm start
```

The frontend will run on `http://localhost:3000`

## Environment Variables

### Backend (.env)
```
GEMINI_API_KEY=your_gemini_api_key_here
GEMINI_API_URL=https://generativelanguage.googleapis.com/v1beta/models/gemini-pro:generateContent
PORT=5000
NODE_ENV=development
FRONTEND_URL=http://localhost:3000
```

### Frontend (.env)
```
REACT_APP_API_URL=http://localhost:5000/api
REACT_APP_WS_URL=ws://localhost:5000/ws
REACT_APP_NODE_ENV=development
```

## API Endpoints

### Chat
- `POST /api/chat` - Send message and get AI response
- `POST /api/chat/stream` - Stream chat response
- `WebSocket /ws` - Real-time chat connection

### Persona
- `GET /api/persona/archetypes` - Get available persona archetypes
- `POST /api/persona/custom` - Create custom persona
- `PUT /api/persona/:id` - Update persona

### Moderation
- `POST /api/moderation` - Check content moderation

## Persona System

The platform includes several pre-built persona archetypes:

- **Hodan** (Somali Girlfriend) - Warm, affectionate, playful
- **Khalid** (Somali Boyfriend) - Sassy, confident, teasing  
- **Amina** (Somali Girlfriend) - Shy, sweet, gentle
- **Dawit** (Amharic Boyfriend) - Romantic, poetic, caring
- **Sarah** (English Girlfriend) - Playful, energetic, fun-loving

Each persona can be customized with:
- Name and role
- Personality tone
- Intimacy level (0-100)
- Language preference
- Interests and boundaries

## Safety & Moderation

SomChat includes comprehensive safety features:

- Content moderation for inappropriate material
- Age verification for explicit content
- Safe mode toggle
- User reporting system
- Privacy controls for memory storage

## Development

### Project Structure
```
├── backend/
│   ├── routes/          # API routes
│   ├── services/        # Business logic
│   ├── websocket/       # WebSocket handlers
│   └── utils/           # Utilities
├── frontend/
│   ├── src/
│   │   ├── components/  # React components
│   │   ├── hooks/       # Custom hooks
│   │   ├── locales/     # i18n translations
│   │   └── services/    # API services
│   └── public/          # Static assets
```

### Available Scripts

#### Backend
- `npm start` - Start production server
- `npm run dev` - Start development server with nodemon
- `npm test` - Run tests

#### Frontend
- `npm start` - Start development server
- `npm run build` - Build for production
- `npm test` - Run tests

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## License

MIT License - see LICENSE file for details

## Support

For support or questions, please open an issue on GitHub.

---

**Note**: This is a demo application. Make sure to configure proper API keys and security settings before deploying to production.
