import { gsap } from "gsap";
import './style.scss'

const letters = gsap.utils.toArray<SVGPathElement>(".logoLetter");

gsap.from(letters, {
  y: 24,
  opacity: 0,
  filter: "blur(10px)",
  duration: 0.8,
  stagger: {
    each: 0.045,
    from: "random",
  },
  ease: "power3.out",
});

letters.forEach((letter) => {
  gsap.to(letter, {
    x: () => gsap.utils.random(-3, 3),
    y: () => gsap.utils.random(-2, 2),
    rotate: () => gsap.utils.random(-1.5, 1.5),
    duration: () => gsap.utils.random(2, 4),
    repeat: -1,
    yoyo: true,
    ease: "sine.inOut",
  });
});