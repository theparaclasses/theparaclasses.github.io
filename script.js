const menuButton = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");
menuButton.addEventListener("click", () => {
  const open = navLinks.classList.toggle("open");
  menuButton.setAttribute("aria-expanded", String(open));
});
navLinks.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
  navLinks.classList.remove("open");
  menuButton.setAttribute("aria-expanded", "false");
}));
document.getElementById("year").textContent = new Date().getFullYear();

document.getElementById("enquiryForm").addEventListener("submit", event => {
  event.preventDefault();
  const name = document.getElementById("studentName").value.trim();
  const phone = document.getElementById("studentPhone").value.trim();
  const course = document.getElementById("studentCourse").value;
  const message = `Namaste THE PARA CLASSES,%0AAdmission Enquiry:%0AName: ${encodeURIComponent(name)}%0AMobile: ${encodeURIComponent(phone)}%0ACourse: ${encodeURIComponent(course)}`;
  window.open(`https://wa.me/917870633422?text=${message}`, "_blank", "noopener");
});
