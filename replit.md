# Overview

MarketFinder is a local services marketplace web application built with Flask that connects users with qualified local service providers. The platform features a clean, dark-themed interface displaying various service categories like cleaning, electrical work, gardening, and plumbing. The application currently serves as a service discovery platform where users can browse and find local professionals in their area.

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture

## Frontend Architecture
The application uses a server-side rendered approach with Flask's template engine. The frontend is built with:
- **Bootstrap 5** with Replit's dark theme for consistent styling and responsive design
- **Font Awesome** icons for visual elements and service category representation
- **Google Fonts (Inter)** for modern typography
- **Custom CSS** for enhanced service card interactions and marketplace-specific styling
- **Vanilla JavaScript** for dynamic service catalog functionality with filtering and search capabilities

## Backend Architecture
The backend follows a simple Flask application structure:
- **Single-file Flask app** (`app.py`) serving as the main application entry point
- **Template-based routing** with a single route for the main marketplace page
- **Environment-based configuration** for session secrets with development fallbacks
- **ProxyFix middleware** for proper handling of proxy headers in deployment environments
- **Debug logging** enabled for development and troubleshooting

## Data Architecture
Currently uses **in-memory JavaScript data structures** for service information, including:
- Service metadata (name, description, category, pricing)
- Provider information and ratings
- Service tags for filtering and search functionality
- No persistent database implementation at this stage

## Design Patterns
- **MVC separation** with templates for views and Flask routes for controllers
- **Component-based CSS** with modular styling for service cards and UI elements
- **Progressive enhancement** approach with JavaScript adding interactivity to server-rendered content

# External Dependencies

## Frontend Libraries
- **Bootstrap 5** (via Replit CDN) - UI framework and responsive grid system
- **Font Awesome 6.4.0** (via CDN) - Icon library for service categories and UI elements
- **Google Fonts** - Inter font family for modern typography

## Backend Dependencies
- **Flask** - Core web framework for routing and template rendering
- **Werkzeug ProxyFix** - Middleware for handling proxy headers in production environments

## Development Tools
- **Python logging** - Built-in logging for debugging and monitoring
- **Flask development server** - Local development environment with hot reloading

Note: The application is currently in early development stage with placeholder service data and no persistent storage or user authentication systems implemented.