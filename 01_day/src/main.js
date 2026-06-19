import "./style.css";
import gsap from "gsap";

gsap.to(".box", {
  xPercent: 200,
  duration: 2,
  delay: 0.5,
});

gsap.from(".box_1", {
  xPercent: 200,
  duration: 2,
  delay: 0.5,
});

gsap.fromTo(
  ".box_2",
  {
    xPercent: 200,
  },
  {
    duration: 2,
    delay: 0.5,
    x: 300,
  },
);

gsap.set(".box_3", {
  x: 400,
  y: 40,
  duration: 2,
  delay: 1,
  opacity: 0.5,
});

// custome proprty

const obj = {
  a: 0,
};

gsap.to(obj, {
  a: 100,
  onUpdate: () => {
    console.log(obj.a);
  },
});
