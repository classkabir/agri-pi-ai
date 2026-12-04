const KEY = "wheatpi_orchards";

function getData() {
    try {
        return JSON.parse(localStorage.getItem(KEY) || "[]");
    } catch {
        return [];
    }
}

function render() {
    const list = document.getElementById("orchardList");
    if (!list) return;

    const data = getData();
    list.innerHTML = "";

    if (data.length === 0) {
        list.textContent = "هنوز باغی ثبت نشده است.";
        return;
    }

    data.forEach((o, i) => {
        const box = document.createElement("div");
        box.className = "item";

        const title = document.createElement("h3");
        title.textContent = "🌳 " + o.name;

        const info = document.createElement("p");
        info.textContent =
            "محل: " + o.location +
            " | مساحت: " + o.area +
            " متر مربع | تعداد: " + o.trees;

        const btn = document.createElement("button");
        btn.textContent = "حذف باغ";
        btn.className = "delete";

        btn.addEventListener("click", function () {
            const updated = getData();
            updated.splice(i, 1);
            localStorage.setItem(KEY, JSON.stringify(updated));
            render();
        });

        box.append(title, info, btn);
        list.appendChild(box);
    });
}

document.addEventListener("DOMContentLoaded", function () {
    const form = document.getElementById("orchardForm");

    if (!form) {
        alert("خطا: فرم باغ پیدا نشد.");
        return;
    }

    form.addEventListener("submit", function (e) {
        e.preventDefault();

        const orchard = {
            name: document.getElementById("name").value.trim(),
            location: document.getElementById("location").value.trim(),
            area: Number(document.getElementById("area").value),
            trees: Number(document.getElementById("trees").value)
        };

        if (!orchard.name || !orchard.location ||
            orchard.area <= 0 || orchard.trees <= 0) {
            alert("لطفاً اطلاعات را کامل وارد کن.");
            return;
        }

        const data = getData();
        data.push(orchard);

        localStorage.setItem(KEY, JSON.stringify(data));

        form.reset();
        render();
        alert("باغ با موفقیت ذخیره شد!");
    });

    render();
});
