<p align="center">
<img src="./img/9_intro_outro_screens/start/startscreen_1.png" alt="logo" width="500">
</p>

# El Pollo Loco

El Pollo Loco is a browser-based jump-and-run game. As the hero behind the action, you control the game logic, collect items, defeat enemies, and defeat the chicken boss.

This project demonstrates object-oriented game development with JavaScript, including reusable classes for characters, enemies, collisions, and game states.

## Table of Contents

- [About the Game](#about-the-game)
- [Features](#features)
- [Technologies](#technologies)
- [Getting Started](#getting-started)
- [Controls](#controls)
- [Gameplay](#gameplay)
- [Project Structure](#project-structure)
- [Future Improvements](#future-improvements)

## About the Game

In El Pollo Loco, you take on the role of a hero exploring a world threatened by chickens. Your goal is to overcome obstacles, defeat enemies, and complete the level successfully.

The game logic is based on reusable classes and objects. This keeps movements, animations, health points, collision checks, and enemy behavior clearly separated.

## Features

- Animated player character with running, jumping, and fighting animations
- Enemies with different behaviors
- Final boss with unique combat mechanics
- Collectible items and coins
- Health and status displays
- Obstacles and platforms
- Keyboard controls
- Parallax background and sound effects
- Object-oriented game structure

## Technologies

- JavaScript
- HTML5 Canvas
- CSS
- Object-oriented programming

## Getting Started

### Requirements

- A current web browser
- A local web server, such as the VS Code Live Server extension

### Start with Live Server

1. Open the project folder in Visual Studio Code.
2. Open the `index.html` file.
3. Start Live Server using "Open with Live Server".
4. Open the game in your browser and start playing.

### Start with a Local Server

Alternatively, you can start the project with a local HTTP server.

```bash
python -m http.server 8000
```

The game will then be available at `http://localhost:8000`.

## Controls

| Key | Action |
| --- | --- |
| Arrow Left | Move left |
| Arrow Right | Move right |
| Arrow Up or Space | Jump |
| Space | Attack or use an item |

The controls can be adjusted according to the implementation.

## Gameplay

1. Move the character through the level.
2. Collect items and coins.
3. Jump over obstacles or onto enemies.
4. Use attacks to defeat enemies.
5. Reach the boss and defeat it.
6. Complete the level successfully.

## Project Structure

A possible project structure looks like this:

```text
El-pollo-loco/
├── index.html
├── style.css
├── js/
│   ├── game.js
│   ├── classes/
│   └── levels/
├── img/
└── audio/
```

The exact structure may vary depending on the current state of the project.

## Future Improvements

- Additional levels
- More enemy types
- Improved animations
- Mobile controls
- Expanded menu and loading screen
- High-score system
- Additional sound effects and music

## Author

Sengun Bilaloglu
=======
# el-pollo-loco
El Pollo Loco is a fun 2D platformer game where players control a hero, overcome obstacles, and explore exciting levels. Developed using object-oriented programming and game development principles.