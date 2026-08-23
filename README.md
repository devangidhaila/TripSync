# TripSync

A web application for managing travel itineraries and bookings.

## Description

TripSync allows users to create, view, and manage their travel plans. It provides a clean interface for searching trips, booking accommodations, and syncing itineraries across devices.

## Technologies

- Frontend: React (JavaScript)
- Backend: Node.js / Express
- Database: MongoDB (or any preferred)
- Styling: CSS (vanilla)

## Getting Started

1. **Clone the repository**
   ```bash
   git clone https://github.com/devangidhaila/TripSync.git
   cd TripSync
   ```
2. **Install dependencies**
   ```bash
   # For the frontend
   npm install
   # For the backend (if separate)
   cd tripsync-backend && npm install && cd ..
   ```
3. **Run the development server**
   ```bash
   npm run dev   # Starts the frontend (Vite/React) and backend concurrently
   ```
4. **Open the app**
   Visit `http://localhost:3000` in your browser.

## Building for Production

```bash
npm run build   # Generates the production build in the `dist/` directory
```

## Contributing

Feel free to open issues or submit pull requests. Ensure code follows the existing style guidelines and runs lint checks.

## License

This project is licensed under the MIT License.
