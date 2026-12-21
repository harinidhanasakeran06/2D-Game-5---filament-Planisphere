# G1444: Filament Planisphere — Expanded Project

This package includes the playable HTML5 Canvas game plus a larger multi-folder project layout for editing and future development in VS Code.

## Run
1. Extract this ZIP.
2. Open the folder in VS Code.
3. Install Live Server extension.
4. Right-click root `index.html` → Open with Live Server.

## Play controls
- Mouse click wheel: select and rotate
- Left / Right Arrow: rotate selected wheel
- Space: confirm match
- R: restart
- 1 / 2: switch level

## Project structure
- `index.html`, `css/`, `js/` — current playable version
- `assets/images/`, `assets/sprites/`, `assets/audio/`, `assets/fonts/` — media folders
- `src/core/` — game manager and event bus starters
- `src/entities/` — wheel, portal, and anode models
- `src/systems/` — heat, move budget, timer, constellation helpers
- `src/scenes/` — scene architecture starters
- `src/utils/` — math and random helpers
- `src/data/` — JSON level and constellation data
- `docs/` — design and controls documentation
- `tests/` — test planning
- `tools/` — development helper scripts

**Important:** The `src/` modules are organized starter/reference files for expanding the game. The currently playable code runs from the root `js/` folder and does not import every `src/` file yet.
