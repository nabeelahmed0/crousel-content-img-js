const tabs = document.querySelectorAll(".tab");
const contents = document.querySelectorAll(".tab-content");
const image = document.getElementById("aboutImage");

tabs.forEach(tab => {
  tab.addEventListener("click", () => {
    tabs.forEach(t => t.classList.remove("active"));
    contents.forEach(c => c.classList.remove("active"));

    tab.classList.add("active");
    document
      .getElementById(tab.dataset.tab)
      .classList.add("active");

    image.src = tab.dataset.img;
  });
});
