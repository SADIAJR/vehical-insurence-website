let activeCompany = "All Companies";
let activeVehicle = "All Vehicles";

document.addEventListener("DOMContentLoaded", () => {
  setupFilters("companyFilters", val => activeCompany = val, "active-primary");
  setupFilters("vehicleFilters", val => activeVehicle = val, "active-secondary");

  filterPlans();
});

function setupFilters(id, setValue, activeClass) {

  document.getElementById(id).addEventListener("click", e => {
    if (e.target.tagName !== "BUTTON") return;

    setValue(e.target.textContent.trim());

    const buttons = document
      .getElementById(id)
      .getElementsByTagName("button");

    [...buttons].forEach(b => {
      b.classList.remove("btn-filter-active");
      if (activeClass) b.classList.remove(activeClass);
    });

    e.target.classList.add("btn-filter-active");
    if (activeClass) e.target.classList.add(activeClass);

    filterPlans();
  });
}

function filterPlans() {

  let count = 0;

  document.querySelectorAll(".plan-card").forEach(card => {

    const company = card.querySelector(".badge-company")?.innerText;
    const vehicle = card.querySelector(".badge-vehicle span")?.innerText;

    const show =
      (activeCompany === "All Companies" || company === activeCompany) &&
      (activeVehicle === "All Vehicles" ||
        vehicle.toLowerCase().includes(activeVehicle.toLowerCase().slice(0, -1)));

    card.closest(".col-md-6").style.display = show ? "block" : "none";

    if (show) count++;
  });

  document.getElementById("planCount").innerText = count;
}
