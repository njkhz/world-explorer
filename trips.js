// trips.js - display saved trips with itinerary planner

function loadTrips() {
  const tripsContainer = document.getElementById("tripsContainer");
  tripsContainer.innerHTML = "";

  const trips = JSON.parse(localStorage.getItem("myTrips")) || [];

  if (trips.length === 0) {
    tripsContainer.innerHTML = "<p>You haven’t saved any trips yet.</p>";
    return;
  }

  trips.forEach((trip, index) => {
    const card = document.createElement("div");
    card.classList.add("country-card");

    // Create itinerary fields with existing saved data if any
    const date = trip.date || "";
    const notes = trip.notes || "";
    const bucketList = trip.bucketList || [
      { item: "Add your first bucket list item ✨", done: false },
    ];

    card.innerHTML = `
      <img src="${trip.flag}" alt="${trip.name} flag">
      <h2>${trip.name}</h2>
      <p><strong>Continent:</strong> ${trip.continent}</p>
      <p><strong>Region:</strong> ${trip.subregion}</p>
      <p><strong>Capital:</strong> ${trip.capital}</p>
      <p><strong>Population:</strong> ${trip.population}</p>
      <p><strong>Languages:</strong> ${trip.languages}</p>
      <p><strong>Time Zone:</strong> ${trip.timezone}</p>
      <p><strong>Maps:</strong> <a href="${trip.map}" target="_blank">View on Google Maps</a></p>

      <hr>
      <h3>🗓️ Trip Planner</h3>
      <label>Planned Travel Date:</label>
      <input type="date" id="date-${index}" value="${date}" class="trip-input">

      <label>🧾 Pre-Trip Notes:</label>
      <textarea id="notes-${index}" class="trip-textarea" placeholder="Write things to prepare...">${notes}</textarea>

      <label>🎯 Bucket List:</label>
      <ul id="bucket-${index}" class="bucket-list"></ul>

      <div class="bucket-actions">
        <input type="text" id="newItem-${index}" placeholder="Add new item..." class="trip-input">
        <button class="addItemBtn" data-index="${index}">Add</button>
      </div>

      <button class="saveTripBtn" data-index="${index}">Save Trip</button>
      <button class="remove-btn" data-index="${index}">Remove</button>
    `;

    tripsContainer.appendChild(card);

    // render bucket list items
    const bucketContainer = document.getElementById(`bucket-${index}`);
    bucketList.forEach((task, taskIndex) => {
      const li = document.createElement("li");
      li.innerHTML = `
        <input type="checkbox" id="check-${index}-${taskIndex}" ${task.done ? "checked" : ""}>
        <label for="check-${index}-${taskIndex}">${task.item}</label>
      `;
      bucketContainer.appendChild(li);
    });
  });

  // Add all button events
  document.querySelectorAll(".addItemBtn").forEach((btn) => {
    btn.addEventListener("click", (e) => addBucketItem(e.target.dataset.index));
  });

  document.querySelectorAll(".saveTripBtn").forEach((btn) => {
    btn.addEventListener("click", (e) => saveTrip(e.target.dataset.index));
  });

  document.querySelectorAll(".remove-btn").forEach((btn) => {
    btn.addEventListener("click", (e) => removeTrip(e.target.dataset.index));
  });
}

function addBucketItem(index) {
  const trips = JSON.parse(localStorage.getItem("myTrips")) || [];
  const input = document.getElementById(`newItem-${index}`);
  const value = input.value.trim();

  if (value === "") return alert("Please enter a bucket list item!");

  if (!trips[index].bucketList) trips[index].bucketList = [];
  trips[index].bucketList.push({ item: value, done: false });

  localStorage.setItem("myTrips", JSON.stringify(trips));
  exportTripsToTxt(); 
  loadTrips();
}

function saveTrip(index) {
  const trips = JSON.parse(localStorage.getItem("myTrips")) || [];
  const date = document.getElementById(`date-${index}`).value;
  const notes = document.getElementById(`notes-${index}`).value;

  const bucketContainer = document.getElementById(`bucket-${index}`);
  const listItems = bucketContainer.querySelectorAll("li");
  const updatedBucket = [];

  listItems.forEach((li, i) => {
    const checkbox = li.querySelector("input[type='checkbox']");
    const label = li.querySelector("label");
    updatedBucket.push({
      item: label.textContent,
      done: checkbox.checked,
    });
  });

  trips[index].date = date;
  trips[index].notes = notes;
  trips[index].bucketList = updatedBucket;

  localStorage.setItem("myTrips", JSON.stringify(trips));
  exportTripsToTxt(); 
  alert("Trip updated successfully!");
}

function removeTrip(index) {
  let trips = JSON.parse(localStorage.getItem("myTrips")) || [];
  trips.splice(index, 1);
  localStorage.setItem("myTrips", JSON.stringify(trips));
  exportTripsToTxt(); 
  loadTrips();
}


window.addEventListener("DOMContentLoaded", loadTrips);


 // Automatically export localStorage trips into a text file
function exportTripsToTxt() {
  const fs = require("fs");
  const trips = JSON.parse(localStorage.getItem("myTrips")) || [];

  // If there are no trips, clear the file to keep it clean
  let content = "";
  if (trips.length === 0) {
    content = "🌎 World Explorer — No trips saved yet.\n";
  } else {
    content = "🌎 World Explorer — My Travel Plans\n\n";
    trips.forEach((trip, i) => {
      content += `${i + 1}. ${trip.name}\n`;
      content += `   Continent: ${trip.continent}\n`;
      content += `   Region: ${trip.subregion}\n`;
      content += `   Capital: ${trip.capital}\n`;
      content += `   Population: ${trip.population}\n`;
      content += `   Languages: ${trip.languages}\n`;
      content += `   Time Zone: ${trip.timezone}\n`;
      content += `   Planned Date: ${trip.date || "N/A"}\n`;
      content += `   Notes: ${trip.notes || "None"}\n`;

      if (trip.bucketList && trip.bucketList.length > 0) {
        content += "   Bucket List:\n";
        trip.bucketList.forEach((task, j) => {
          content += `      [${task.done ? "✓" : " "}] ${task.item}\n`;
        });
      }
      content += "\n";
    });
  }

  // Save automatically to the app folder
  const filePath = "./myTrips.txt";
  fs.writeFileSync(filePath, content, "utf8");
  console.log("Trips auto-exported to myTrips.txt");
}


