const tabNew = document.getElementById("tab-new");
const tabPreowned = document.getElementById("tab-preowned");
const contentNew = document.getElementById("content-new");
const contentPreowned = document.getElementById("content-preowned");

tabNew.addEventListener("click", () => {
  tabNew.classList.add("active");
  tabPreowned.classList.remove("active");
  contentNew.classList.add("active");
  contentPreowned.classList.remove("active");
});

tabPreowned.addEventListener("click", () => {
  tabPreowned.classList.add("active");
  tabNew.classList.remove("active");
  contentPreowned.classList.add("active");
  contentNew.classList.remove("active");
});
