
fetch('../api_module/data.json')
    .then(response => {
        if (!response.ok) {
            throw new Error('Network issue: ' + response.status);
        }

        return response.json();
    })
    .then(data => {
        document.getElementById("about-title").textContent = data.title;

        document.getElementById("about-content").textContent = data.description;
    })
    .catch(error => {
        console.error('Error loading JSON:', error);
    });
