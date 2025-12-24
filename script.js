const cards = document.querySelectorAll(".card");
const lists = document.querySelectorAll(".list");

let draggedCard = null;

cards.forEach((card) => {
  card.addEventListener("dragstart", (e) => {
    draggedCard = card;
    e.dataTransfer.effectAllowed = "move";
  });

  card.addEventListener("dragend", () => {
    draggedCard = null;
  });
});

lists.forEach((list) => {
  list.addEventListener("dragover", (e) => {
    e.preventDefault(); // da bi drop radio
  });

  list.addEventListener("dragenter", () => {
    list.classList.add("over");
  });

  list.addEventListener("dragleave", () => {
    list.classList.remove("over");
  });

  list.addEventListener("drop", (e) => {
    e.preventDefault();
    if (draggedCard) {
      list.appendChild(draggedCard);
      list.classList.remove("over");
    }
  });
});
