const revealItems = document.querySelectorAll(".reveal");

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  },
  {
    threshold: 0.18,
  }
);

revealItems.forEach((item) => observer.observe(item));

const canvas = document.getElementById("noiseLayer");
const context = canvas.getContext("2d");
let animationFrameId = 0;

function resizeCanvas() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}

function renderNoise() {
  const { width, height } = canvas;
  const imageData = context.createImageData(width, height);
  const buffer = imageData.data;

  for (let index = 0; index < buffer.length; index += 4) {
    const value = Math.random() * 255;
    buffer[index] = value;
    buffer[index + 1] = value;
    buffer[index + 2] = value;
    buffer[index + 3] = 24;
  }

  context.putImageData(imageData, 0, 0);
  animationFrameId = window.requestAnimationFrame(renderNoise);
}

window.addEventListener("resize", resizeCanvas);
resizeCanvas();
renderNoise();

window.addEventListener("beforeunload", () => {
  if (animationFrameId) {
    window.cancelAnimationFrame(animationFrameId);
  }
});
