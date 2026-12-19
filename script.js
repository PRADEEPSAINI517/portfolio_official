const header = document.querySelector(".site-header");
const toggle = document.querySelector(".nav-toggle");
const links = document.querySelector(".nav-links");
const navAnchors = document.querySelectorAll(".nav-links a");
const skillsBento = document.querySelector(".skills-bento");
const form = document.forms["submit-to-google-sheet"];
const msg = document.getElementById("msg");

const scriptURL =
  "https://script.google.com/macros/s/AKfycbw4mkZbritEAQHa9kmhsa1lw_6DspBTcIy6eLNeToKvHINsada8KUF71kf4rLIHV02VVQ/exec";

window.addEventListener("scroll", () => {
  header?.classList.toggle("scrolled", window.scrollY > 12);
});

toggle?.addEventListener("click", () => {
  const open = links?.classList.toggle("open");
  toggle.setAttribute("aria-expanded", String(Boolean(open)));
});

navAnchors.forEach((anchor) => {
  anchor.addEventListener("click", () => {
    links?.classList.remove("open");
    toggle?.setAttribute("aria-expanded", "false");
    navAnchors.forEach((item) => item.classList.remove("active"));
    anchor.classList.add("active");
  });
});

if (skillsBento && "IntersectionObserver" in window) {
  const cards = skillsBento.querySelectorAll(".skill-card");
  cards.forEach((card, i) => {
    card.style.opacity = "0";
    card.style.transform = "translateY(14px)";
    card.style.transition = `opacity 0.45s ease ${i * 55}ms, transform 0.45s ease ${i * 55}ms, border-color 0.22s ease, box-shadow 0.22s ease`;
  });

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          cards.forEach((card) => {
            card.style.opacity = "1";
            card.style.transform = "translateY(0)";
          });
          observer.unobserve(skillsBento);
        }
      });
    },
    { threshold: 0.15 }
  );
  observer.observe(skillsBento);
}

if (form) {
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    fetch(scriptURL, { method: "POST", body: new FormData(form) })
      .then((response) => {
        if (msg) {
          msg.className = "success";
          msg.innerHTML = "Thank You, I will contact you shortly !! ";
          setTimeout(() => {
            msg.innerHTML = "";
            msg.className = "";
          }, 5000);
        }
        form.reset();
      })
      .catch((error) => {
        console.error("Error!", error.message);
        if (msg) {
          msg.className = "error";
          msg.innerHTML = "Something went wrong. Please try again.";
        }
      });
  });
}

const typedRole = document.getElementById("typed-role");

if (typedRole) {
  const roles = ["Java Full Stack Developer", "Web Developer"];
  let roleIndex = 0;
  let charIndex = roles[0].length;
  let isDeleting = true;

  function typeEffect() {
    const currentRole = roles[roleIndex];

    if (isDeleting) {
      charIndex--;
      typedRole.textContent = currentRole.substring(0, charIndex);
    } else {
      charIndex++;
      typedRole.textContent = currentRole.substring(0, charIndex);
    }

    let speed = isDeleting ? 55 : 95;

    if (!isDeleting && charIndex === currentRole.length) {
      speed = 1800;
      isDeleting = true;
    } else if (isDeleting && charIndex === 0) {
      isDeleting = false;
      roleIndex = (roleIndex + 1) % roles.length;
      speed = 350;
    }

    setTimeout(typeEffect, speed);
  }

  setTimeout(typeEffect, 1500);
}