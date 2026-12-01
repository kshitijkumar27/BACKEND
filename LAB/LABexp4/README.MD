# Experiment 04: Create Responsive Web Pages with Bootstrap and Tailwind CSS

## Objective

Build the same responsive web page using two CSS frameworks — **Bootstrap and Tailwind CSS** — and understand their philosophies, commonly used classes, responsive design approaches, and tradeoffs.

## Overview

This experiment explores framework-based responsive web development.

The provided implementation demonstrates the **Tailwind CSS** version of a responsive website. Tailwind follows a **utility-first approach**, where styling is applied directly to HTML elements using predefined utility classes.

The responsive page contains:

- Navigation bar
- Responsive hero section
- Call-to-action buttons
- Responsive image
- Service card grid
- Hover effects
- Responsive breakpoints
- Footer

## Technologies Used

- HTML5
- Tailwind CSS
- Tailwind CDN
- Responsive Web Design

The Tailwind CSS framework is loaded using:

```html id="pxg7l2"
<script src="https://cdn.tailwindcss.com"></script>
```

## Tailwind CSS Approach

Tailwind CSS uses small utility classes that can be combined directly inside HTML.

For example:

```html id="q9fk41"
<h1 class="text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
    Welcome to MySite
</h1>
```

Here:

- `text-4xl` defines the default text size.
- `lg:text-5xl` increases the text size on large screens.
- `font-bold` makes the text bold.
- `text-gray-900` sets the text color.
- `mb-6` adds bottom margin.

## Responsive Design

Tailwind uses responsive prefixes such as:

- `md:` — Medium screens
- `lg:` — Large screens

The page automatically changes its layout according to the available screen width.

### Responsive Hero Section

```html id="agq2sc"
<section class="max-w-6xl mx-auto px-4 py-16 flex flex-col lg:flex-row items-center gap-12">
```

By default:

```text id="dwptmh"
flex-col
```

places the hero content vertically.

On larger screens:

```text id="wrd3l7"
lg:flex-row
```

changes the layout to a horizontal arrangement.

## Responsive Card Grid

The service cards use:

```html id="26uxo2"
<div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
```

This produces the following responsive behavior:

| Screen Size | Layout |
|---|---|
| Small | 1 Column |
| Medium | 2 Columns |
| Large | 3 Columns |

This is achieved entirely through Tailwind's responsive utility classes.

## Navigation Bar

The navigation bar contains:

- Home
- About
- Services
- Contact

Flexbox utilities are used to arrange the website name and navigation links.

Example:

```html id="khq7xa"
<div class="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
```

## Hero Section

The hero section contains:

- Main heading
- Description
- Get Started button
- Learn More button
- Responsive image

The layout changes from vertical to horizontal on larger screens.

## Service Cards

Three service cards are included:

### Web Design

Represents responsive website design using modern frameworks and practices.

### Development

Represents full-stack development using technologies such as Node.js and Python.

### SEO

Represents website optimization for search engines and organic traffic.

## Hover Effects

Tailwind utility classes are also used to create interactive hover effects.

For example:

```html id="g3vquq"
hover:bg-blue-700
```

changes the button background when the user moves the pointer over it.

The cards use:

```html id="awkr5z"
hover:shadow-lg transition-shadow
```

to provide a smooth shadow transition.

## Bootstrap and Tailwind CSS

The objective of this experiment is to understand two different approaches to framework-based styling.

| Bootstrap | Tailwind CSS |
|---|---|
| Component-oriented framework | Utility-first framework |
| Provides predefined UI components | Provides utility classes |
| Uses classes such as `container`, `row`, and `col` | Uses classes such as `flex`, `grid`, `px-4`, and `text-xl` |
| Useful for quickly building standard interfaces | Useful for creating highly customized interfaces |

## Project Structure

```text id="ujy7el"
LABexp4/
│
├── index.html
└── README.md
```

## How to Run

1. Open the `LABexp4` folder in Visual Studio Code.
2. Open `index.html`.
3. Ensure that an internet connection is available because Tailwind CSS is loaded through a CDN.
4. Open the page in a browser or use the VS Code **Live Server** extension.
5. Resize the browser window.
6. Observe how the hero section and service cards adapt to different screen sizes.

## Key Concepts Demonstrated

- CSS Frameworks
- Tailwind CSS
- Utility-first CSS
- Responsive Web Design
- Responsive breakpoints
- Flexbox
- CSS Grid
- Responsive typography
- Hover states
- Transitions
- Responsive images
- Card-based layouts

## Result

Successfully created a responsive web page using **Tailwind CSS** and demonstrated framework-based responsive design using utility classes, Flexbox, Grid, responsive breakpoints, hover effects, and transitions.

The experiment also introduces the conceptual differences between **Bootstrap's component-based approach** and **Tailwind CSS's utility-first approach**.

---

**Kshitij Kumar**  
**SAP ID: 590011593**