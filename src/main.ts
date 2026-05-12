import "./style.scss";
import { animateArtemisiaLogoOnScroll } from "./animations/artemisia";
import { animateImageRevealOnScroll } from "./animations/artemisiaReveal";
import { initCustomCursor } from "./animations/customCursor";
import { animateRatingsOnScroll } from "./animations/ratingsCounter";
import { initSewerMap } from "./animations/sewerMap";
import { animateTurtlesLogo } from "./animations/turtlesLogo";

initSewerMap();
initCustomCursor();
animateTurtlesLogo();
animateArtemisiaLogoOnScroll();
animateImageRevealOnScroll();
animateRatingsOnScroll();
