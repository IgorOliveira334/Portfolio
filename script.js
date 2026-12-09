
const body = document.body;

const themeButton = document.getElementById("theme-button");
const themeIcon = document.getElementById("theme-icon");
const menuButton = document.getElementById("menu-button");
const navMenu = document.getElementById("nav-menu");
const navLinks = document.querySelectorAll(".nav-link");
const sections = document.querySelectorAll("section");
const progressBar = document.getElementById("progress-bar");
const topButton = document.getElementById("top-button");
const year = document.getElementById("year");
const typingText = document.getElementById("typing-text");
const toast = document.getElementById("toast");
const toastMessage = document.getElementById("toast-message");
const toastIcon = document.getElementById("toast-icon");
const copyButton = document.getElementById("copy-button");

const prefersReducedMotion = window.matchMedia(
  "(prefers-reduced-motion: reduce)"
).matches;

const hasFinePointer = window.matchMedia(
  "(hover: hover) and (pointer: fine)"
).matches;

if (year) {
  year.textContent = new Date().getFullYear();
}

let toastTimer;

function showToast(message, icon = "✓") {
  if (!toast) {
    return;
  }

  if (toastMessage) {
    toastMessage.textContent = message;
  }

  if (toastIcon) {
    toastIcon.textContent = icon;
  }

  toast.classList.add("show");

  clearTimeout(toastTimer);

  toastTimer = setTimeout(function () {
    toast.classList.remove("show");
  }, 2500);
}

function getSavedTheme() {
  try {
    return localStorage.getItem("portfolio-theme");
  } catch (error) {
    return null;
  }
}

function saveTheme(theme) {
  try {
    localStorage.setItem("portfolio-theme", theme);
  } catch (error) {
    return;
  }
}

function updateTheme(theme) {
  const isLight = theme === "light";

  body.classList.toggle("light", isLight);

  if (themeIcon) {
    themeIcon.textContent = isLight ? "☾" : "☀";
  }

  if (themeButton) {
    themeButton.setAttribute(
      "aria-label",
      isLight ? "Ativar tema escuro" : "Ativar tema claro"
    );
  }
}

const savedTheme = getSavedTheme();

updateTheme(savedTheme === "light" ? "light" : "dark");

if (themeButton) {
  themeButton.addEventListener("click", function () {
    const isLight = body.classList.contains("light");
    const newTheme = isLight ? "dark" : "light";

    updateTheme(newTheme);
    saveTheme(newTheme);

    showToast(
      newTheme === "light"
        ? "Modo claro ativado"
        : "Modo escuro ativado",
      newTheme === "light" ? "☀" : "☾"
    );
  });
}

function resetMenuButton() {
  if (!menuButton) {
    return;
  }

  const spans = menuButton.querySelectorAll("span");

  spans.forEach(function (span) {
    span.style.transform = "";
    span.style.opacity = "";
  });
}

function updateMenu(isOpen) {
  if (navMenu) {
    navMenu.classList.toggle("open", isOpen);
  }

  if (menuButton) {
    menuButton.setAttribute(
      "aria-expanded",
      String(isOpen)
    );

    menuButton.setAttribute(
      "aria-label",
      isOpen ? "Fechar menu" : "Abrir menu"
    );

    const spans = menuButton.querySelectorAll("span");

    if (isOpen && spans.length >= 3) {
      spans[0].style.transform =
        "translateY(6px) rotate(45deg)";

      spans[1].style.opacity = "0";

      spans[2].style.transform =
        "translateY(-6px) rotate(-45deg)";
    } else {
      resetMenuButton();
    }
  }
}

if (menuButton && navMenu) {
  menuButton.setAttribute("aria-expanded", "false");
  menuButton.setAttribute("aria-label", "Abrir menu");

  menuButton.addEventListener("click", function () {
    const isOpen = navMenu.classList.contains("open");

    updateMenu(!isOpen);
  });
}

navLinks.forEach(function (link) {
  link.addEventListener("click", function () {
    updateMenu(false);
  });
});

document.addEventListener("keydown", function (event) {
  if (event.key === "Escape") {
    updateMenu(false);
  }
});

document.addEventListener("click", function (event) {
  if (!navMenu || !menuButton) {
    return;
  }

  const clickedInsideMenu = navMenu.contains(event.target);
  const clickedButton = menuButton.contains(event.target);

  if (
    !clickedInsideMenu &&
    !clickedButton &&
    navMenu.classList.contains("open")
  ) {
    updateMenu(false);
  }
});

const words = [
  "desenvolvedor em formação.",
  "estudante de programação.",
  "criador de projetos.",
  "apaixonado por tecnologia."
];

