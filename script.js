function toggleWeek(el) {
  const content = el.nextElementSibling.nextElementSibling;
  content.classList.toggle('open');
  el.classList.toggle('open');
}
// 鼠标跟随光晕

const glow = document.createElement("div");
glow.className = "mouse-glow";
document.body.appendChild(glow);

document.addEventListener("mousemove", function (e) {
  glow.style.left = e.clientX + "px";
  glow.style.top = e.clientY + "px";
  glow.style.opacity = "1";
});

document.addEventListener("mouseleave", function () {
  glow.style.opacity = "0";
});
// 网页阅读进度条

const progressBar = document.createElement("div");
progressBar.className = "reading-progress";
document.body.appendChild(progressBar);

function updateProgress() {
  const scrollTop = window.scrollY;

  const pageHeight =
    document.documentElement.scrollHeight -
    window.innerHeight;

  const progress = pageHeight > 0
    ? (scrollTop / pageHeight) * 100
    : 0;

  progressBar.style.width =
    Math.min(100, Math.max(0, progress)) + "%";
}

window.addEventListener("scroll", updateProgress);
window.addEventListener("resize", updateProgress);

if ("ResizeObserver" in window) {
  const pageObserver = new ResizeObserver(updateProgress);
  pageObserver.observe(document.body);
}

updateProgress();
