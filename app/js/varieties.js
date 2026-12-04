const varietyCrop = document.getElementById("varietyCrop");
const varietyList = document.getElementById("varietyList");
const varietySearch = document.getElementById("varietySearch");
const varietyNew = document.getElementById("varietyNew");
const varietyAdd = document.getElementById("varietyAdd");

let varietyDatabase = {};

async function startVarieties() {
  try {
    const [cropResponse, varietyResponse] = await Promise.all([
      fetch("data/crops.json"),
      fetch("data/varieties.json")
    ]);

    if (!cropResponse.ok || !varietyResponse.ok) {
      throw new Error("فایل بانک اطلاعاتی پیدا نشد");
    }

    const crops = await cropResponse.json();
    varietyDatabase = await varietyResponse.json();

    const allCrops = [...crops.fruit_trees, ...crops.field_crops];

    varietyCrop.innerHTML = "";

    allCrops.forEach(crop => {
      const option = document.createElement("option");
      option.value = crop.id;
      option.textContent = crop.name;
      varietyCrop.appendChild(option);
    });

    showVarieties();
  } catch (error) {
    varietyList.textContent = "خطا: " + error.message;
  }
}

function showVarieties() {
  const cropId = varietyCrop.value;
  const search = varietySearch.value.trim().toLowerCase();

  const defaults = varietyDatabase[cropId] || [];
  const custom = JSON.parse(
    localStorage.getItem("wheatpi_custom_varieties") || "{}"
  )[cropId] || [];

  const all = [...defaults, ...custom].filter(item =>
    item.name.toLowerCase().includes(search)
  );

  varietyList.innerHTML = "";

  if (!all.length) {
    varietyList.textContent = "هنوز رقمی برای این محصول ثبت نشده است.";
    return;
  }

  all.forEach(item => {
    const card = document.createElement("div");
    card.className = "orchard";

    const name = document.createElement("h3");
    name.textContent = "🌱 " + item.name;

    const type = document.createElement("p");
    type.textContent = item.type || "رقم ثبت‌شده توسط کاربر";

    card.append(name, type);
    varietyList.appendChild(card);
  });
}

varietyCrop.addEventListener("change", showVarieties);
varietySearch.addEventListener("input", showVarieties);

varietyAdd.addEventListener("click", () => {
  const cropId = varietyCrop.value;
  const name = varietyNew.value.trim();

  if (!name || !cropId) {
    alert("نام رقم را وارد کن.");
    return;
  }

  const custom = JSON.parse(
    localStorage.getItem("wheatpi_custom_varieties") || "{}"
  );

  if (!custom[cropId]) custom[cropId] = [];

  if (custom[cropId].some(item => item.name === name)) {
    alert("این رقم قبلاً ثبت شده است.");
    return;
  }

  custom[cropId].push({
    name: name,
    type: "رقم اضافه‌شده توسط کاربر"
  });

  localStorage.setItem("wheatpi_custom_varieties", JSON.stringify(custom));

  varietyNew.value = "";
  showVarieties();
  alert("رقم جدید ثبت شد.");
});

startVarieties();
