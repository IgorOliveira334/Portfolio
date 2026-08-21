/* =========================================
   ELEMENTOS
========================================= */

const body = document.body;

const themeButton =
  document.getElementById("theme-button");

const themeIcon =
  document.getElementById("theme-icon");

const menuButton =
  document.getElementById("menu-button");

const navMenu =
  document.getElementById("nav-menu");

const navLinks =
  document.querySelectorAll(".nav-link");

const sections =
  document.querySelectorAll("section");

const progressBar =
  document.getElementById("progress-bar");

const topButton =
  document.getElementById("top-button");

const year =
  document.getElementById("year");

const typingText =
  document.getElementById("typing-text");

const toast =
  document.getElementById("toast");

const toastMessage =
  document.getElementById("toast-message");

const toastIcon =
  document.getElementById("toast-icon");

const copyButton =
  document.getElementById("copy-button");

const skillCards =
  document.querySelectorAll(".skill-card");


/* =========================================
   ANO AUTOMÁTICO
========================================= */

if (year) {
  year.textContent = new Date().getFullYear();
}


/* =========================================
   TEMA
========================================= */

const savedTheme =
  localStorage.getItem("portfolio-theme");

if (savedTheme === "light") {
  body.classList.add("light");

  if (themeIcon) {
    themeIcon.textContent = "☾";
  }
} else {
  body.classList.remove("light");

  if (themeIcon) {
    themeIcon.textContent = "☀";
  }
}

if (themeButton) {
  themeButton.addEventListener("click", function () {

    body.classList.toggle("light");

    const isLight =
      body.classList.contains("light");

    if (isLight) {

      themeIcon.textContent = "☾";

      localStorage.setItem(
        "portfolio-theme",
        "light"
      );

      showToast(
        "Modo claro ativado",
        "☀"
      );

    } else {

      themeIcon.textContent = "☀";

      localStorage.setItem(
        "portfolio-theme",
        "dark"
      );

      showToast(
        "Modo escuro ativado",
        "☾"
      );
    }
  });
}


/* =========================================
   MENU MOBILE
========================================= */

function resetMenuButton() {

  if (!menuButton) {
    return;
  }

  const spans =
    menuButton.querySelectorAll("span");

  spans.forEach(function (span) {
    span.style.transform = "";
    span.style.opacity = "";
  });
}

if (menuButton && navMenu) {

  menuButton.addEventListener(
    "click",
    function () {

      const isOpen =
        navMenu.classList.toggle("open");

      menuButton.setAttribute(
        "aria-expanded",
        String(isOpen)
      );

      const spans =
        menuButton.querySelectorAll("span");

      if (isOpen) {

        spans[0].style.transform =
          "translateY(6px) rotate(45deg)";

        spans[1].style.opacity = "0";

        spans[2].style.transform =
          "translateY(-6px) rotate(-45deg)";

      } else {

        resetMenuButton();

      }
    }
  );
}

navLinks.forEach(function (link) {

  link.addEventListener(
    "click",
    function () {

      if (navMenu) {
        navMenu.classList.remove("open");
      }

      if (menuButton) {
        menuButton.setAttribute(
          "aria-expanded",
          "false"
        );
      }

      resetMenuButton();
    }
  );

});


/* =========================================
   TEXTO DIGITANDO
========================================= */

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

  const currentWord =
    words[wordIndex];

  if (!deleting) {

    characterIndex++;

    typingText.textContent =
      currentWord.substring(
        0,
        characterIndex
      );

    if (
      characterIndex ===
      currentWord.length
    ) {

      deleting = true;

      setTimeout(
        typeWriter,
        1800
      );

      return;
    }

  } else {

    characterIndex--;

    typingText.textContent =
      currentWord.substring(
        0,
        characterIndex
      );

    if (characterIndex === 0) {

      deleting = false;

      wordIndex =
        (wordIndex + 1) %
        words.length;
    }
  }

  const speed =
    deleting
      ? 45
      : 85;

  setTimeout(
    typeWriter,
    speed
  );
}

typeWriter();


/* =========================================
   REVEAL DAS SEÇÕES
========================================= */

const revealElements =
  document.querySelectorAll(".reveal");

if ("IntersectionObserver" in window) {

  const revealObserver =
    new IntersectionObserver(
      function (entries) {

        entries.forEach(
          function (entry) {

            if (entry.isIntersecting) {

              entry.target.classList.add(
                "visible"
              );

              revealObserver.unobserve(
                entry.target
              );
            }
          }
        );

      },
      {
        threshold: 0.12
      }
    );

  revealElements.forEach(
    function (element) {
      revealObserver.observe(element);
    }
  );

} else {

  revealElements.forEach(
    function (element) {
      element.classList.add("visible");
    }
  );
}


/* =========================================
   HABILIDADES ANIMADAS
========================================= */

if ("IntersectionObserver" in window) {

  const skillObserver =
    new IntersectionObserver(
      function (entries) {

        entries.forEach(
          function (entry) {

            if (entry.isIntersecting) {

              entry.target.classList.add(
                "animate"
              );

              skillObserver.unobserve(
                entry.target
              );
            }
          }
        );

      },
      {
        threshold: 0.4
      }
    );

  skillCards.forEach(
    function (card) {
      skillObserver.observe(card);
    }
  );

} else {

  skillCards.forEach(
    function (card) {
      card.classList.add("animate");
    }
  );
}


/* =========================================
   MENU ATIVO
========================================= */

