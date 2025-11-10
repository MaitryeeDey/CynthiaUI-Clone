const scroll = new LocomotiveScroll({
  el: document.querySelector("#main"),
  smooth: true,
});
function firstPageAnimation() {
  var tl = gsap.timeline();

  tl.from("#nav", {
    y: -10,
    opacity: 0,
    duration: 1.5,
    ease: Expo.easeInOut,
  });
  tl.to(".boundingelem", {
    y: 0,
    // opacity:0,
    duration: 2,
    delay: -1,
    ease: Expo.easeInOut,
    stagger: 0.2,
  });
  tl.from("#herofooter", {
    y: -10,
    opacity: 0,
    delay: -1.3,
    duration: 1.5,
    ease: Expo.easeInOut,
  });
}

var timeout;

function circleScew() {
  var xscale = 1;
  var yscale = 1;

  var Xprev = 0;
  var Yprev = 0;

  window.addEventListener("mousemove", function (dets) {
    clearTimeout(timeout);
    var xdiff = dets.clientX - Xprev;
    var ydiff = dets.clientY - Yprev;

    xscale = gsap.utils.clamp(0.8, 1.2, xdiff);
    yscale = gsap.utils.clamp(0.8, 1.2, ydiff);

    Xprev = dets.clientX;
    Yprev = dets.clientY;

    timeout = setTimeout(function () {
      document.querySelector("#minicircle").style.transform = `translate(${
        dets.clientX
      }px, ${dets.clientY}px) scale(${1}, ${1})`;
    }, 100);

    circleFollower(xscale, yscale);
  });
}

function circleFollower(xscale, yscale) {
  window.addEventListener("mousemove", function (dets) {
    // console.log(dets.clientX, dets.clientY);
    document.querySelector(
      "#minicircle"
    ).style.transform = `translate(${dets.clientX}px, ${dets.clientY}px) scale(${xscale}, ${yscale})`;
  });
}
firstPageAnimation();
circleScew();

document.querySelectorAll(".elim").forEach(function (elim) {
  var rotate = 0;
  var diffrotate = 0;

elim.addEventListener("mouseleave", function (dets) {
    gsap.to(elim.querySelector("img"), {
      opacity: 0,
      ease: Power3,
      duration: 0.5,
     
    });
  });

  elim.addEventListener("mousemove", function (dets) {
    
    var diff = dets.clientY - elim.getBoundingClientRect().top;

    diffrotate = dets.clientX - rotate;
    rotate = dets.clientX;
   

    gsap.to(elim.querySelector("img"), {
      opacity: 1,
      ease: Power3,
      top: diff,
      left: dets.clientX,
      rotate: gsap.utils.clamp(-20,20, diffrotate * 0.8)
    });
  });
});
