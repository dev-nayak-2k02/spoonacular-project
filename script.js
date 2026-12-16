const API_KEY = 'fd5c52992ce94db8aae1c71e1104d1fe';
const recipeList = document.querySelector("#recipe-list");

function displayReceipes(recipes){
    recipeList.innerHTML = "";
    recipes.forEach((recipe) => {
        
        const li = document.createElement("li");
        li.classList.add("recipe-item");

        const img = document.createElement("img");
        img.src = recipe.image;
        img.alt = recipe.title;

        const heading = document.createElement("h2");
        heading.textContent = recipe.title;                                                         

        const para = document.createElement("p");

        const strong = document.createElement("strong");
        strong.textContent = "Ingredients: ";

        // Extracting ingredients
        const ingredients = recipe.extendedIngredients
            .map((item) => item.original)
            .join();

        para.append(strong, ingredients);

        // a tag for creating link to the page
        const anchor = document.createElement("a");
        anchor.textContent = "View Recipe";
        anchor.href = recipe.sourceUrl;
        anchor.target = "_blank";
        anchor.rel = "noopener noreferrer";

        // appending all list elements
        li.append(img, heading, para, anchor);

        // final append
        recipeList.append(li);
    })
}

async function getRecipes() {
    const getUrl = await fetch(`https://api.spoonacular.com/recipes/random?number=10&apiKey=${API_KEY}`);
    const response = await getUrl.json();
    return response.recipes;
}

async function init(){
    const recipes = await getRecipes();
    displayReceipes(recipes);
}

init()