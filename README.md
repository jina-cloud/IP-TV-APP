# Vision Stream - IPTV Dashboard

A premium IPTV dashboard with a "glassmorphism" theme, built with Express.js and Vanilla JavaScript. Features include dynamic channel categorization, a full-screen video player with HLS support, and an administrative panel for channel management.

## Features

- **Premium UI**: Sleek glassmorphism theme with animated backgrounds and modern typography.
- **Dynamic Dashboard**: Channels are fetched from the backend and categorized automatically.
- **Full-Screen Player**: Integrated HLS.js player for .m3u8 and .mp4 streams, plus iframe fallback for web-based players.
- **Admin Panel**: Easy-to-use interface to add, edit, and delete IPTV channels.
- **User Profiles**: Simple profile management for personalized user details.

## Tech Stack

- **Backend**: Node.js, Express.js
- **Frontend**: HTML5, Vanilla JavaScript, Tailwind CSS (via CDN)
- **Streaming**: HLS.js

## Getting Started

### Prerequisites

- Node.js installed on your system.

### Installation

1. Clone the repository:
   ```bash
   git clone <repository-url>
   cd tv-app-
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the server:
   ```bash
   npm start
   ```

4. Open your browser and navigate to:
   ```
   http://localhost:3000
   ```

## Admin Panel

To manage channels, click the **Settings icon** or **Admin Panel** link in the sidebar (or navigate directly to `http://localhost:3000/admin.html`). You can add new channels by specifying a name, category, image URL, and a direct IPTV stream link (.m3u8/.mp4) or a web player link.

## Configuration

Channel data is stored locally in `channels.json`, and user profile data is in `user.json`. These files are initialized with default data if they don't exist.

## License

This project is licensed under the ISC License.
