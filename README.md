# Teaching Tools Dashboard

A React-based dashboard for managing educational tools and simulations, built to mirror the Claude Artifact environment.

**Author:** Professor Duane J. Lefevre
**Institution:** Northeastern University
**Version:** 101

## Features

- **Category Management**: Organize tools into custom categories with color coding and icons
- **Tool Management**: Add, edit, delete, and hide individual tools
- **Drag & Drop**: Move tools between categories
- **Search & Filter**: Find tools quickly by name or description
- **Persistent Storage**: Data saved to browser localStorage
- **Responsive Design**: Works on desktop and mobile devices

## Quick Start with Docker

### Prerequisites

- Docker installed ([Get Docker](https://docs.docker.com/get-docker/))
- Docker Compose installed (included with Docker Desktop)

### Running the Application

1. **Start the container:**
   ```bash
   docker-compose up
   ```

2. **Access the application:**
   Open your browser to [http://localhost:3000](http://localhost:3000)

3. **Stop the container:**
   Press `Ctrl+C` or run:
   ```bash
   docker-compose down
   ```

### Development Mode

The Docker setup includes hot-reloading. Any changes you make to files in the `src/` directory will automatically refresh in the browser.

## Manual Setup (Without Docker)

If you prefer to run without Docker:

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Start development server:**
   ```bash
   npm start
   ```

3. **Build for production:**
   ```bash
   npm run build
   ```

## Project Structure

```
teaching-tools-dashboard/
├── public/
│   └── index.html          # HTML template
├── src/
│   ├── App.js              # Main application component
│   ├── App.css             # Application styles
│   ├── index.js            # React entry point
│   └── index.css           # Global styles
├── Dockerfile              # Docker container definition
├── docker-compose.yml      # Docker Compose configuration
├── package.json            # NPM dependencies
└── README.md              # This file
```

## Docker Commands

### Build the image
```bash
docker-compose build
```

### Run in background
```bash
docker-compose up -d
```

### View logs
```bash
docker-compose logs -f
```

### Stop and remove containers
```bash
docker-compose down
```

### Remove volumes (reset data)
```bash
docker-compose down -v
```

## Technology Stack

- **React 18.2.0** - UI framework
- **Lucide React** - Icon library
- **Tailwind CSS** - Styling (via CDN)
- **Docker** - Containerization
- **Node.js 18** - Runtime environment

## Data Storage

The application uses browser localStorage to persist data. The storage key is `tools-v91`. Data includes:
- Tool categories
- Individual tools with names, descriptions, and URLs
- Hidden/visible state for each tool
- Category customization (colors and icons)

## Environment Details

This setup mirrors the Claude Artifact environment:
- React 18.2.0 with hooks support
- localStorage for data persistence
- Modern JavaScript (ES6+)
- Tailwind CSS for styling
- Responsive design patterns

## Browser Compatibility

Works with all modern browsers:
- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)

## License

Educational use - Northeastern University

## Support

For issues or questions, contact Professor Duane J. Lefevre.
