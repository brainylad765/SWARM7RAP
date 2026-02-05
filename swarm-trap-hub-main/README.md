# SWARM7RAP

AI-Powered Honeypot Defense System

## Overview

SWARM7RAP is an advanced cybersecurity platform that leverages swarm intelligence and AI to create dynamic honeypot networks. The system deploys multiple autonomous agents that simulate vulnerable systems to attract, analyze, and neutralize cyber threats in real-time.

## Features

- **Swarm Intelligence**: Distributed agent network for adaptive threat detection
- **AI-Powered Analysis**: Machine learning algorithms for pattern recognition and anomaly detection
- **Real-time Monitoring**: Live dashboard with threat visualization and system status
- **Secure Channels**: Encrypted communication protocols between agents
- **Attack Simulation**: Controlled environment for testing defense mechanisms
- **Network Visualization**: Interactive graphs showing agent interactions and threat flows

## Getting Started

### Prerequisites

- Node.js (v18 or higher)
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <YOUR_GIT_URL>
cd swarm-trap-hub-main
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open [http://localhost:5173](http://localhost:5173) in your browser

## Usage

1. Access the login page and authenticate with your credentials
2. Navigate to the dashboard to monitor system status
3. Use the Swarm Command interface to deploy and manage agents
4. Monitor threats through the Network Visualization
5. Review attack patterns in the Attack Simulation module

## Technologies Used

- **Frontend**: React 18 with TypeScript
- **Build Tool**: Vite
- **UI Framework**: shadcn/ui with Radix UI components
- **Styling**: Tailwind CSS with custom animations
- **Routing**: React Router DOM
- **State Management**: React Query for server state
- **Animations**: Framer Motion
- **Charts**: Recharts for data visualization
- **Testing**: Vitest with React Testing Library

## Project Structure

```
src/
├── components/          # Reusable UI components
├── pages/              # Page components and routing
├── lib/                # Utilities and data management
├── hooks/              # Custom React hooks
└── test/               # Test files
```

## Development

### Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run test` - Run tests
- `npm run lint` - Run ESLint

### Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## Security

This system is designed for cybersecurity research and defense. Ensure proper authentication and authorization in production deployments.

## License

This project is proprietary software. See LICENSE file for details.
