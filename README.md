# Artemisia — The Fifth Turtle

![AI-generated Artemisia](./public/screenshots/artemisia.png)

**Artemisia — The Fifth Turtle** is a visual web experiment created for the course *Grafiska verktyg för gränssnittsdesign*.

The project is built around a fictional fifth Teenage Mutant Ninja Turtle member: **Artemisia**. The page combines AI-generated imagery, SVG graphics, outlined custom typography, GSAP animation and an interactive sewer map inspired by comic books, arcade UI and retro game character profiles.


**[View the live project](https://medieinstitutet.github.io/fed25d-grafiska-verktyg-individuell-LolloLicense/)**


## About the concept

The idea was to create a playful character reveal page where Artemisia is introduced as a fictional fifth turtle member. The visual direction is inspired by sewer maps, arcade-style character stats, comic book energy and slightly chaotic retro UI.

The page includes:

- a character reveal section
- animated SVG logotypes
- rating bars with animated values
- an interactive sewer map with scalable SVG markers
- AI-generated imagery used for visual worldbuilding

---

## AI-generated imagery

![AI-generated night patrol image](./src/assets/images/turtlesGroupPhoto.jpg)

This project includes several DALL·E-generated images, including the character reveal, the sewer map background and the night patrol group image.

The images were used as concept assets to support the visual direction and worldbuilding of the page.

---

## SVG, animation and interactive map

![Turtles title animation](./public/screenshots/turtlesTitleAnimation.gif)

The project includes several SVG elements created and edited as scalable vector graphics.

The SVG animation was created with GSAP. Individual SVG paths are targeted in TypeScript and animated on scroll, making the logotype feel more connected to the character reveal.

![Sewer map preview](./public/screenshots/map.png)

The sewer map uses a raster image as the background inside an SVG document, while the interactive SVG markers are placed on top in the same `viewBox`. This allows the map and markers to scale together while keeping their correct positions across different screen sizes.

Each marker uses:

- `transform="translate(x y)"` for positioning
- `tabindex="0"` for keyboard access
- `role="button"` and `aria-label` for accessibility
- `data-text` for tooltip content

The map tooltips can be triggered by hover, click/tap and keyboard interaction.

---
## Built with

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![SCSS](https://img.shields.io/badge/SCSS-CC6699?style=for-the-badge&logo=sass&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-646CFF?style=for-the-badge&logo=vite&logoColor=white)
![GSAP](https://img.shields.io/badge/GSAP-88CE02?style=for-the-badge&logo=greensock&logoColor=white)

---
## Tools

![DALL·E](https://img.shields.io/badge/DALL·E-AI%20Image%20Generation-111111?style=for-the-badge&logo=openai&logoColor=white)
![SVG](https://img.shields.io/badge/SVG-Graphics%20%26%20Animation-FFB13B?style=for-the-badge&logo=svg&logoColor=white)
![Figma](https://img.shields.io/badge/Figma-Design%20%26%20Layout-F24E1E?style=for-the-badge&logo=figma&logoColor=white)
![Biome](https://img.shields.io/badge/Biome-Code%20Quality-60A5FA?style=for-the-badge)
![GifCap](https://img.shields.io/badge/GifCap-Screen%20Recording-66B926?style=for-the-badge)

---

## What I practiced

This project focused on combining design tools and frontend techniques, especially:

- generating and using AI images in a web concept
- understanding image formats and when to use raster vs. SVG
- outlining text in SVG so custom typography keeps its appearance
- animating SVG paths with GSAP
- placing interactive SVG markers over an image using a shared `viewBox`

---