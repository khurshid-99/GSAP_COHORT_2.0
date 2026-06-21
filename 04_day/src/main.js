import { ScrollTrigger } from "gsap/all";
import "./style.css";
import gsap from "gsap";
import gsapWithCSS from "gsap/all";

gsapWithCSS.registerPlugin(ScrollTrigger);

gsap.set(".image", {
  scale: 0.1,
});

gsap.set(".texts", {
  gap: "50rem",
  opacity: 0,
  fontSize: "1rem"
});

const tl = gsap.timeline({
  scrollTrigger: {
    trigger: ".section_2",
    start: "top top",
    end: "top -100%",
    scrub: true,
    pin: true,
  },
});

tl.to(".image", {
  scale: 1,
  ease: "power4.out",
}).to(
  ".texts",
  {
    gap: "4rem",
    opacity: 1,
    fontSize: "5rem"
  },
  "<",
);
