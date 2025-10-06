# IoT NetGuard - Smart Home Network Anomaly Detection Platform

## Overview

IoT NetGuard is an advanced network security platform that protects smart home environments from cyber threats and intrusions. Using a hybrid machine learning approach that combines CNN (Convolutional Neural Network) for feature extraction with LightGBM for classification, the system provides real-time anomaly detection for IoT devices in smart homes.

**Core Functionality:**
- Real-time network traffic monitoring for IoT devices
- Hybrid ML-based anomaly detection (CNN + LightGBM)
- Interactive dashboard for security visualization
- Network intrusion detection and classification
- Lightweight solution optimized for resource-constrained environments
- Support for multiple IoT protocols and devices

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Technology Stack:**
- React 18 with TypeScript for type-safe component development
- Vite as the build tool and development server
- Wouter for lightweight client-side routing
- TanStack Query (React Query) for server state management
- Tailwind CSS with custom cybersecurity theme

**UI Component System:**
- Shadcn/ui component library built on Radix UI primitives
- Custom design system defined in CSS variables with HSL color format
- Cybersecurity theme with tech colors (blue primary, red alerts, green status)
- Custom button variants for security interface
- Data visualization components for network monitoring

**Application Structure:**
- Single Page Application (SPA) with main routes:
  - `/` - Landing page with platform overview
  - `/monitor` - Real-time network monitoring dashboard
  - `/analyze` - Network traffic analysis interface
  - `/alerts` - Security alerts and notifications
- Path aliases configured for clean imports (@/, @shared/, @assets/)

**State Management Approach:**
- React Query for API data fetching and caching
- Local component state for real-time monitoring updates
- WebSocket integration for live network data streaming

### Backend Architecture

**Server Framework:**
- Express.js 5 server with TypeScript
- Development mode uses tsx with watch mode for hot reloading
- Production mode compiles and runs optimized build

**Architecture Pattern:**
- RESTful API for network data processing
- Vite middleware integration for development with HMR support
- Static file serving for production builds
- Request/response logging middleware for API monitoring

**API Endpoints:**
- `POST /api/analyze-traffic` - Analyze network traffic data for anomalies
- `GET /api/network-status` - Retrieve current network security status
- `POST /api/detect-intrusion` - Run intrusion detection on network packets
- `GET /api/alerts` - Fetch security alerts and anomalies
- `GET /api/statistics` - Get network security statistics and metrics

**Development vs Production:**
- Development: Vite dev server with middleware mode and HMR
- Production: Static file serving from dist/public directory

### Data Storage

**Current Implementation:**
- In-memory storage using MemStorage class
- Shared schema defined using Zod for validation in `shared/schema.ts`
- Network traffic data management

**Data Models:**
- **NetworkPacket**: id, timestamp, sourceIP, destIP, protocol, packetSize, flags, payload
- **AnomalyDetection**: id, packetId, anomalyType, confidence, detectedAt, severity
- **NetworkDevice**: id, deviceName, ipAddress, macAddress, deviceType, status
- **SecurityAlert**: id, alertType, severity, description, timestamp, resolved

**Detection Logic:**
- CNN-based feature extraction from network traffic patterns
- LightGBM classification for anomaly identification
- Multi-class classification: normal, malicious, scanning, DoS, espionage
- Confidence scoring for detection accuracy
- Real-time threat severity assessment

### ML Integration

**Hybrid Machine Learning Model:**
- 1D CNN for automatic feature extraction from network traffic
- LightGBM for efficient gradient boosting classification
- Trained on TON-IoT and UNSW BoT-IoT benchmark datasets
- Lightweight architecture suitable for edge computing

**Detection Capabilities:**
- Network intrusion detection
- Anomaly classification (DoS, scanning, malicious operations, data probing)
- Real-time threat identification
- False positive reduction through hybrid approach

**Performance Metrics:**
- High accuracy, precision, recall, and F1-score
- Optimized for computational efficiency
- Scalable for smart home environments

### Authentication & Authorization

**Current State:**
- No authentication system implemented
- Cookie-based session management prepared (credentials: "include" in fetch)
- Ready for integration of authentication middleware
- Role-based access control planned for multi-user environments

### External Dependencies

**Backend:**
- Machine Learning libraries for CNN and LightGBM models
- Zod for runtime validation and type safety
- Network packet analysis libraries

**UI & Styling:**
- Radix UI component primitives for accessible components
- Tailwind CSS with autoprefixer
- class-variance-authority (CVA) for component styling
- Lucide React for icon system
- Recharts for data visualization

**Form Management:**
- React Hook Form with Hookform Resolvers
- Zod for schema validation

**Development Tools:**
- ESLint with TypeScript support
- React-specific linting rules
- Lovable Tagger for development tracking

**Visualization:**
- Recharts for network statistics and security dashboards
- Real-time data visualization components
- Interactive charts for threat analysis

**Theming:**
- Custom cybersecurity theme with security-focused color palette

### Recent Changes (October 6, 2025)

**Project Transformation:**
- Converted from gamified learning platform to IoT security monitoring system
- Updated all branding from MindFall to IoT NetGuard
- Redesigned UI for cybersecurity and network monitoring focus
- Implemented IoT network anomaly detection theme

**Backend Architecture:**
- Prepared API structure for network traffic analysis
- Designed data models for IoT device management and anomaly detection
- Set up endpoints for real-time monitoring and threat detection
- Implemented security alert system architecture

**Frontend Implementation:**
- Updated landing page with IoT security focus
- Redesigned hero section for network protection messaging
- Changed feature cards to highlight security capabilities
- Updated color scheme to cybersecurity theme (blue/red/green)

**Research Integration:**
- Based on IEEE conference paper methodology
- Hybrid CNN + LightGBM approach for anomaly detection
- Optimized for smart home IoT environments
- Lightweight and scalable design for resource-constrained devices
