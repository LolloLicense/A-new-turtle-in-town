import './style.scss'
import { animateTurtlesLogo } from './animations/turtlesLogo';
import { animateArtemisiaLogoOnScroll } from "./animations/artemisia";
import { animateImageRevealOnScroll } from './animations/artemisiaReveal';
import { animateRatingsOnScroll } from './animations/ratingsCounter';
import { initCustomCursor } from './animations/customCursor';


initCustomCursor();
animateTurtlesLogo();
animateArtemisiaLogoOnScroll();
animateImageRevealOnScroll();
animateRatingsOnScroll();