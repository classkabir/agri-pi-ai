const profileCrop = document.getElementById("profileCrop");
const profileForm = document.getElementById("profileForm");
const profileStatus = document.getElementById("profileStatus");

const profileFields = [
  "profileVariety",
  "profileDate",
  "profileSoil",
  "profileIrrigation",
  "profileFertilizer",
  "profilePests",
  "profileHarvest",
  "profileNotes"
];

function readProfiles() {
  try {
    return JSON.parse(localStorage.getItem("wheatpi_profiles") || "{}");
  } catch (error) {
    return {};
  }
}

async function initializeProfiles() {
  try {
    const response = await fetch("data/crops.json");
    if (!response.ok) throw new Error("فایل محصولات پیدا نشد");

    const crops = await response.json();
    const allCrops = [...crops.fruit_trees, ...crops.field_crops];

    profileCrop.innerHTML = "";

    allCrops.forEach(crop => {
      const option = document.createElement("option");
      option.value = crop.id;
      option.textContent = crop.name;
      profileCrop.appendChild(option);
    });

    loadProfile();
  } catch (error) {
    profileStatus.textContent = "خطا: " + error.message;
  }
}

function loadProfile() {
  const profiles = readProfiles();
  const data = profiles[profileCrop.value] || {};

  profileFields.forEach(id => {
    document.getElementById(id).value = data[id] || "";
  });

  profileStatus.textContent = "پرونده محصول آماده است.";
}

profileCrop.addEventListener("change", loadProfile);

profileForm.addEventListener("submit", event => {
  event.preventDefault();

  const profiles = readProfiles();
  const data = {};

  profileFields.forEach(id => {
    data[id] = document.getElementById(id).value.trim();
  });

  profiles[profileCrop.value] = data;

  try {
    localStorage.setItem("wheatpi_profiles", JSON.stringify(profiles));
    profileStatus.textContent = "پرونده با موفقیت ذخیره شد.";
  } catch (error) {
    profileStatus.textContent = "خطا در ذخیره: " + error.message;
  }
});

initializeProfiles();
