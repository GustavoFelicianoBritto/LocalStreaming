document.addEventListener("DOMContentLoaded", function() {
    // Função para carregar um componente HTML em um elemento
    const loadComponent = (elementId, url) => {
        fetch(url)
            .then(response => {
                if (!response.ok) {
                    throw new Error(`Erro ao carregar ${url}: ${response.statusText}`);
                }
                return response.text();
            })
            .then(data => {
                document.getElementById(elementId).innerHTML = data;
            })
            .catch(error => console.error(error));
    };

    // Carrega o header no elemento com id="header-placeholder"
    loadComponent("header-placeholder", "header.html");


});
