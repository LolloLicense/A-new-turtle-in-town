import "./style.scss";
import { animateArtemisiaLogoOnScroll } from "./animations/artemisia";
import { animateImageRevealOnScroll } from "./animations/artemisiaReveal";
import { initCustomCursor } from "./animations/customCursor";
import { animateRatingsOnScroll } from "./animations/ratingsCounter";
import { animateTurtlesLogo } from "./animations/turtlesLogo";

initCustomCursor();
animateTurtlesLogo();
animateArtemisiaLogoOnScroll();
animateImageRevealOnScroll();
animateRatingsOnScroll();
