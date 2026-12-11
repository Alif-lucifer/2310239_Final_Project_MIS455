// All meals we got from the API for the last search
var allMeals = [];

// How many meals are already shown on the page
var shownCount = 0;


// Runs when the user clicks the Search button
function searchMeal() {
    var searchText = document.getElementById("searchInput").value;
    var count = document.getElementById("countInput").value;
    var message = document.getElementById("message");

    // Check the inputs
    if (searchText == "") {
        document.getElementById("displayArea").textContent = " ";
        document.getElementById("showAllBtn").style.display = "none";
        message.textContent = "Please type a meal name.";
        return;
    }

    if (count == "" || count < 1) {
        document.getElementById("displayArea").textContent = " ";
        document.getElementById("showAllBtn").style.display = "none";
        message.textContent = "Please enter how many results you want (1 or more).";
        return;
    }

    // Put the typed text at the end of the API URL
    var url = "https://www.themealdb.com/api/json/v1/1/search.php?s=" + searchText;

    message.textContent = "Loading...";

    fetch(url)
        .then(function (response) {
            return response.json();
        })
        .then(function (data) {
            display(data);
        })
        .catch(function (error) {
            message.textContent = "Something went wrong. Please try again.";
            console.log(error);
        });
}


// Shows the meals from a new search
function display(data) {
    // Erase the old results first
    var oldContent = document.getElementById("displayArea");
    oldContent.textContent = " ";

    var message = document.getElementById("message");
    var showAllBtn = document.getElementById("showAllBtn");
    showAllBtn.style.display = "none";

    // The API sends meals = null when nothing is found
    if (data.meals == null) {
        allMeals = [];
        shownCount = 0;
        message.textContent = "No meal found.";
        return;
    }

    allMeals = data.meals;
    message.textContent = allMeals.length + " meal(s) found.";

    // Show only the number of meals the user asked for
    var count = Number(document.getElementById("countInput").value);
    if (count > data.meals.length) {
        count = data.meals.length;
    }

    for (var i = 1; i <= count; i++) {
        var newDiv = document.createElement("div");
        newDiv.classList.add("innerStyle");
        newDiv.classList.add("col-md-6");
        newDiv.classList.add("col-lg-4");
        newDiv.innerHTML = `<div class="card">
                                <img src="${data.meals[i-1].strMealThumb}" class="card-img-top">
                                <div class="card-body">
                                    <h5 class="card-title">Meal Title: ${data.meals[i-1].strMeal}</h5>
                                    <p><b>Meal ID:</b> ${data.meals[i-1].idMeal}</p>
                                    <p><b>Meal Name:</b> ${data.meals[i-1].strMeal}</p>
                                    <p><b>Cooking Instruction:</b></p>
                                    <p class="instructions">${data.meals[i-1].strInstructions}</p>
                                </div>
                            </div>`;
        oldContent.appendChild(newDiv);
    }

    shownCount = count;

    // Show the SHOW ALL button only if more meals are left
    if (shownCount < allMeals.length) {
        showAllBtn.style.display = "inline-block";
    }

}


// Runs when the user clicks SHOW ALL
function showAll() {
    var oldContent = document.getElementById("displayArea");

    // Start after the meals that are already shown
    for (var i = shownCount + 1; i <= allMeals.length; i++) {
        var newDiv = document.createElement("div");
        newDiv.classList.add("innerStyle");
        newDiv.classList.add("col-md-6");
        newDiv.classList.add("col-lg-4");
        newDiv.innerHTML = `<div class="card">
                                <img src="${allMeals[i-1].strMealThumb}" class="card-img-top">
                                <div class="card-body">
                                    <h5 class="card-title">Meal Title: ${allMeals[i-1].strMeal}</h5>
                                    <p><b>Meal ID:</b> ${allMeals[i-1].idMeal}</p>
                                    <p><b>Meal Name:</b> ${allMeals[i-1].strMeal}</p>
                                    <p><b>Cooking Instruction:</b></p>
                                    <p class="instructions">${allMeals[i-1].strInstructions}</p>
                                </div>
                            </div>`;
        oldContent.appendChild(newDiv);
    }

    shownCount = allMeals.length;

    // Nothing left to show, so hide the button
    document.getElementById("showAllBtn").style.display = "none";
}
