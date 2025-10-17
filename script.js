// MODE SOMBRE / CLAIR
const currentTheme = localStorage.getItem("theme");
if(currentTheme) document.documentElement.setAttribute("data-theme", currentTheme);

const themeToggle = document.querySelector(".theme-toggle");
if(themeToggle){
  themeToggle.addEventListener("click", ()=>{
    const theme = document.documentElement.getAttribute("data-theme")==="dark" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem("theme", theme);
  });
}

// MENU MOBILE
const menuBtn = document.querySelector(".menu-btn");
const navLinks = document.querySelector(".nav-links");
if(menuBtn){
  menuBtn.addEventListener("click", ()=>{
    navLinks.classList.toggle("active");
    menuBtn.classList.toggle("open");
  });
}

// ANIMATION AU SCROLL
const observer = new IntersectionObserver((entries)=>{
  entries.forEach(entry=>{
    if(entry.isIntersecting){
      entry.target.classList.add('animate');
    }
  });
},{ threshold: 0.2 });

document.querySelectorAll('.skill-card, .timeline-item').forEach(el=>{
  observer.observe(el);
});
