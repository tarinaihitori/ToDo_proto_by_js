export function initTodoController() {
  console.log("Todo Controller Initialized");

  const addButton = document.querySelector("#add-btn");

  addButton.addEventListener("click", () => {
    console.log("Add button clicked");
  });
}
