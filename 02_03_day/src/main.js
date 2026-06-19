import { CustomEase, Power1, SteppedEase } from "gsap/all";
import "./style.css";
import gsap from "gsap";

const tl = gsap.timeline();

function box() {
  tl.to(".box_1", {
    xPercent: 900,
    duration: 1.5,
    delay: 0.5,
    ease: CustomEase.create(
      "custom",
      "M0,0 C0.02,0.04 0.18,-0.059 0.245,0 0.362,0.107 0.269,0.226 0.343,0.351 0.375,0.407 0.446,0.381 0.446,0.526 0.446,0.623 0.44,0.69 0.547,0.793 0.589,0.833 0.652,0.948 0.709,0.902 0.964,0.689 0.91,1 1,1 ",
    ),
  })
    .to(".box_2", {
      xPercent: 900,
      duration: 1.5,
      ease: "expo.inOut",
    })
    .to(
      ".box_3",
      {
        xPercent: 900,
        duration: 1.5,
        ease: "Power2.easeIn",
      },
      "-=1.4",
    )
    .to(".box_4", {
      xPercent: 900,
      duration: 1.5,
      ease: Power1.easeOut,
    })
    .to(
      ".box_5",
      {
        xPercent: 900,
        duration: 1.5,
        ease: Power1.easeOut,
      },
      "<",
    );
}

// box()

tl.to(".s", {
  xPercent: 1000,
  duration: 1.5,
  stagger: {
    each: 0.2,
    from: "random",
  },
});

const myName = document.querySelector(".my_name");

const letter = myName.innerHTML.split("");

myName.innerHTML = "";
letter.forEach((l) => {
  const span = document.createElement("span");
  span.innerHTML = l;

  myName.appendChild(span);
});

const spans = document.querySelectorAll("span");

tl.from(spans, {
  yPercent: 400,
  duration: .6,
  ease: "Power3.easeIn",
  stagger: {
    each: 0.2,
    from: "random",
  },
});
