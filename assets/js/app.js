

function getData(type) {
    return JSON.parse(localStorage.getItem(type)) || [];
}


function saveData(type, data) {
    localStorage.setItem(type, JSON.stringify(data));
}


function displayData(type) {
    const list = document.getElementById(type + "List");

    if (!list) return;

    const data = getData(type);
    list.replaceChildren();

    data.forEach(function(item) {
        const li = document.createElement("li");

        li.textContent = Object.values(item).join(" - ");

        list.appendChild(li);
    });
}


document.querySelectorAll("[data-form]").forEach(function(form) {

    const type = form.dataset.form;
    const message = form.querySelector(".message");

    form.addEventListener("submit", function(event) {

        event.preventDefault();

        
        const formData = new FormData(form);
        const newItem = Object.fromEntries(formData.entries());

   
        if (!form.checkValidity()) {
            form.reportValidity();
            return;
        }

        const data = getData(type);

     
        if (type === "moniteurs") {
            const existe = data.some(function(item) {
                return item.identifiant === newItem.identifiant;
            });

            if (existe) {
                message.textContent =
                    "Cet identifiant existe déjà !";
                message.style.color = "red";
                return;
            }
        }

      
        data.push(newItem);

 
        saveData(type, data);

        
        displayData(type);

        message.textContent = "Ajout effectué avec succès !";
        message.style.color = "green";

        form.reset();
    });

    
    form.addEventListener("reset", function() {
        if (message) {
            message.textContent = "";
        }
    });

    displayData(type);
});
