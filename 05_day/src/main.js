import "./style.css";

import { gsap } from "gsap";

import { Draggable } from "gsap/Draggable";
import { Flip } from "gsap/Flip";
import { InertiaPlugin } from "gsap/InertiaPlugin";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";

gsap.registerPlugin(Draggable, Flip, InertiaPlugin, ScrollTrigger, SplitText);

function splitText(params) {
  const texts = new SplitText(".section_1 h1", {
    type: "chars, words, lines",
    wordsClass: "title_text",
  });

  gsap.from(texts.chars, {
    yPercent: 100,
    opacity: 0,
    duration: 1.5,
    ease: "expo.out",
    stagger: {
      from: "edges",
      each: ".09",
    },
  });
}

// splitText();

Draggable.create(".box", {
  bounds: ".section_2",
  // type: "x,y",
  edgeResistance: 0.1,
  inertia: true,
  dragResistance: 0.5,
  // bounds:{
  //   max: ,
  //   min: ,
  //   maxX: ,
  //   maxY: ,
  // }
});

const img1 = document.querySelector(".img_1");
const img2 = document.querySelector(".img_2");

img1.addEventListener("click", () => {
  const state1 = Flip.getState(img1);
  const state2 = Flip.getState(img2);

  document.querySelector(".image_gallery").appendChild(img2);
  document.querySelector(".image_show_section").appendChild(img1);

  Flip.from(state1, {
    duration: 1,
    ease: "power4.inOut",
    absolute: true,
    scale: true,
  });
  Flip.from(state2, {
    duration: 1,
    ease: "power4.inOut",
    absolute: true,
    scale: true,
  });
});
