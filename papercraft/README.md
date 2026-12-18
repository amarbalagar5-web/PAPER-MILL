# PAPERCRAFT

Official e-commerce foundation for **PAPERCRAFT**, an artisanal paper manufacturing and fine stationery company. Built strictly with semantic HTML5, modern CSS3, and Vanilla JavaScript (no external frontend frameworks).

## Project Structure

```text
papercraft/
│
├── index.html          # Semantic HTML5 document and foundation layout
├── css/
│   └── style.css       # Custom CSS3 design tokens, typography, and layout rules
├── js/
│   └── script.js       # Vanilla JS interactivity (navigation toggle, paper grade switcher)
├── assets/
│   ├── images/         # Mill photography and editorial banners
│   ├── products/       # Paper stock and stationery product shots
│   └── icons/          # Custom SVG icons and brand marks
│
└── README.md           # Project overview and setup instructions
```

## Creating This Folder Structure in VS Code

1. Open **VS Code** and select **File > Open Folder...** (or run `mkdir papercraft && code papercraft` in your terminal).
2. In the **Explorer** sidebar (`Ctrl+Shift+E` on Windows/Linux, `Cmd+Shift+E` on macOS):
   - Click the **New File** icon to create `index.html` and `README.md`.
   - Click the **New Folder** icon to create `css`, `js`, and `assets`.
   - Right-click `css` -> **New File** -> `style.css`.
   - Right-click `js` -> **New File** -> `script.js`.
   - Right-click `assets` -> **New Folder** -> create `images`, `products`, and `icons`.
3. Alternatively, create the entire tree in one command using VS Code's integrated terminal (`Ctrl+\``):

```bash
mkdir -p papercraft/css papercraft/js papercraft/assets/images papercraft/assets/products papercraft/assets/icons && touch papercraft/index.html papercraft/css/style.css papercraft/js/script.js papercraft/README.md
```

## Running Locally

Open `index.html` using the **Live Server** extension in VS Code or run the workspace dev server (`npm run dev`).
