const URL = "https://api.unsplash.com/photos/random";
const access_key = "8n6WOm00I-cMkzsr-FvQ2fC4vSnfGfDSqPFGfXNyPbs";

const inputField = document.getElementById('search-field');
const searchButton = document.getElementById('search-button');
const ImageSection = document.querySelector('.image-section');

const fetchImages = async () => {
    const query = inputField.value.trim();
    const finalUrl = `${URL}?query=${query}&count=8&client_id=${access_key}`;
    const response = await fetch(finalUrl);
    if (!response.ok) return;
    const ImageArray = await response.json();

    ImageSection.innerHTML = "";
    ImageArray.forEach(image => {
        const img = document.createElement('img')
        img.src = image.urls.regular;
        ImageSection.appendChild(img);
    });
}
searchButton.addEventListener('click', fetchImages)