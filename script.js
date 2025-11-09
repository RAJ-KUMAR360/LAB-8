let recipes = [];
let editIndex = -1; // -1 means currently not editing

const form = document.getElementById("recipeForm");
const titleInput = document.getElementById("title");
const ingredientsInput = document.getElementById("ingredients");
const instructionsInput = document.getElementById("instructions");
const imageInput = document.getElementById("image");
const recipeList = document.getElementById("recipeList");

form.addEventListener("submit", function (e) {
  e.preventDefault();

  const title = titleInput.value.trim();
  const ingredients = ingredientsInput.value.trim();
  const instructions = instructionsInput.value.trim();

  if (!title || !ingredients || !instructions) {
    alert("Please fill in all required fields!");
    return;
  }

  // Handle image
  const file = imageInput.files[0];
  if (file) {
    const reader = new FileReader();
    reader.onload = function () {
      const imageURL = reader.result;
      saveRecipe(title, ingredients, instructions, imageURL);
    };
    reader.readAsDataURL(file);
  } else {
    saveRecipe(title, ingredients, instructions, "");
  }
});

function saveRecipe(title, ingredients, instructions, imageURL) {
  const recipe = { title, ingredients, instructions, imageURL };

  if (editIndex === -1) {
    // Add new
    recipes.push(recipe);
  } else {
    // Update existing
    recipes[editIndex] = recipe;
    editIndex = -1;
    form.querySelector("button").textContent = "Add Recipe";
  }

  form.reset();
  displayRecipes();
}

function displayRecipes() {
  recipeList.innerHTML = "";

  recipes.forEach((recipe, index) => {
    const div = document.createElement("div");
    div.classList.add("recipe");

    div.innerHTML = `
      <h3>${recipe.title}</h3>
      ${recipe.imageURL ? `<img src="${recipe.imageURL}" alt="Recipe Image">` : ""}
      <p><strong>Ingredients:</strong> ${recipe.ingredients}</p>
      <p><strong>Instructions:</strong> ${recipe.instructions}</p>
      <div class="actions">
        <button onclick="editRecipe(${index})">Edit</button>
        <button class="delete" onclick="deleteRecipe(${index})">Delete</button>
      </div>
    `;

    recipeList.appendChild(div);
  });
}

function editRecipe(index) {
  const recipe = recipes[index];
  titleInput.value = recipe.title;
  ingredientsInput.value = recipe.ingredients;
  instructionsInput.value = recipe.instructions;
  editIndex = index;
  form.querySelector("button").textContent = "Update Recipe";
}

function deleteRecipe(index) {
  if (confirm("Are you sure you want to delete this recipe?")) {
    recipes.splice(index, 1);
    displayRecipes();
  }
}
