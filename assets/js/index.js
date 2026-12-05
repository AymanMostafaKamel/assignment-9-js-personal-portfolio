// !VARIABLES---------------------------------------------------------------------
const links = document.querySelectorAll("nav a");
const navOffset = document.querySelector("nav").offsetHeight;
const htmlTag = document.getElementsByTagName("html")[0];
const toggleThemeBtn = document.getElementById("theme-toggle-button");
const nextTestimonialBtn = document.getElementById("next-testimonial");
const prevTestimonialBtn = document.getElementById("prev-testimonial");
const settingsToggleBtn = document.getElementById("settings-toggle");
const settingsSidebar = document.getElementById("settings-sidebar");
const closeSettingsBtn = document.getElementById("close-settings");
const scrollToTopBtn = document.getElementById("scroll-to-top");
// !EVENTS------------------------------------------------------------------------

// 1 - ScrollSpy------------------

for (let i = 0; i < links.length; i++) {
  let elementTop =
    document.querySelector(links[i].getAttribute("href")).offsetTop - navOffset;
  let elementBottom =
    document.querySelector(links[i].getAttribute("href")).offsetHeight +
    elementTop -
    navOffset;
  window.addEventListener("scroll", function () {
    if (elementTop <= scrollY && elementBottom >= scrollY) {
      links[i].classList.add("active");
    } else {
      links[i].classList.remove("active");
    }
  });
}

// 2 - Toggle Theme----------------------

toggleThemeBtn.addEventListener("click", function () {
  htmlTag.classList.toggle("dark");
});

// 3 - Nav & Tabs--------------------------

nextTestimonialBtn.addEventListener("click", function () {});

prevTestimonialBtn.addEventListener("click", function () {});

// 4 - Settings Toggle Button---------------

settingsToggleBtn.addEventListener("click", function () {
  settingsSidebar.classList.remove("translate-x-full");
  settingsToggleBtn.classList.add("right-[50px]");
  settingsToggleBtn.classList.remove("right-0");
  console.log(settingsToggleBtn);
});

closeSettingsBtn.addEventListener("click", function () {
  settingsSidebar.classList.add("translate-x-full");
  // settingsToggleBtn.classList.remove("invisible");
});

// 6 - Scroll Button----------------------------

window.addEventListener("scroll", function () {
  if (scrollY > 1000) {
    scrollToTopBtn.classList.remove("invisible");
    scrollToTopBtn.classList.remove("opacity-0");
  } else {
    scrollToTopBtn.classList.add("invisible");
    scrollToTopBtn.classList.add("opacity-0");
  }
});

scrollToTopBtn.addEventListener("click", function () {
  window.scrollTo(0, 0);
});

// !FUNCTIONS----------------------------------------------------------------------