if ("IntersectionObserver" in window) {

  const sectionObserver =
    new IntersectionObserver(
      function (entries) {

        entries.forEach(
          function (entry) {

            if (entry.isIntersecting) {

              const id =
                entry.target.getAttribute(
                  "id"
                );

              navLinks.forEach(
                function (link) {

                  link.classList.remove(
                    "active"
                  );

                  if (
                    link.getAttribute("href") ===
                    "#" + id
                  ) {

                    link.classList.add(
                      "active"
                    );
                  }
                }
              );
            }
          }
        );

      },
      {
        rootMargin:
          "-35% 0px -55% 0px"
      }
    );

  sections.forEach(
    function (section) {
      sectionObserver.observe(section);
    }
  );
}


/* =========================================
   BARRA DE PROGRESSO
========================================= */

window.addEventListener(
  "scroll",
  updateScroll,
  { passive: true }
);

function updateScroll() {

  const scrollTop =
    window.scrollY;

  const documentHeight =
    document.documentElement.scrollHeight;

  const windowHeight =
    window.innerHeight;

  const scrollable =
    documentHeight -
    windowHeight;

  const percentage =
    scrollable > 0
      ? (scrollTop / scrollable) * 100
      : 0;

  if (progressBar) {

    progressBar.style.width =
      percentage + "%";
  }

  if (topButton) {

    if (scrollTop > 500) {

      topButton.classList.add("show");

    } else {

      topButton.classList.remove("show");

    }
  }
}

updateScroll();


/* =========================================
   VOLTAR AO TOPO
========================================= */

if (topButton) {

  topButton.addEventListener(
    "click",
    function () {

      window.scrollTo({
        top: 0,
        behavior: "smooth"
      });

    }
  );
}


/* =========================================
   COPIAR APRESENTAÇÃO
========================================= */

if (copyButton) {

  copyButton.addEventListener(
    "click",
    async function () {

      const text =
        "Olá! Sou Igor Oliveira, estudante de programação e desenvolvedor em formação. Estou aprendendo HTML, CSS, JavaScript, PHP, MySQL, MVC, POO, Python, TypeScript e Angular.";

      try {

        await navigator.clipboard.writeText(
          text
        );

        showToast(
          "Apresentação copiada!",
          "✓"
        );

      } catch (error) {

        showToast(
          "Não foi possível copiar.",
          "!"
        );
      }
    }
  );
}


/* =========================================
   SISTEMA DE NOTIFICAÇÃO
========================================= */

let toastTimer;

function showToast(
  message,
  icon = "✓"
) {

  if (!toast) {
    return;
  }

  toastMessage.textContent =
    message;

  toastIcon.textContent =
    icon;

  toast.classList.add("show");

  clearTimeout(toastTimer);

  toastTimer =
    setTimeout(
      function () {

        toast.classList.remove(
          "show"
        );

      },
      2500
    );
}


/* =========================================
   EFEITO 3D NOS CARDS
========================================= */

const cards =
  document.querySelectorAll(
    ".skill-card, .project-card"
  );

cards.forEach(function (card) {

  card.addEventListener(
    "mousemove",
    function (event) {

      if (window.innerWidth <= 700) {
        return;
      }

      const rect =
        card.getBoundingClientRect();

      const x =
        event.clientX -
        rect.left;

      const y =
        event.clientY -
        rect.top;

      const centerX =
        rect.width / 2;

      const centerY =
        rect.height / 2;

      const rotateX =
        (y - centerY) / 35;

      const rotateY =
        (centerX - x) / 35;

      card.style.transform =
        `perspective(800px)
rotateX(${rotateX}deg)
rotateY(${rotateY}deg)
translateY(-6px)`;
    }
  );

  card.addEventListener(
    "mouseleave",
    function () {

      card.style.transform = "";

    }
  );

});


/* =========================================
   ESC FECHA MENU
========================================= */

document.addEventListener(
  "keydown",
  function (event) {

    if (event.key === "Escape") {

      if (navMenu) {
        navMenu.classList.remove("open");
      }

      if (menuButton) {

        menuButton.setAttribute(
          "aria-expanded",
          "false"
        );
      }

      resetMenuButton();
    }
  }
);


/* =========================================
   FECHAR MENU AO CLICAR FORA
========================================= */

document.addEventListener(
  "click",
  function (event) {

    if (!navMenu || !menuButton) {
      return;
    }

    const clickedInsideMenu =
      navMenu.contains(event.target);

    const clickedButton =
      menuButton.contains(event.target);

    if (
      !clickedInsideMenu &&
      !clickedButton &&
      navMenu.classList.contains("open")
    ) {

      navMenu.classList.remove("open");

      menuButton.setAttribute(
        "aria-expanded",
        "false"
      );

      resetMenuButton();
    }
  }
);


/* =========================================
   EFEITO NO MOUSE DO HERO
========================================= */

const hero =
  document.querySelector(
    ".hero-content"
  );

if (hero) {

  hero.addEventListener(
    "mousemove",
    function (event) {

      if (window.innerWidth <= 700) {
        return;
      }

      const rect =
        hero.getBoundingClientRect();

      const x =
        event.clientX -
        rect.left;

      const y =
        event.clientY -
        rect.top;

      const moveX =
        (x - rect.width / 2) / 80;

      const moveY =
        (y - rect.height / 2) / 80;

      hero.style.transform =
        `translate(${moveX}px, ${moveY}px)`;
    }
  );

  hero.addEventListener(
    "mouseleave",
    function () {

      hero.style.transform = "";

    }
  );
}
