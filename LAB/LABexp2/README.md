# Experiment 2: Create a Web Page with All Types of Cascading Style Sheets

## Course Outcome Mapped

**CO2:** Create and build web pages and applications.

## Objective

The objective of this experiment is to understand and implement different types of Cascading Style Sheets (CSS) and use CSS techniques for styling, layout, responsiveness, selectors, and animations.

## Learning Objectives

After completing this experiment, students will be able to:

1. Understand the three types of CSS: **Inline, Internal, and External CSS**
2. Apply CSS styling to HTML elements using different selector types
3. Implement responsive design principles using CSS
4. Differentiate between **class, ID, and element selectors**
5. Use the **CSS Box Model** for layout management
6. Apply **Flexbox and Grid** for modern layouts
7. Understand **CSS specificity and inheritance**
8. Implement **CSS animations and transitions**

## Types of CSS Demonstrated

### 1. Inline CSS

CSS is applied directly to an HTML element using the `style` attribute.

```html id="7djh11"
<p style="color: blue;">Inline CSS Example</p>
```

### 2. Internal CSS

CSS is written inside a `<style>` element within the HTML document.

```html id="n72xmb"
<style>
    p {
        color: blue;
    }
</style>
```

### 3. External CSS

CSS is stored in a separate stylesheet and linked to the HTML document.

```html id="9c3qwd"
<link rel="stylesheet" href="styles.css">
```

## Requirements / Tools

| Component | Specification |
|---|---|
| Operating System | Windows 10/11, macOS, or Linux |
| Browser | Google Chrome v90+, Mozilla Firefox v88+, or Microsoft Edge v90+ |
| Code Editor | Visual Studio Code (Live Server extension recommended) |
| Browser DevTools | Chrome DevTools / Firefox Developer Tools |
| CSS Frameworks (Optional) | Bootstrap 5, Tailwind CSS |

## Project Structure

```text id="1y6e8j"
LABexp2/
│
├── index-external.html
├── index-internal.html
├── index-inline.html
├── index-selectors.html
├── index-layout.html
├── index-animations.html
├── styles.css
└── README.md
```

## Files

### `index-inline.html`
Demonstrates the use of **Inline CSS** where styles are applied directly to individual HTML elements.

### `index-internal.html`
Demonstrates **Internal CSS** using a `<style>` section within the HTML document.

### `index-external.html`
Demonstrates **External CSS** by connecting the HTML page to the separate `styles.css` stylesheet.

### `index-selectors.html`
Demonstrates different CSS selectors such as element, class, and ID selectors.

### `index-layout.html`
Demonstrates CSS layout techniques, including the box model and modern layout concepts such as Flexbox and Grid.

### `index-animations.html`
Demonstrates CSS animations and transitions.

### `styles.css`
Contains the external CSS rules used by the external stylesheet example.

## How to Run

1. Open the experiment folder in **Visual Studio Code**.
2. Open any of the HTML files.
3. Run the file using the **Live Server** extension or open it directly in a web browser.
4. Compare the different pages to understand how different CSS techniques affect HTML elements.
5. Use Browser DevTools to inspect and modify CSS properties.

## Concepts Covered

- Inline CSS
- Internal CSS
- External CSS
- CSS Selectors
- Class Selectors
- ID Selectors
- Element Selectors
- CSS Specificity
- CSS Inheritance
- CSS Box Model
- Flexbox
- CSS Grid
- Responsive Design
- CSS Transitions
- CSS Animations

## Result

Successfully created web pages demonstrating different types of Cascading Style Sheets and applied CSS selectors, layouts, responsive design techniques, animations, and transitions.

---

**Kshitij Kumar**  
**SAP ID: 590011593**