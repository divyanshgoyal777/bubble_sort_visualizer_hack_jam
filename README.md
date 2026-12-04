# 🫧 Bubble Sort Visualizer

An interactive Bubble Sort visualization tool built using **JavaScript and Raylib** as part of Hack Jam.

**Team Members:** Divyansh Goyal & Vyshnavi Narala

---

## Overview

Bubble Sort Visualizer is an interactive tool designed to demonstrate how the Bubble Sort algorithm works through graphical visualization.

Users can enter their own numbers and watch the sorting process unfold through animated bars.

Instead of displaying only the final sorted array, the application visualizes individual comparisons and swaps, helping users understand how the algorithm gradually sorts the elements.

## Objectives

- Make learning Bubble Sort interactive and intuitive.
- Visualize comparisons and swaps step by step.
- Demonstrate how elements move during sorting.
- Connect algorithmic concepts with graphical programming.

## Features

- **Custom Input:** Enter numbers to visualize.
- **Bar Chart Visualization:** Represent numbers using vertical bars.
- **Comparison Highlighting:** Highlight the elements currently being compared.
- **Swap Animation:** Visually animate elements when their positions are exchanged.
- **Step-by-Step Execution:** Reproduce the sorting process using recorded operations.
- **Sorting Progress:** Observe how the array gradually becomes sorted.

## How It Works

The application follows three main stages:

**1. Input Collection**

Users enter the numbers they want to sort through the Raylib interface.

**2. Sorting & Step Generation**

The Bubble Sort algorithm processes the array and records every comparison and swap in a collection of steps.

**3. Visualization & Animation**

Raylib uses the recorded steps to draw the bars, highlight comparisons, and animate swaps until the array is completely sorted.

```text
User Input
    |
    v
Bubble Sort Algorithm
    |
    v
Recorded Sorting Steps
    |
    v
Raylib Visualization
    |
    v
Animated Bar Chart
    |
    v
Sorted Array
```

## Algorithm

**Bubble Sort**

Bubble Sort is a comparison-based sorting algorithm that repeatedly compares adjacent elements and swaps them if they are in the wrong order.

### Time Complexity

| Case | Complexity |
|---|---|
| Best Case (optimized) | O(n) |
| Average Case | O(n²) |
| Worst Case | O(n²) |

**Space Complexity:** O(1) auxiliary space for the sorting algorithm itself. The visualization's recorded steps require additional memory.

## Tech Stack

- **JavaScript** — Sorting logic, step generation, and application functionality.
- **Raylib** — Graphical interface, bar rendering, and animations.

## Team

| Member | Role |
|---|---|
| Divyansh Goyal | Development |
| Vyshnavi Narala | Development |

---

**Built with JavaScript & Raylib ❤️**

*Hack Jam Project*