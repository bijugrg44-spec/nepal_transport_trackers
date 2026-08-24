// Create map centered around Kathmandu

const map = L.map("map").setView(
  [27.7172, 85.3240],
  12
);


// OpenStreetMap

L.tileLayer(
  "https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png",
  {
    attribution: "&copy; OpenStreetMap contributors"
  }
).addTo(map);


// Sample bus locations

const buses = [

  {
    name: "Bus 101",
    route: "Kalanki → Ratnapark",
    location: [27.6930, 85.2810]
  },

  {
    name: "Bus 205",
    route: "Koteshwor → Kalanki",
    location: [27.6760, 85.3480]
  },

  {
    name: "Bus 330",
    route: "Bhaktapur → Ratnapark",
    location: [27.7010, 85.3300]
  }

];


// Add buses to map

buses.forEach(bus => {

  L.marker(bus.location)
    .addTo(map)
    .bindPopup(`
      <h3>🚌 ${bus.name}</h3>
      <p>${bus.route}</p>
      <p>🟢 Currently Active</p>
    `);

});


// Sample bus stops

const stops = [

  {
    name: "Ratnapark Bus Stop",
    location: [27.7055, 85.3130]
  },

  {
    name: "Kalanki Bus Stop",
    location: [27.6930, 85.2810]
  },

  {
    name: "New Baneshwor Bus Stop",
    location: [27.6915, 85.3435]
  }

];


stops.forEach(stop => {

  L.circleMarker(stop.location, {

    radius: 8

  })
  .addTo(map)
  .bindPopup(`
    <strong>🚏 ${stop.name}</strong>
  `);

});


// Find route

function findRoute() {

  const from =
    document.getElementById("from").value;

  const to =
    document.getElementById("to").value;

  const result =
    document.getElementById("result");


  if (!from || !to) {

    result.innerHTML =
      "⚠️ Please enter both locations.";

    return;

  }


  result.innerHTML = `
    🚌 Searching transport from
    <strong>${from}</strong>
    to
    <strong>${to}</strong>...

    <br><br>

    ✅ Suggested Route:
    Take Bus 101 → Change at Ratnapark → Continue to destination.

    <br><br>

    ⏱️ Estimated travel time: 35 minutes
  `;

}


// Route button

function showRoute(route) {

  alert(
    route + " selected! Route details will appear here."
  );
function showMessage (){
    alert(welcome to nepal transport tracker!
    )
}
}