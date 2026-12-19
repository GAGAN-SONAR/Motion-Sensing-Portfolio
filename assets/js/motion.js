(() => {
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const finePointer = window.matchMedia("(pointer: fine)").matches;
  const hero = document.querySelector(".hero");
  const visual = document.querySelector("#heroVisual");
  const glow = document.querySelector("#visualGlow");
  const dot = document.querySelector(".cursor-dot");
  const ring = document.querySelector(".cursor-ring");
  let frame = 0;
  let targetX = 0;
  let targetY = 0;
  let currentX = 0;
  let currentY = 0;

  if (finePointer && !reducedMotion) {
    dot.style.opacity = "1";
    ring.style.opacity = "1";
    window.addEventListener("pointermove", event => {
      dot.style.transform = `translate(${event.clientX - 2.5}px, ${event.clientY - 2.5}px)`;
      ring.animate(
        { transform: `translate(${event.clientX - 17}px, ${event.clientY - 17}px)` },
        { duration: 260, fill: "forwards" }
      );

      const rect = hero.getBoundingClientRect();
      targetX = ((event.clientX - rect.left) / rect.width - 0.5) * 2;
      targetY = ((event.clientY - rect.top) / rect.height - 0.5) * 2;
      glow.style.left = `${(event.clientX - rect.left) / rect.width * 100}%`;
      glow.style.top = `${(event.clientY - rect.top) / rect.height * 100}%`;
      if (!frame) frame = requestAnimationFrame(render);
    }, { passive: true });

    document.querySelectorAll("a, button, input, textarea").forEach(element => {
      element.addEventListener("mouseenter", () => ring.classList.add("hover"));
      element.addEventListener("mouseleave", () => ring.classList.remove("hover"));
    });

    document.querySelectorAll(".magnetic").forEach(button => {
      button.addEventListener("mousemove", event => {
        const rect = button.getBoundingClientRect();
        const x = (event.clientX - rect.left - rect.width / 2) * 0.12;
        const y = (event.clientY - rect.top - rect.height / 2) * 0.12;
        button.style.transform = `translate(${x}px, ${y}px)`;
      });
      button.addEventListener("mouseleave", () => { button.style.transform = ""; });
    });
  }

  function render() {
    currentX += (targetX - currentX) * 0.08;
    currentY += (targetY - currentY) * 0.08;
    visual.style.transform = `rotateY(${currentX * 8}deg) rotateX(${currentY * -5}deg) translate3d(${currentX * 8}px, ${currentY * 5}px, 0)`;
    hero.querySelectorAll("[data-depth]").forEach(layer => {
      if (layer === visual) return;
      const depth = Number(layer.dataset.depth || 0);
      layer.style.transform = `translate3d(${currentX * depth * 10}px, ${currentY * depth * 8}px, 0)`;
    });
    if (Math.abs(targetX - currentX) > 0.01 || Math.abs(targetY - currentY) > 0.01) {
      frame = requestAnimationFrame(render);
    } else {
      frame = 0;
    }
  }

  if (!reducedMotion) {
    let touchStartX = 0;
    let touchStartY = 0;
    visual.addEventListener("touchstart", event => {
      touchStartX = event.touches[0].clientX;
      touchStartY = event.touches[0].clientY;
    }, { passive: true });
    visual.addEventListener("touchmove", event => {
      const dx = event.touches[0].clientX - touchStartX;
      const dy = event.touches[0].clientY - touchStartY;
      targetX = Math.max(-1, Math.min(1, dx / 150));
      targetY = Math.max(-1, Math.min(1, dy / 150));
      if (!frame) frame = requestAnimationFrame(render);
    }, { passive: true });
  }
})();
