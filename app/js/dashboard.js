const dashboard = document.getElementById("dashboard");

function updateDashboard() {
  const orchards = JSON.parse(localStorage.getItem("wheatpi_orchards") || "[]");
  const operations = JSON.parse(localStorage.getItem("wheatpi_operations") || "[]");

  const totalTrees = orchards.reduce((sum, item) => {
    return sum + (Number(item.trees) || 0);
  }, 0);

  const irrigation = operations.filter(x => x.type === "آبیاری").length;
  const fertilizer = operations.filter(x => x.type === "کوددهی").length;
  const spraying = operations.filter(x => x.type === "سم‌پاشی").length;

  dashboard.innerHTML = `
    <div class="orchard">
      <h3>🌳 تعداد باغ‌ها و مزارع</h3>
      <h2>${orchards.length}</h2>
    </div>
    <div class="orchard">
      <h3>🌱 مجموع درختان و بوته‌ها</h3>
      <h2>${totalTrees.toLocaleString("fa-IR")}</h2>
    </div>
    <div class="orchard">
      <h3>📋 کل عملیات ثبت‌شده</h3>
      <h2>${operations.length}</h2>
    </div>
    <div class="orchard">
      <h3>💧 آبیاری</h3>
      <h2>${irrigation}</h2>
    </div>
    <div class="orchard">
      <h3>🌿 کوددهی</h3>
      <h2>${fertilizer}</h2>
    </div>
    <div class="orchard">
      <h3>🧪 سم‌پاشی</h3>
      <h2>${spraying}</h2>
    </div>
  `;
}

updateDashboard();
