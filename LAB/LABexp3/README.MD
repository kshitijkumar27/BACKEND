# Experiment 03: Create a Responsive Web Page with HTML and CSS

## Objective

Build a **responsive web page from scratch** using HTML5, CSS3, Flexbox, Grid, and Media Queries without using any external CSS framework.

## Overview

This experiment demonstrates how a web page can automatically adapt its layout according to different screen sizes.

The page contains:

- Responsive navigation bar
- Header section
- Responsive card layout
- CSS Grid
- Flexbox
- Media Queries
- Desktop, tablet, and mobile layouts
- Footer

## Technologies Used

- HTML5
- CSS3
- CSS Flexbox
- CSS Grid
- Media Queries

No external CSS framework is required.

## Responsive Design

The experiment uses different layouts depending on the screen width.

| Device | Screen Width | Card Layout |
|---|---:|---|
| Desktop | Above 768px | 3 Columns |
| Tablet | 481px – 768px | 2 Columns |
| Mobile | Up to 480px | 1 Column |

## Desktop Layout

The default layout displays three cards in three equal columns.

```css id="7m4nkj"
.container {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 20px;
}
```

## Tablet Layout

At a maximum screen width of `768px`, the card layout changes from three columns to two columns.

```css id="6nrt2a"
@media (max-width: 768px) {
    .container {
        grid-template-columns: repeat(2, 1fr);
    }
}
```

The navigation spacing and header font size are also adjusted for smaller screens.

## Mobile Layout

At a maximum screen width of `480px`, the cards are displayed in a single column.

```css id="flx8by"
@media (max-width: 480px) {
    .container {
        grid-template-columns: 1fr;
    }

    nav {
        flex-direction: column;
        gap: 10px;
    }
}
```

The navigation also changes to a vertical arrangement, and navigation items can wrap according to the available screen width.

## Page Structure

The responsive web page consists of:

### Navigation Bar

Contains:

- Home
- About
- Services
- Contact

Flexbox is used to arrange the website logo and navigation links.

### Header

Displays the page heading and instructs the user to resize the browser window to observe the responsive behavior.

### Cards

Three cards are displayed using CSS Grid.

Their layout automatically changes according to the screen size:

**Desktop:** 3 columns  
**Tablet:** 2 columns  
**Mobile:** 1 column

### Footer

A simple footer is displayed at the bottom of the page.

## Project Structure

```text id="k5z8an"
LABexp3/
│
├── index.html
└── README.md
```

## How to Run

1. Open the `LABexp3` folder in Visual Studio Code.
2. Open `index.html`.
3. Open the file using a web browser or the VS Code Live Server extension.
4. Resize the browser window.
5. Observe how the navigation and cards automatically adjust according to the screen width.

## Key Concepts Demonstrated

- Responsive Web Design
- HTML5 page structure
- CSS3 styling
- Flexbox
- CSS Grid
- Media Queries
- Responsive navigation
- Desktop-first responsive layout
- Breakpoints
- Adaptive card layouts

## Result

Successfully created a responsive web page using **HTML5 and CSS3**. The page automatically changes from a three-column desktop layout to a two-column tablet layout and finally to a single-column mobile layout using CSS Media Queries.

---

**Kshitij Kumar**  
**SAP ID: 590011593**