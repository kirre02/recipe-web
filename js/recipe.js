const urlParams = new URLSearchParams(window.location.search);
const recipeId = urlParams.get('id');

const recipeDetail = document.getElementById('recipe-detail');
const feedbackDiv = document.getElementById('user-feedback');
const form = document.getElementById('rating-form');

const hamburger = document.querySelector('.hamburger');
const navLinks = document.querySelector('.nav-links');

if(hamburger){
    hamburger.addEventListener('click', () => {
        navLinks.classList.toggle('show');
    });
}


fetch('data/recipes.json')
.then(response => response.json())
.then(data => {
    const recipe = data.find(r => r.id == recipeId);
    if(recipe){
        recipeDetail.innerHTML = `
            <h2>${recipe.title}</h2>
            <img src="${recipe.image}" alt="${recipe.title}" class="recipe-img">
            <p class="category">Kategori: ${recipe.category}</p>

            <div class="info-grid">
                <div class="ingredients">
                    <h3>Ingredienser</h3>
                    <ul>
                        ${recipe.ingredients.map(ing => `<li>${ing}</li>`).join('')}
                    </ul>
                </div>
                <div class="steps">
                    <h3>Steg-för-steg</h3>
                    <ol>
                        ${recipe.steps.map(step => `<li>${step}</li>`).join('')}
                    </ol>
                </div>
            </div>
        `;
    } else {
        recipeDetail.innerHTML = "<p>Receptet kunde inte hittas.</p>";
    }
})
.catch(err => console.error('Fel vid laddning av recept:', err));

form.addEventListener('submit', function(e){
    e.preventDefault();
    const username = document.getElementById('username').value.trim();
    const rating = document.getElementById('rating').value;
    const comment = document.getElementById('comment').value.trim();

    if(username.length < 3){
        alert("Namn måste vara minst 3 tecken.");
        return;
    }
    if(comment.length < 5){
        alert("Kommentaren måste vara minst 5 tecken.");
        return;
    }

    feedbackDiv.innerHTML = `
        <p><strong>${username}</strong> gav betyg <strong>${rating}</strong> av 5</p>
        <p>Kommentar: ${comment}</p>
    `;
    form.reset();
});
