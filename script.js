let allRecipes = [];
let skip = 0;
const limit = 30;

const container = document.getElementById("recipeContainer");

// 🔄 LOAD RECIPES
function loadRecipes() {
    fetch(`https://dummyjson.com/recipes?limit=${limit}&skip=${skip}`)
    .then(res => res.json())
    .then(data => {
        allRecipes = [...allRecipes, ...data.recipes];
        displayRecipes(allRecipes);
        skip += limit;
    })
    .catch(() => alert("Error loading recipes"));
}

// 📦 DISPLAY RECIPES
function displayRecipes(recipes) {
    container.innerHTML = "";

    recipes.forEach(recipe => {
        const card = document.createElement("div");
        card.className = "card";

        card.innerHTML = `
            <img src="${recipe.image}">
            <h3>${recipe.name}</h3>

            <div style="display:flex; gap:10px; justify-content:center;">
                <button onclick="viewRecipe(${recipe.id})">View</button>
                <button onclick="saveRecipe(${recipe.id})">❤️</button>
            </div>
        `;

        container.appendChild(card);
    });
}

// ➡️ VIEW RECIPE
function viewRecipe(id) {
    window.location.href = `recipe.html?id=${id}`;
}

// ❤️ SAVE TO BACKEND WISHLIST (WITH LOGIN)
function saveRecipe(id) {
    const username = localStorage.getItem("user");

    if (!username) {
        alert("Please login first");
        window.location.href = "login.html";
        return;
    }

    fetch(`https://dummyjson.com/recipes/${id}`)
    .then(res => res.json())
    .then(recipe => {
        fetch('/api/wishlist', {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({ username, recipe })
        })
        .then(res => res.json())
        .then(data => alert(data.message));
    });
}

// 🔍 FILTER
function filterRecipes() {
    const value = document.getElementById("filter").value;

    if (value === "all") {
        displayRecipes(allRecipes);
    } else {
        const filtered = allRecipes.filter(r => r.cuisine === value);
        displayRecipes(filtered);
    }
}

// 💌 CONTACT FORM
function sendMessage() {
    const name = document.getElementById("name").value;
    const email = document.getElementById("email").value;
    const message = document.getElementById("message").value;

    fetch('/api/contact', {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({ name, email, message })
    })
    .then(res => res.json())
    .then(data => alert(data.message));
}

// 🚀 LOAD FIRST TIME
loadRecipes();