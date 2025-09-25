# Coffee Shop Assistant ☕

An AI-powered coffee shop recommendation app that suggests the perfect coffee spots based on your mood and preferences using OpenAI.

## Features

- 🎯 **Smart Recommendations**: Get personalized coffee shop suggestions based on your vibe preferences
- 💬 **Interactive Chat**: Natural conversation with AI assistant
- 🎨 **Beautiful UI**: Modern, responsive design with Tailwind CSS
- 🎭 **Vibe Selection**: Choose from predefined coffee shop vibes (cozy, trendy, social, etc.)

## Setup Instructions

### 1. Clone and Install Dependencies

```bash
npm install
```

### 2. Set Up API Keys

Create a `.env.local` file in the root directory:

```env
# OpenAI Configuration
OPENAI_API_KEY=your_openai_api_key_here
```

### 3. Get API Keys

#### OpenAI API Key
1. Go to [OpenAI Platform](https://platform.openai.com/)
2. Sign up/Login and go to API Keys
3. Create a new API key
4. Copy the key to your `.env.local` file


### 4. Run the Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## How It Works

1. **User Input**: User describes their ideal coffee shop experience
2. **Vibe Selection**: Choose from predefined vibes (cozy, trendy, social, etc.)
3. **AI Processing**: 
   - Send user input + vibe preferences to OpenAI
   - Get personalized recommendations based on preferences
4. **Smart Recommendations**: Display AI-generated suggestions with reasoning

## Tech Stack

- **Frontend**: Next.js 15, React, TypeScript, Tailwind CSS
- **Backend**: Next.js API Routes
- **AI**: OpenAI GPT-4
- **UI Components**: Custom components with Lucide React icons

## Project Structure

```
src/
├── app/
│   ├── api/chat/route.ts          # Main chat API endpoint
│   ├── layout.tsx                 # Root layout
│   └── page.tsx                   # Home page
├── components/
│   ├── ui/                        # Reusable UI components
│   └── coffee-assistant/          # Coffee assistant components
└── lib/
    └── utils.ts                   # Utility functions
```

## Environment Variables

| Variable | Description | Required |
|----------|-------------|----------|
| `OPENAI_API_KEY` | OpenAI API key for GPT-4 | Yes |

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

MIT License - feel free to use this project for your own coffee adventures! ☕
