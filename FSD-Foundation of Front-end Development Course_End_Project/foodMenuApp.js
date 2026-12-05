
// TheMealDB API
let BASE_URL = "https://www.themealdb.com/api/json/v1/1/search.php?s=";


// Function to load food details
function loadFoodDetails() {

    // Get logged-in user email
    let user = sessionStorage.getItem("emailId");

    document.getElementById("userName").innerHTML =
        user ? " | " + user : "";

    // Get food name from input field
    let foodName = document.getElementById("foodName").value.trim();

    // Create API URL
    let API_URL = BASE_URL + encodeURIComponent(foodName);

    // Get result section
    let resultSection = document.getElementById("result");

    // Display loading message
    resultSection.innerHTML = "<p>Loading delicious food...</p>";

    // Fetch data from API
    fetch(API_URL)

    .then(response => {

        if (!response.ok) {
            throw new Error("Failed to fetch food details");
        }

        return response.json();

    })

    .then(result => {

        let foodDetails = result.meals;

        // Clear previous search results
        resultSection.innerHTML = "";

        // Check whether food is available
        if (foodDetails == null) {

            resultSection.innerHTML =
                "<h3 style='text-align:center; color:#e86c32; width:100%;'>No Food Found!</h3>";

            return;
        }

        // Display each food item
        foodDetails.forEach(menu => {

            // Create food card
            let divTag = document.createElement("div");

            // Create food image
            let foodImage = document.createElement("img");

            foodImage.setAttribute("src", menu.strMealThumb);
            foodImage.setAttribute("alt", menu.strMeal);

            // Create food name
            let foodNameTag = document.createElement("b");

            let foodNameContent =
                document.createTextNode(menu.strMeal);

            foodNameTag.appendChild(foodNameContent);

            // Create food description
            let foodDescriptionTag =
                document.createElement("i");

            let description = menu.strInstructions;

            // Keep description short
            let shortDescription =
                description.length > 250
                ? description.substring(0, 250) + "..."
                : description;

            let foodDescriptionContent =
                document.createTextNode(shortDescription);

            foodDescriptionTag.appendChild(foodDescriptionContent);

            // Append elements to food card
            divTag.appendChild(foodImage);
            divTag.appendChild(foodNameTag);
            divTag.appendChild(foodDescriptionTag);

            // Append food card to result section
            resultSection.appendChild(divTag);

        });

    })

    .catch(error => {

        console.log("Error:", error);

        resultSection.innerHTML =
            "<h3 style='text-align:center; color:#e86c32; width:100%;'>Unable to load food details. Please try again!</h3>";

    })

    .finally(() => {

        console.log("Food Data Loaded");

    });

}


// Keyup event - Search while typing
document.getElementById("foodName")
.addEventListener("keyup", function() {

    loadFoodDetails();

});
