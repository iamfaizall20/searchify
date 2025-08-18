const URL = "https://api.unsplash.com/photos/random";
const access_key = "8n6WOm00I-cMkzsr-FvQ2fC4vSnfGfDSqPFGfXNyPbs";

const search_field = document.getElementById('input-field');
const search_icon = document.getElementById('search-icon');
const images_grid = document.querySelector('.searched-images');
const featured_images = document.querySelector('.featured-images');
const loader = document.querySelector('.loader');

const fetchImages = async () => {
    const query = search_field.value.trim();

    if (!query) {
        return;
    }

    const finalUrl = `${URL}?query=${query}&count=8&client_id=${access_key}`;
    const response = await fetch(finalUrl);
    if (!response.ok) return;
    const ImageArray = await response.json();

    featured_images.style.display = "none";
    images_grid.innerHTML = "";

    ImageArray.forEach(image => {
        const img = document.createElement('img')
        img.src = image.urls.regular;
        images_grid.appendChild(img);
    });

}
search_icon.addEventListener('click', async () => {
    loader.style.display = "flex";
    search_icon.style.display = "none";

    try {
        await fetchImages();
        search_field.value = "";
    } catch (error) {

    } finally {
        loader.style.display = "none";
        search_icon.style.display = "flex";
    }
})

search_field.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') search_icon.click();
})

window.addEventListener('keydown', () => {
    search_field.focus();
})