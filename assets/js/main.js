// تابع برای بارگذاری Template
function loadTemplate(id, file) {
    fetch(file)
        .then(response => response.text())
        .then(data => {
            document.getElementById(id).innerHTML = data;
        })
        .catch(error => console.error('Error loading template:', error));
}

// بارگذاری Header، Sections و Footer
loadTemplate("header", "templates/header.html");
loadTemplate("sections", "templates/sections.html");
loadTemplate("footer", "templates/footer.html");
