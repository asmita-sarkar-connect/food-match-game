# Food Match – React Memory Game

Food Match is a light‑themed, minimalist memory game built with React. Flip cards to reveal tasty foods and try to find all matching pairs in as few moves and as little time as possible.

***

## Features

- **Food‑themed matching gameplay**  
  - Cards feature foods like pizza, burger, sushi, dosa, tacos, and ice cream.  
  - Each food appears twice; your goal is to find and match all pairs.

- **Clean, minimalist UI**  
  - Soft light background, rounded cards, subtle shadows, and smooth hover states.  
  - Responsive grid that adapts to different screen sizes for a comfortable experience.

- **Game mechanics & feedback**  
  - Cards are duplicated and shuffled on every new game.  
  - Flip two cards to check for a match; matched pairs stay visible, non‑matches flip back after a short delay.  
  - Live counters for moves, elapsed time, and number of matches.  
  - “New game” button to reshuffle and reset at any time.  
  - Win banner with moves and time when all pairs are matched.

***

## Tech Stack

- **Frontend:** React (Create React App), JavaScript, JSX.  
- **Styling:** Custom CSS (`styles.css`) for layout, typography, and card styling.  
- **Assets:** Food icons served as local images from the `public/foods` directory.

***

## Project Structure

```text
food-match/
  public/
    foods/
      burger.png
      pizza.png
      sushi.png
      dosa.png
      tacos.png
      icecream.png
  src/
    components/
      FoodCard.js      # Reusable card component
    data/
      foods.js         # Food data and image paths
    App.js             # Game logic, layout, state management
    styles.css         # Main styles for board, cards, buttons
    index.js           # React entry point
  README.md
  package.json
```

***

## Getting Started

### Prerequisites

- Node.js and npm installed (any recent LTS version is fine).

### Installation

```bash
# Clone the repository
git clone <your-repo-url>
cd food-match

# Install dependencies
npm install
```

### Run in development

```bash
npm start
```

- Opens the app at `http://localhost:3000`.  
- Saves to files in `src/` will hot‑reload the browser.

### Build for production

```bash
npm run build
```

- Creates an optimized production build in the `build` folder, ready to be deployed.

---

## Game Logic Overview

- Base card data lives in `FOOD_CARDS` (`src/data/foods.js`).  
- On game start:
  - The list is duplicated, each card gets a unique `uid`, then the list is shuffled.  
  - Cards are stored in React state with `flipped` and `matched` flags.
- When the player flips cards:
  - First click sets `firstChoice`, second click sets `secondChoice` and increments `moves`.  
  - If `id` matches, both cards are marked `matched`. If not, they flip back after a timeout.  
- A timer tracks elapsed seconds from game start; when all cards are matched, `gameOver` becomes true and the result banner appears.

---

## Customization Ideas

- Add more foods and categories by editing `src/data/foods.js`.  
- Add difficulty levels (different board sizes or time limits).  
- Store best scores in `localStorage` or a backend API for a simple leaderboard.  
- Deploy using a CI/CD pipeline (GitHub → Jenkins → AWS CodePipeline → S3) for a complete DevOps story.

***

## License

Specify your chosen license here (for example, MIT), and include attribution for any third‑party icons used (e.g., Flaticon, Icons8, etc.), according to their license terms.

