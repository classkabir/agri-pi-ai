const translations = {
  fa: {
    dir: "rtl",
    title: "دستیار هوشمند کشاورزی",
    apple: "مدیریت باغ سیب",
    wheat: "مدیریت گندم",
    sunflower: "مدیریت آفتابگردان",
    diagnosis: "تشخیص بیماری",
    assistant: "دستیار هوشمند"
  },
  en: {
    dir: "ltr",
    title: "Smart Agriculture Assistant",
    apple: "Apple Orchard Management",
    wheat: "Wheat Management",
    sunflower: "Sunflower Management",
    diagnosis: "Disease Detection",
    assistant: "AI Assistant"
  }
};

function changeLanguage(lang) {
  const t = translations[lang];
  if (!t) return;

  document.documentElement.lang = lang;
  document.documentElement.dir = t.dir;

  Object.keys(t).forEach(key => {
    if (key !== "dir") {
      const element = document.getElementById(key);
      if (element) element.textContent = t[key];
    }
  });

  localStorage.setItem("wheatpi_language", lang);
}

document.addEventListener("DOMContentLoaded", () => {
  const saved = localStorage.getItem("wheatpi_language") || "fa";
  document.getElementById("language").value = saved;
  changeLanguage(saved);
});
