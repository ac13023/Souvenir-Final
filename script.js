
const form = document.getElementById("memory-form");
const memoryList = document.getElementById("memory-list");

form.addEventListener("submit", function(event) {
  event.preventDefault();

  const photo = document.getElementById("photo").files[0];
  const title = document.getElementById("title").value;
  const location = document.getElementById("location").value;
  const story = document.getElementById("story").value;

  if (!photo) {
    alert("Please choose a photo!");
    return;
  }

  const reader = new FileReader();

  reader.onload = function() {
    const memory = document.createElement("article");
    memory.className = "memory";

    const image = document.createElement("img");
    image.src = reader.result;
    image.alt = title;

    const info = document.createElement("div");
    info.className = "memory-info";

    const number = document.createElement("p");
    number.className = "number";
    number.textContent = "NEW MEMORY";

    const heading = document.createElement("h2");
    heading.textContent = title;

    const place = document.createElement("p");
    place.className = "location";
    place.textContent = location;

    const description = document.createElement("p");
    description.className = "story";
    description.textContent = story;

    
const deleteButton = document.createElement("button");
deleteButton.textContent = "Delete Memory";
deleteButton.className = "delete-button";

deleteButton.addEventListener("click", function() {
  const confirmDelete = confirm("Are you sure you want to delete this memory?");

  if (confirmDelete) {
    memory.remove();
  }
});

info.append(number, heading, place, description, deleteButton);
memory.append(image, info);

    memoryList.appendChild(memory);

    form.reset();

    memory.scrollIntoView({
      behavior: "smooth",
      block: "center"
    });
  };

  reader.readAsDataURL(photo);
});
