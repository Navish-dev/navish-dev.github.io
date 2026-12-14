const filters = document.getElementById("filters");
const projects = document.querySelectorAll(".projects article");

filters.hidden = false;
filters.addEventListener("click", (event) => {
  const choice = event.target.closest("button");
  if (!choice) return;
  const filter = choice.dataset.filter;
  for (const button of filters.querySelectorAll("button")) {
    button.setAttribute("aria-pressed", button === choice);
  }
  for (const project of projects) {
    project.hidden =
      filter !== "all" && !project.dataset.tags.split(" ").includes(filter);
  }
});
