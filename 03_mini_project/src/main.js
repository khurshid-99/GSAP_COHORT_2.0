import "./style.css";

import gsap from "gsap";

const h1 = document.querySelector(".loding h1");
const img = document.querySelector(".hero img");

const nameContainer = document.querySelector(".name");
const wellcomeContainer = document.querySelector(".wellcome");
const proggess = document.querySelector(".proggess");

function splitText1(element) {
  const letters = element.innerHTML.split("");
  // console.log(letters);
  element.innerHTML = "";
  letters.forEach((letter) => {
    const span = document.createElement("span");
    span.innerHTML = letter === " " ? "&nbsp;" : letter;
    element.appendChild(span);
  });
}
splitText1(wellcomeContainer);
splitText1(nameContainer);
let counter = 0;

const setinterval = setInterval(() => {
  counter++;

  if (counter === 100) {
    clearInterval(setinterval);
    lodingAnimation();
  }
  // console.log(counter);

  h1.innerHTML = counter + "%";
  proggess.style.width = `${counter}%`;
}, 30);

const wellcome = document.querySelectorAll(".wellcome span");
const name = document.querySelectorAll(".name span");

function lodingAnimation() {
  const tl = gsap.timeline();
  tl.to(".loding", {
    yPercent: -100,
    duration: 0.6,
    ease: "power3.inOut",
    opacity: 0.5,
  })
    .to(
      h1,
      {
        opacity: 0,
        duration: 0.2,
      },
      "-=.5",
    )
    .from(
      img,
      {
        scale: 1.5,
        duration: 0.7,
      },
      "-=.4",
    )
    .from(
      wellcome,
      {
        yPercent: 100,
        duration: 0.6,
        stagger: {
          from: "center",
          each: 0.1,
        },
      },
      "-=.2",
    )
    .from(
      name,
      {
        yPercent: 100,
        duration: 0.6,
        stagger: {
          from: "edges",
          each: 0.1,
        },
      },
      "-=.8",
    );
}