let wordIndex = 0;
let characterIndex = 0;
let deleting = false;

function typeWriter() {
  if (!typingText) {
    return;
  }

  if (prefersReducedMotion) {
    typingText.textContent = words[0];
    return;
  }

  const currentWord = words[wordIndex];

  if (!deleting) {
    characterIndex++;

    typingText.textContent = currentWord.substring(
      0,
      characterIndex
    );

    if (characterIndex === currentWord.length) {
      deleting = true;

      setTimeout(typeWriter, 1800);
      return;
    }
  } else {
    characterIndex--;

    typingText.textContent = currentWord.substring(
      0,
      characterIndex
    );

    if (characterIndex === 0) {
      deleting = false;

      wordIndex = (wordIndex + 1) % words.length;
    }
  }

  const speed = deleting ? 45 : 85;

  setTimeout(typeWriter, speed);
}

typeWriter();

const revealElements = document.querySelectorAll(".reveal");

if (prefersReducedMotion) {
  revealElements.forEach(function (element) {
    element.classList.add("visible");
  });
} else if ("IntersectionObserver" in window) {
  const revealObserver = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          revealObserver.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.12
    }
  );

  revealElements.forEach(function (element) {
    revealObserver.observe(element);
  });
} else {
  revealElements.forEach(function (element) {
    element.classList.add("visible");
  });
}

if ("IntersectionObserver" in window) {
  const sectionObserver = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          const id = entry.target.getAttribute("id");

          navLinks.forEach(function (link) {
            const isActive =
              link.getAttribute("href") === "#" + id;

            link.classList.toggle("active", isActive);

            if (isActive) {
              link.setAttribute("aria-current", "location");
            } else {
              link.removeAttribute("aria-current");
            }
          });
        }
      });
    },
    {
      rootMargin: "-35% 0px -55% 0px"
    }
  );

  sections.forEach(function (section) {
    sectionObserver.observe(section);
  });
}

function updateScroll() {
  const scrollTop = window.scrollY;

  const documentHeight =
    document.documentElement.scrollHeight;

  const windowHeight = window.innerHeight;

  const scrollable = documentHeight - windowHeight;

  const percentage = scrollable > 0
    ? (scrollTop / scrollable) * 100
    : 0;

  if (progressBar) {
    progressBar.style.width = percentage + "%";
  }

  if (topButton) {
    topButton.classList.toggle("show", scrollTop > 500);
  }
}

window.addEventListener("scroll", updateScroll, {
  passive: true
});

updateScroll();

if (topButton) {
  topButton.addEventListener("click", function () {
    window.scrollTo({
      top: 0,
      behavior: prefersReducedMotion ? "auto" : "smooth"
    });
  });
}

if (copyButton) {
  copyButton.addEventListener("click", async function () {
    const text =
      "Olá! Sou Igor Oliveira, formado em Análise e Desenvolvimento de Sistemas e estou desenvolvendo minha carreira em Front-End. Tenho conhecimentos em HTML e CSS e estou aprofundando meus estudos em JavaScript. Também tive contato com PHP, MySQL, MVC, POO, Python, TypeScript e Angular em estudos e projetos.";

    try {
      if (!navigator.clipboard || !window.isSecureContext) {
        throw new Error("Área de transferência indisponível.");
      }

      await navigator.clipboard.writeText(text);

      showToast("Apresentação copiada!", "✓");
    } catch (error) {
      showToast("Não foi possível copiar.", "!");
    }
  });
}

const cards = document.querySelectorAll(
  ".skill-card, .project-card"
);

if (hasFinePointer && !prefersReducedMotion) {
  cards.forEach(function (card) {
    card.addEventListener("mousemove", function (event) {
      const rect = card.getBoundingClientRect();

      const x = event.clientX - rect.left;
      const y = event.clientY - rect.top;

      const centerX = rect.width / 2;
      const centerY = rect.height / 2;

      const rotateX = (y - centerY) / 35;
      const rotateY = (centerX - x) / 35;

      card.style.transform =
        `perspective(800px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-6px)`;
    });

    card.addEventListener("mouseleave", function () {
      card.style.transform = "";
    });
  });
}

const hero = document.querySelector(".hero-content");

if (hero && hasFinePointer && !prefersReducedMotion) {
  hero.addEventListener("mousemove", function (event) {
    const rect = hero.getBoundingClientRect();

    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;

    const moveX = (x - rect.width / 2) / 80;
    const moveY = (y - rect.height / 2) / 80;

    hero.style.transform =
      `translate(${moveX}px, ${moveY}px)`;
  });

  hero.addEventListener("mouseleave", function () {
    hero.style.transform = "";
  });
}
