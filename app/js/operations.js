const operationForm = document.getElementById("operationForm");
const operationList = document.getElementById("operationList");
const orchardSelect = document.getElementById("operationOrchard");

function getOperations() {
  try {
    return JSON.parse(localStorage.getItem("wheatpi_operations") || "[]");
  } catch (e) {
    return [];
  }
}

function loadOrchards() {
  const orchards = JSON.parse(localStorage.getItem("wheatpi_orchards") || "[]");
  orchardSelect.innerHTML = "";

  orchards.forEach((orchard) => {
    const option = document.createElement("option");
    option.value = orchard.name;
    option.textContent = orchard.name;
    orchardSelect.appendChild(option);
  });

  if (orchards.length === 0) {
    const option = document.createElement("option");
    option.textContent = "ابتدا یک باغ ثبت کن";
    option.value = "";
    orchardSelect.appendChild(option);
  }
}

function showOperations() {
  const data = getOperations();
  operationList.innerHTML = "";

  if (data.length === 0) {
    operationList.textContent = "هنوز عملیاتی ثبت نشده است.";
    return;
  }

  data.forEach((item, index) => {
    const card = document.createElement("div");
    card.className = "orchard";

    const title = document.createElement("h3");
    title.textContent = item.type + " - " + item.orchard;

    const details = document.createElement("p");
    details.textContent = "تاریخ: " + item.date + " | مقدار: " + item.amount;

    const notes = document.createElement("p");
    notes.textContent = item.notes || "";

    const del = document.createElement("button");
    del.textContent = "حذف";
    del.className = "delete";
    del.type = "button";

    del.addEventListener("click", () => {
      const operations = getOperations();
      operations.splice(index, 1);
      localStorage.setItem("wheatpi_operations", JSON.stringify(operations));
      showOperations();
    });

    card.append(title, details, notes, del);
    operationList.appendChild(card);
  });
}

operationForm.addEventListener("submit", function(event) {
  event.preventDefault();

  if (!orchardSelect.value) {
    alert("ابتدا یک باغ ثبت کن.");
    return;
  }

  const item = {
    orchard: orchardSelect.value,
    type: document.getElementById("operationType").value,
    date: document.getElementById("operationDate").value,
    amount: document.getElementById("operationAmount").value,
    notes: document.getElementById("operationNotes").value
  };

  const data = getOperations();
  data.push(item);
  localStorage.setItem("wheatpi_operations", JSON.stringify(data));

  operationForm.reset();
  loadOrchards();
  showOperations();
  alert("عملیات با موفقیت ثبت شد.");
});

loadOrchards();
showOperations();
