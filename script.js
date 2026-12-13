const $ = id => document.getElementById(id);
const form = $("memory-form");
const list = $("memory-list");
let memories = [];
try { memories = JSON.parse(localStorage.getItem("souvenir-memories") || "[]"); } catch { $("status").textContent = "Saved memories could not be read."; }
let editing = null;

// Save memories in this browser.
function saveMemories(next) {
  try { localStorage.setItem("souvenir-memories", JSON.stringify(next)); }
  catch { alert("Browser storage is full or unavailable. Try a smaller photo."); return false; }
  memories = next;
  render();
  return true;
}

// Display memories and apply search filters.
function render() {
  const search = $("search").value.toLowerCase();
  const date = $("filter-date").value;
  const shown = memories.filter(m => m.title.toLowerCase().includes(search) && (!date || m.date === date)).sort((a,b) => b.date.localeCompare(a.date));
  list.replaceChildren();
  $("count").textContent = shown.length + " / " + memories.length + " memories";
  $("empty").textContent = shown.length ? "" : memories.length ? "No matching memories." : "Your collection is waiting for its first memory.";
  shown.forEach(m => {
    const article = document.createElement("article");
    article.className = "memory";
    const img = document.createElement("img"); img.src = m.photo; img.alt = m.title;
    const info = document.createElement("div"); info.className = "memory-info";
    const heading = document.createElement("h2"); heading.textContent = m.title;
    const place = document.createElement("p"); place.className = "location"; place.textContent = [m.date,m.location].filter(Boolean).join(" · ");
    const story = document.createElement("p"); story.className = "story"; story.textContent = m.story;
    const actions = document.createElement("div"); actions.className = "actions";
    const edit = document.createElement("button"); edit.textContent = "Edit"; edit.onclick = () => editMemory(m);
    const del = document.createElement("button"); del.textContent = "Delete"; del.onclick = () => { if(confirm("Delete this memory?")) { if(saveMemories(memories.filter(x => x.id !== m.id)) && editing === m.id) resetForm(); } };
    actions.append(edit,del); info.append(place,heading,story,actions); article.append(img,info); list.append(article);
  });
}
function editMemory(m) {
  editing = m.id; $("title").value = m.title; $("date").value = m.date; $("location").value = m.location; $("story").value = m.story;
  $("photo").value = ""; $("photo").required = false; $("form-heading").textContent = "Edit Memory"; $("save").textContent = "Save Changes"; $("cancel").hidden = false; $("status").textContent = "Leave the photo empty to keep the original."; $("add").scrollIntoView();
}
function resetForm() {
  editing = null; form.reset(); $("photo").required = true; $("form-heading").textContent = "Add a New Memory"; $("save").textContent = "Add to My Collection +"; $("cancel").hidden = true; $("status").textContent = "";
}
// Resize photos to reduce browser storage use.
function readPhoto(file) {
  return new Promise((resolve,reject) => {
    const reader = new FileReader(); reader.onerror = reject;
    reader.onload = () => { const img = new Image(); img.onerror = reject; img.onload = () => { const scale = Math.min(1,1200/Math.max(img.width,img.height)); const canvas = document.createElement("canvas"); canvas.width = Math.max(1,Math.round(img.width*scale)); canvas.height = Math.max(1,Math.round(img.height*scale)); canvas.getContext("2d").drawImage(img,0,0,canvas.width,canvas.height); resolve(canvas.toDataURL("image/jpeg",0.78)); }; img.src = reader.result; }; reader.readAsDataURL(file);
  });
}
form.addEventListener("submit", async event => {
  event.preventDefault(); const id = editing; const old = memories.find(m => m.id === id); const file = $("photo").files[0];
  const entry = {id: id || Date.now(),title:$("title").value.trim(),date:$("date").value,location:$("location").value.trim(),story:$("story").value.trim(),photo:old?.photo};
  if (!entry.title || !entry.story) return;
  $("save").disabled = true;
  try { if(file) entry.photo = await readPhoto(file); if(!entry.photo) throw Error("No photo"); if(saveMemories(id ? memories.map(m => m.id === id ? entry : m) : [...memories,entry])) { resetForm(); $("search").value = ""; $("filter-date").value = ""; render(); $("collection").scrollIntoView(); } }
  catch { alert("Could not read this photo. Try a JPG or PNG."); }
  finally { $("save").disabled = false; }
});
$("search").addEventListener("input",render); $("filter-date").addEventListener("change",render);
$("clear").onclick = () => { $("search").value = ""; $("filter-date").value = ""; render(); };
$("layout").onclick = () => { const grid = list.classList.toggle("grid"); $("layout").textContent = grid ? "Journal view" : "Grid view"; };
$("cancel").onclick = resetForm;
render();
