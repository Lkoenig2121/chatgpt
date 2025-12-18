# ChatGPT Clone

A ChatGPT clone built with Next.js, TypeScript, Tailwind CSS, Node.js, and Express.

## Features

- **Collapsible Sidebar** with sections:
  - New chat
  - Search chats
  - Chief Marketing Officer GPT
  - Doc to HTML
  - Explore GPTs
  - Your chats

- **Login Screen** with displayed login information
- **Chat Interface** with message history
- **Modern UI** matching ChatGPT's design

## Getting Started

### Install Dependencies

```bash
npm install
```

### Run Development Server

```bash
# Run both frontend and backend concurrently (recommended)
npm run dev:all

# Or run them separately:
# Run Next.js frontend only
npm run dev

# Run Express backend only (in a separate terminal)
npm run server
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.
The backend API will be available at [http://localhost:3001](http://localhost:3001).

## Project Structure

```
chatgpt/
├── app/                 # Next.js app directory
│   ├── layout.tsx      # Root layout
│   ├── page.tsx         # Main page
│   └── globals.css     # Global styles
├── components/          # React components
│   ├── Sidebar.tsx     # Collapsible sidebar
│   ├── ChatInterface.tsx # Chat interface
│   └── LoginScreen.tsx  # Login screen
├── server/              # Express backend
│   └── index.js        # Server entry point
└── package.json        # Dependencies
```

## Tech Stack

- **Next.js 14** - React framework
- **TypeScript** - Type safety
- **Tailwind CSS** - Styling
- **Express** - Backend server
- **Node.js** - Runtime environment

