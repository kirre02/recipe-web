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
    const recipeList = document.getElementById('recipe-list');
    data.forEach(recipe => {
        const card = document.createElement('div');
        card.classList.add('recipe-card');
        card.innerHTML = `
            <img src="${recipe.image}" alt="${recipe.title}">
            <h3>${recipe.title}</h3>
            <p>${recipe.category}</p>
            <a href="recipe.html?id=${recipe.id}">Se recept</a>
        `;
        recipeList.appendChild(card);
    });
})
.catch(err => console.error('Fel vid laddning av recept:', err));
