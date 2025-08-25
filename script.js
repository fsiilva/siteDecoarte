// Ano automático
      document.getElementById("year").textContent = new Date().getFullYear();

      // Mobile menu toggle
      function toggleMenu() {
        const el = document.getElementById("menu");
        if (getComputedStyle(el).display === "none") {
          el.style.display = "flex";
          el.style.flexDirection = "column";
        } else {
          el.style.display = "none";
        }
      }

      // Reveal on scroll
      const io = new IntersectionObserver(
        (entries) => {
          entries.forEach((e) => {
            if (e.isIntersecting) {
              e.target.classList.add("visible");
              io.unobserve(e.target);
            }
          });
        },
        { threshold: 0.15 }
      );
      document.querySelectorAll(".reveal").forEach((el) => io.observe(el));

      // Depoimentos - simples carrossel
      const track = document.getElementById("track");
      const dotsWrap = document.getElementById("dots");
      const slides = Array.from(track.children);
      let index = 0;
      slides.forEach((_, i) => {
        const b = document.createElement("button");
        b.className = "dot" + (i === 0 ? " active" : "");
        b.addEventListener("click", () => go(i));
        dotsWrap.appendChild(b);
      });
      const dots = Array.from(dotsWrap.children);

      function go(i) {
        index = (i + slides.length) % slides.length;
        track.style.transform = `translateX(${-index * 100}%)`;
        dots.forEach((d, di) => d.classList.toggle("active", di === index));
      }
      setInterval(() => go(index + 1), 5500);

      // Acessibilidade: teclado nas setas
      window.addEventListener("keydown", (e) => {
        if (e.key === "ArrowRight") go(index + 1);
        if (e.key === "ArrowLeft") go(index - 1);
      });