# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

This is a simple Word Counter web application built with vanilla HTML, CSS, and JavaScript. The application provides real-time counting of words, characters (with spaces), and characters (without spaces) as the user types in a textarea.

## Architecture

- **index.html**: Main HTML structure with textarea input and stats display
- **script.js**: JavaScript logic for real-time text analysis and DOM updates
- **styles.css**: Modern CSS styling with gradient backgrounds, glassmorphism effects, and responsive design

## Key Components

- Text input handling with real-time updates on `input` and `paste` events
- Word counting algorithm that splits on whitespace and filters empty strings
- Character counting with and without spaces using regex replacement
- Responsive grid layout for statistics display
- CSS Grid and Flexbox for layout with mobile-first responsive breakpoints

## Development

This is a static web application that can be opened directly in a browser. No build process, package manager, or server setup required.

To run: Open `index.html` in any modern web browser.

## Code Style

- Uses modern JavaScript (ES6+ features like const/let, arrow functions)
- CSS follows BEM-like naming conventions
- Responsive design with mobile breakpoints at 768px and 480px
- CSS custom properties could be added for better maintainability of the gradient colors and spacing