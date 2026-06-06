# Hassan Portfolio

Personal portfolio website for **Syed Shah Hassan Zaidi** — Creative Director, Brand Identity Designer, Photographer & Videographer based in Wah Cantt.

## Project Structure

```
hassan-portfolio/
├── public/              # Static assets served at root
│   ├── index.html       # Main HTML page
│   ├── images/          # All photos (JPG, PNG)
│   ├── videos/          # Reels and animations (MP4)
│   └── fonts/           # Custom web fonts (WOFF)
│
├── src/                 # Source files (edit these)
│   ├── styles/
│   │   └── style.css    # Main stylesheet
│   └── scripts/
│       └── script.js    # Client-side JavaScript
│
├── server/
│   └── index.js         # Express server entry point
│
├── .env.example         # Environment variable template
├── .gitignore
├── package.json
└── README.md
```

## Getting Started

### Prerequisites
- Node.js v18 or higher
- npm v8 or higher

### Installation

```bash
# Install dependencies
npm install

# Copy environment file
cp .env.example .env
```

### Development

```bash
# Start with auto-reload (requires nodemon)
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

### Production

```bash
NODE_ENV=production npm start
```

## Deployment

The server is platform-agnostic. Deploy to:

- **Railway / Render / Fly.io** — push the repo, set `PORT` env var, run `npm start`
- **VPS (Ubuntu)** — use `pm2 start server/index.js --name hassan-portfolio`
- **Docker** — add a `Dockerfile` with `FROM node:18-alpine`, `COPY . .`, `RUN npm ci --omit=dev`, `CMD ["node","server/index.js"]`

## Contact

- Email: sz752763@gmail.com
- Instagram: [@clicksbyhassann](https://instagram.com/clicksbyhassann)
- WhatsApp: [+92 332 2526312](https://wa.me/03322526312)
"# hassan-portfilio" 
