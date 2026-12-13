
let form = document.getElementById("memory-form");
let memoryList = document.getElementById("memory-list");

let search = document.getElementById("search");
let calendar = document.getElementById("calendar");

let memories = JSON.parse(
  localStorage.getItem("souvenirMemories") || "[]"
);

let editingId = null;

// Save memories

function saveMemories(newMemories) {
  try {
    localStorage.setItem(
      "souvenirMemories",
      JSON.stringify(newMemories)
    );

    memories = newMemories;
    return true;

  } catch (error) {
    alert("Storage is full. Try using a smaller photo.");
    return false;
  }
}

// Display memories

function displayMemories() {

  memoryList.innerHTML = "";

  let filtered = memories.filter(function(memory) {

    let matchTitle = memory.title.toLowerCase()
      .includes(search.value.toLowerCase());

    let matchDate = calendar.value === "" ||
      memory.date === calendar.value;

    return matchTitle && matchDate;

  });

  // Sort newest memories first

  filtered.sort(function(a, b) {
    return b.date.localeCompare(a.date);
  });

  let emptyMessage = document.getElementById("empty-message");

  emptyMessage.hidden = filtered.length > 0;

  if (memories.length === 0) {
    emptyMessage.textContent =
      "Your collection is waiting for its first memory.";
  } else {
    emptyMessage.textContent = "No matching memories found.";
  }

  filtered.forEach(function(item, index) {

    let memory = document.createElement("article");
    memory.className = "memory";

    if (index % 2 === 1) {
      memory.classList.add("reverse");
    }

    let image = document.createElement("img");
    image.src = item.photo;
    image.alt = item.title;

    let info = document.createElement("div");
    info.className = "memory-info";

    let number = document.createElement("p");
    number.className = "number";
    number.textContent = item.date;

    let title = document.createElement("h2");
    title.textContent = item.title;

    let location = document.createElement("p");
    location.className = "location";
    location.textContent = item.location;

    let story = document.createElement("p");
    story.className = "story";
    story.textContent = item.story;

    // Edit button

    let editButton = document.createElement("button");
    editButton.textContent = "Edit";
    editButton.className = "edit-button";

    editButton.onclick = function() {
      editMemory(item.id);
    };

    // Delete button

    let deleteButton = document.createElement("button");
    deleteButton.textContent = "Delete";
    deleteButton.className = "delete-button";

    deleteButton.onclick = function() {
      deleteMemory(item.id);
    };

    let actions = document.createElement("div");
    actions.className = "memory-actions";
    actions.append(editButton, deleteButton);

    info.append(number, title, location, story, actions);

    memory.append(image, info);
    memoryList.appendChild(memory);

  });
}

// Add or update a memory

form.addEventListener("submit", function(event) {

  event.preventDefault();

  let photo = document.getElementById("photo").files[0];

  let title = document.getElementById("title").value;
  let date = document.getElementById("date").value;
  let location = document.getElementById("location").value;
  let story = document.getElementById("story").value;

  let currentId = editingId;

  let oldMemory = memories.find(function(memory) {
    return memory.id === currentId;
  });

  if (!photo && !oldMemory) {
    alert("Please upload a photo!");
    return;
  }

  function finishSaving(photoData) {

    let newMemory = {
      id: currentId || Date.now(),
      photo: photoData,
      title: title,
      date: date,
      location: location,
      story: story
    };

    let updatedMemories;

    if (currentId !== null) {

      updatedMemories = memories.map(function(memory) {

        if (memory.id === currentId) {
          return newMemory;
        }

        return memory;

      });

    } else {

      updatedMemories = [...memories, newMemory];

    }

    if (!saveMemories(updatedMemories)) {
      return;
    }

    resetForm();

    search.value = "";
    calendar.value = "";

    displayMemories();

    document.getElementById("collection").scrollIntoView({
      behavior: "smooth"
    });

  }

  if (photo) {

    let reader = new FileReader();

    reader.onload = function() {

      // Resize photo before saving

      let image = new Image();

      image.onload = function() {

        let canvas = document.createElement("canvas");

        let scale = Math.min(
          1,
          1200 / Math.max(image.width, image.height)
        );

        canvas.width = Math.round(image.width * scale);
        canvas.height = Math.round(image.height * scale);

        let context = canvas.getContext("2d");

        context.fillStyle = "white";
        context.fillRect(0, 0, canvas.width, canvas.height);

        context.drawImage(
          image, 0, 0, canvas.width, canvas.height
        );

        finishSaving(canvas.toDataURL("image/jpeg", 0.75));

      };

      image.onerror = function() {
        alert("Unable to open this photo.");
      };

      image.src = reader.result;

    };

    reader.onerror = function() {
      alert("Unable to read this photo.");
    };

    reader.readAsDataURL(photo);

  } else {

    // Keep the old photo when editing

    finishSaving(oldMemory.photo);

  }

});

// Edit an existing memory

function editMemory(id) {

  let memory = memories.find(function(item) {
    return item.id === id;
  });

  if (!memory) return;

  editingId = id;

  document.getElementById("photo").value = "";
  document.getElementById("title").value = memory.title;
  document.getElementById("date").value = memory.date;
  document.getElementById("location").value = memory.location;
  document.getElementById("story").value = memory.story;

  document.getElementById("form-heading").textContent =
    "Edit Memory";

  document.getElementById("submit-button").textContent =
    "Save Changes";

  document.getElementById("cancel-edit").hidden = false;

  document.getElementById("add").scrollIntoView({
    behavior: "smooth"
  });

}

// Delete a memory

function deleteMemory(id) {

  if (confirm("Delete this memory?")) {

    let updatedMemories = memories.filter(function(memory) {
      return memory.id !== id;
    });

    if (saveMemories(updatedMemories)) {

      if (editingId === id) {
        resetForm();
      }

      displayMemories();

    }

  }

}

// Reset the form

function resetForm() {

  form.reset();
  editingId = null;

  document.getElementById("form-heading").textContent =
    "Add a New Memory";

  document.getElementById("submit-button").textContent =
    "Add to My Collection +";

  document.getElementById("cancel-edit").hidden = true;

}

// Search and calendar

search.addEventListener("input", displayMemories);

calendar.addEventListener("change", displayMemories);

document.getElementById("clear-filter").onclick = function() {

  search.value = "";
  calendar.value = "";

  displayMemories();

};

document.getElementById("cancel-edit").onclick = resetForm;

// Display saved memories when opening the website

displayMemories();
