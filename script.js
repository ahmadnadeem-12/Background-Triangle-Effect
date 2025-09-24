particlesJS("particles-js", {
  particles: {
    number: { value: 90 },
    color: { value: "#ffffff" },
    shape: { type: "triangle" },
    opacity: { value: 0.8 },
    size: { value: 5 },
    line_linked: {
      enable: true,
      distance: 150,
      color: "#ffffff",
      opacity: 0.5,
      width: 1
    },
    move: { 
      enable: true, 
      speed: 2,
      out_mode: "out"
    }
  },
  interactivity: {
    detect_on: "canvas",
    events: {
      onhover: { enable: true, mode: "repulse" }, // 👈 mouse naal door bhaagange
      onclick: { enable: false }
    },
    modes: {
      repulse: { distance: 150, duration: 0.4 } // 👈 mouse door aunda, particles hor jaga connect karde
    }
  },
  retina_detect: true
});
