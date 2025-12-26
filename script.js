const dogContainer = document.getElementById('dogContainer');
const fetchButton = document.getElementById('fetchDog');

function fetchDog() {
    fetch('https://dog.ceo/api/breeds/image/random')
        .then(response => {
            if (!response.ok) {
                throw new Error('Ошибка сети');
            }
            return response.json();
        })
        .then(data => {
            dogContainer.innerHTML = `<img src="${data.message}" alt="Случайная собака">`;
        })
        .catch(error => {
            dogContainer.innerHTML = `<p>Произошла ошибка: ${error}</p>`;
        });
}

fetchDog();

fetchButton.addEventListener('click', fetchDog);
