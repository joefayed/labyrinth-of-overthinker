# Labyrinth of the Overthinker

This project is an interactive, web-based experience that takes the user on a journey through the mind of an overthinker. It's a deeply personal and reflective application, built with React and Framer Motion, that visualizes the complex and often convoluted process of navigating one's own thoughts.

## Purpose

The "Labyrinth of the Overthinker" serves as a unique and creative way to communicate a series of personal reflections. It uses the metaphor of a labyrinth to represent the intricate and interconnected nature of thoughts, and the user navigates this labyrinth to uncover a heartfelt message. This project is not just a game, but a narrative experience that aims to foster understanding and empathy.

## Tech Stack

- **React**: The core of the application is built with React, allowing for a component-based architecture and efficient state management.
- **Vite**: The project is set up with Vite, providing a fast and modern development environment with features like Hot Module Replacement (HMR).
- **Framer Motion**: All animations and transitions are powered by Framer Motion, a powerful library that makes it easy to create complex and beautiful animations.
- **ESLint**: The codebase is kept clean and consistent with the help of ESLint, a pluggable and configurable linter tool.

## Project Structure

The project is organized into the following directories and files:

- **`public/`**: This directory contains public assets that are not processed by the build tool.
- **`src/`**: This is the main directory containing all the source code for the application.
  - **`assets/`**: This directory is for static assets like images and fonts.
  - **`components/`**: This directory contains all the React components that make up the application.
    - `App.jsx`: The root component of the application, which manages the overall state and renders the appropriate page.
    - `IntroPage.jsx`: The landing page of the application, which introduces the user to the experience.
    - `LabyrinthGame.jsx`: The main game component, where the user navigates the labyrinth of thoughts.
    - `ThoughtIsland.jsx`: A component representing a single thought in the labyrinth.
    - `StarCharacter.jsx`: The component for the player's character.
    - `InterconnectedPath.jsx`: A component that draws the paths between thought islands.
    - `StarryBackground.jsx`: A component that renders the animated starry background.
    - `EndPage.jsx`: The final page of the experience, which displays a concluding message.
    - `BubbleAnimation.jsx`: A component for creating bubble animations.
  - `App.css`: The main stylesheet for the application.
  - `index.css`: Global styles for the application.
  - `main.jsx`: The entry point of the application.
- `.gitignore`: A file specifying which files and directories should be ignored by Git.
- `README.md`: This file, providing information about the project.
- `eslint.config.js`: The configuration file for ESLint.
- `index.html`: The main HTML file for the application.
- `package.json`: The project's manifest file, containing metadata and a list of dependencies.
- `vite.config.js`: The configuration file for Vite.

## Getting Started

To get started with the project, follow these steps:

### Prerequisites

- Node.js (version 14 or higher)
- npm (or a compatible package manager like Yarn or pnpm)

### Installation

1. Clone the repository to your local machine:

   ```bash
   git clone https://github.com/your-username/labyrinth-of-the-overthinker.git
   ```

2. Navigate to the project directory:

   ```bash
   cd labyrinth-of-the-overthinker
   ```

3. Install the dependencies:

   ```bash
   npm install
   ```

### Running the Application

To run the application in development mode, use the following command:

```bash
npm run dev
```

This will start the development server, and you can view the application by opening your browser and navigating to `http://localhost:5173`.

### Building for Production

To create a production build of the application, use the following command:

```bash
npm run build
```

This will generate a `dist` directory containing the optimized and minified files for the application.

## Usage

The application is designed to be a guided experience. The user starts on the `IntroPage`, where they can read an introductory message by pressing the down arrow key. Once they reach the end of the message, a "Start the Journey" button appears.

Clicking this button takes the user to the `LabyrinthGame`, where they control a star-like character. The user can navigate from one "thought island" to the next by pressing the spacebar. Each island represents a thought, and by visiting them, the user progressively unveils the narrative.

The game concludes when the user reaches the final thought island, at which point they are transitioned to the `EndPage` to read a final, reflective message.

## Contributing

This is a personal project, and as such, contributions are not expected. However, if you have any suggestions or feedback, feel free to open an issue in the repository.
