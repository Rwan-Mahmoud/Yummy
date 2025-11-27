// www.themealdb.com/api/json/v1/1/search.php?s=Arrabiata

// ! HTML selectors
var home = document.querySelector(".home");
var maincontainer = document.querySelector(".maincontainer");
var searchContainer = document.querySelector(".searchContainer");
var clickmenu = document.querySelector(".clickmenu");
var innermenu = document.querySelector(".innermenu");
var miniMenu = document.querySelector(".mini-menu");
var icon = document.querySelector(".clickmenu i");
var searchpage = document.querySelector("ul .search");
var searchByName = document.querySelector("#exampleFormControlInput1");
var searchByFirstLetter = document.querySelector("#exampleFormControlInput2");
var categories = document.querySelector(".categories");
var area = document.querySelector(".area");
var ingrdiants = document.querySelector(".ingrdiants");
// var contactLink = document.querySelector(".contactLink");
// var contactSection = document.querySelector(".contac");

const contactLink = document.querySelector(".contactLink");
const contactSection = document.querySelector(".contact");


clickmenu.addEventListener("click", function () {
  innermenu.classList.toggle("open");
  miniMenu.classList.toggle("open");

 
  if (innermenu.classList.contains("open")) {
    icon.classList.replace("fa-bars", "fa-xmark");


    gsap.fromTo(".innermenu ul li", 
      {
        y: 100,
        opacity: 0
      },
      {
        y: 0,
        opacity: 1,
        duration: 0.7,
        ease: "power3.out",
        stagger: 0.1,           
        delay: 0.2
      }
    );

    gsap.fromTo(".innermenu footer", 
      { y: 50, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.8, ease: "power2.out", delay: 0.6 }
    );

  } else {
    icon.classList.replace("fa-xmark", "fa-bars");
  }
});



// !  Variables
let allMealsApi = "https://www.themealdb.com/api/json/v1/1/search.php?s=";
let allCategoryMeals = `https://www.themealdb.com/api/json/v1/1/filter.php`;
let ingrediants = "https://www.themealdb.com/api/json/v1/1/list.php";
let araeApi = "https://www.themealdb.com/api/json/v1/1/filter.php";
let ingrdiantapi = "https://www.themealdb.com/api/json/v1/1/filter.php";

// ! search
// searchpage.addEventListener("click", function () {
//   maincontainer.innerHTML = "";
//   contactSection.classList.add("d-none");
//   searchContainer.classList.remove("d-none");
//   innermenu.classList.remove("active");
//   icon.classList.replace("fa-xmark", "fa-bars");
// });

// searchByName.addEventListener("input", async function () {
//   let searchedMeal = searchByName.value.trim();
//   if (searchedMeal === "") {
//     console.clear();
//     maincontainer.innerHTML = "";
//     return;
//   }
//   let response = await fetch(
//     `https://www.themealdb.com/api/json/v1/1/search.php?s=${searchedMeal}`
//   );
//   let data = await response.json();
//   let specificmeals = data.meals;
//   console.log(specificmeals);
//   maincontainer.innerHTML = "";

//   for (let [index, specificmeal] of specificmeals.entries()) {
//     console.log(index);
//     console.log(specificmeal);

//     let mealCard = `
//     <div class=" col-md-2 col-lg-3">
//             <div class="inner">
//               <div class="mealimg">
//                 <img
//                   class="w-100"
//                   src="${specificmeal.strMealThumb}"
//                   alt=""
//                 />
//                 <div class="mealname">
//                   <p>${specificmeal.strMeal}</p>
//                 </div>
//               </div>
//             </div>
//           </div>
//     `;

//     maincontainer.innerHTML += mealCard;
//   }
// });

// searchByFirstLetter.addEventListener("input", async function () {
//   let searchbyfirstletter = searchByFirstLetter.value.trim();
//   if (searchbyfirstletter == "") {
//     console.clear();
//     maincontainer.innerHTML = "";
//     return;
//   }

//   if (searchbyfirstletter.length > 1) {
//     searchByFirstLetter.value = searchbyfirstletter[0];
//     searchbyfirstletter = searchbyfirstletter[0];
//   }
//   let nextresponse = await fetch(
//     `https://www.themealdb.com/api/json/v1/1/search.php?f=${searchbyfirstletter}`
//   );
//   let nextresponsedata = await nextresponse.json();
//   let nextresponsedataMeals = nextresponsedata.meals;
//   console.log(nextresponsedataMeals);

//   for (let [index, nextresponsedataMeal] of nextresponsedataMeals.entries()) {
//     console.log(index);
//     console.log(nextresponsedataMeal);
//     let nextresponsedataMealcard = `
//     <div class=" col-md-2 col-lg-3 search-card">
//             <div class="inner">
//               <div class="mealimg">
//                 <img
//                   class="w-100"
//                   src="${nextresponsedataMeal.strMealThumb}"
//                   alt=""
//                 />
//                 <div class="mealname">
//                   <p>${nextresponsedataMeal.strMeal}</p>
//                 </div>
//               </div>
//             </div>
//           </div>
//     `;

//     maincontainer.innerHTML += nextresponsedataMealcard;
//   }

// });

// ! Search
searchpage.addEventListener("click", function () {
  maincontainer.innerHTML = "";
  contactSection.classList.add("d-none");
  searchContainer.classList.remove("d-none");
  innermenu.classList.remove("active");
  icon.classList.replace("fa-xmark", "fa-bars");

  innermenu.classList.remove("open")
  miniMenu.classList.remove("open")
});

// ! Search by Name
searchByName.addEventListener("input", async function () {
  let term = searchByName.value.trim();

  if (term === "") {
    maincontainer.innerHTML = "";
    return;
  }

  await getAllMeals(
    `https://www.themealdb.com/api/json/v1/1/search.php?s=${term}`
  );
  // searchContainer.classList.add("d-none")
});

// ! Search by First Letter
searchByFirstLetter.addEventListener("input", async function () {
  let letter = searchByFirstLetter.value.trim();

  if (letter === "") {
    maincontainer.innerHTML = "";
    return;
  }

  if (letter.length > 1) {
    letter = letter[0].toUpperCase();
    searchByFirstLetter.value = letter;
  }

  await getAllMeals(
    `https://www.themealdb.com/api/json/v1/1/search.php?f=${letter}`
  );
  // searchContainer.classList.add("d-none")
});

//! Home Page  (getAllMeals function)
async function getAllMeals(api) {
  let randommeal = await fetch(`${api}`);
  let data = await randommeal.json();
  let meals = data.meals;
  maincontainer.innerHTML = " ";

  console.log(meals);
  for (let [index, meal] of meals.entries()) {
    console.log(index);
    console.log(meal);
    mealCard = `
      <div class="col-md-3 meal-card">
            <div class="inner rounded-2 overflow-hidden">
              <div class="mealimg">
                <img
                  class="w-100"
                  src="${meal.strMealThumb}"
                  alt=""
                />
                <div class="mealname">
                  <p class="fs-3">${meal.strMeal}</p>
                </div>
              </div>
            </div>
          </div>
      `;
    maincontainer.innerHTML += mealCard;
  }
  let mealCards = document.querySelectorAll(".meal-card");
  for (let [index, mealCard] of mealCards.entries()) {
    mealCard.addEventListener("click", async function () {
      let mealId = meals[index].idMeal;

      let res = await fetch(
        `https://www.themealdb.com/api/json/v1/1/lookup.php?i=${mealId}`
      );
      let data = await res.json();
      let meal = data.meals[0];

      maincontainer.innerHTML = "";

      let recipesHTML = "";
      for (let i = 1; i <= 20; i++) {
        let ingredient = meal[`strIngredient${i}`];
        let measure = meal[`strMeasure${i}`];
        if (ingredient && ingredient.trim() !== "") {
          recipesHTML += `<li><button class="btn-bg border-0 rounded-2 p-2">${
            measure || ""
          } ${ingredient}</button></li>`;
        }
      }

      let tagsHTML = "";
      if (meal.strTags) {
        let tags = meal.strTags.split(",");
        tags.forEach((tag) => {
          tagsHTML += `<button class="btn-bg border-0 rounded-2 p-2 mb-2 me-2">${tag.trim()}</button>`;
        });
      }

      let detailsHTML = `
      <div class="row g-5 text-white">
        <div class="col-lg-4">
          <img class="w-100 rounded-3" src="${meal.strMealThumb}" alt="${
        meal.strMeal
      }">
          <h1 class="mt-3">${meal.strMeal}</h1>
        </div>
        <div class="col-lg-8">
          <h2>Instructions</h2>
          <p>${meal.strInstructions}</p>
          <h3 class="fw-bold">Area : <span class="fw-normal">${
            meal.strArea
          }</span></h3>
          <h3 class="fw-bold">Category : <span class="fw-normal">${
            meal.strCategory
          }</span></h3>
          <h3>Recipes :</h3>
          <ul class="ps-0 d-flex flex-wrap gap-3 list-unstyled">${recipesHTML}</ul>
          <h3>Tags :</h3>
          <div class="mb-4">${tagsHTML || ""}</div>
          <a href="${
            meal.strSource
          }" target="_blank" class="btn btn-success">Source</a>
          <a href="${
            meal.strYoutube
          }" target="_blank" class="btn btn-danger">Youtube</a>
        </div>
      </div>`;

      maincontainer.innerHTML = detailsHTML;
      searchContainer.classList.add("d-none");
    });
  }
}
getAllMeals(allMealsApi);

//! Categories
categories.addEventListener("click", async function () {
  console.clear;
  maincontainer.innerHTML = " ";
  contactSection.classList.add("d-none");
  searchContainer.classList.add("d-none");
  innermenu.classList.remove("open")
  miniMenu.classList.remove("open")
  icon.classList.replace("fa-xmark", "fa-bars");

  let responseCategories = await fetch(
    "https://www.themealdb.com/api/json/v1/1/categories.php"
  );
  let responseCategoriesData = await responseCategories.json();
  let responseCategoriesArray = responseCategoriesData.categories;
  console.log(responseCategoriesArray);

  for (let [index, category] of responseCategoriesArray.entries()) {
    let categoryCard = `<div class="col-md-3 category-card">
            <div class="inner">
              <div class="mealimg">
                <img
                  class="w-100"
                  src="${category.strCategoryThumb}"
                  alt=""
                />
                <div class="mealname d-flex flex-column justify-content-center align-items-center ">
                  <p class="mname">${category.strCategory}</p>
                  <p class="description">${category.strCategoryDescription}</p>
                </div>
              </div>
            </div>
          </div>`;

    maincontainer.innerHTML += categoryCard;
  }
  let categorycards = document.querySelectorAll(".category-card");
  for (let [index, categorycard] of categorycards.entries()) {
    categorycard.addEventListener("click", async function () {
      let category = responseCategoriesArray[index];
      let catapi = `https://www.themealdb.com/api/json/v1/1/filter.php?c=${category.strCategory}`;
      await getAllMeals(catapi);
    });
  }
});

// ! Area
area.addEventListener("click", async function () {
  console.clear;
  maincontainer.innerHTML = "";
  contactSection.classList.add("d-none");
  searchContainer.classList.add("d-none");
    innermenu.classList.remove("open")
  miniMenu.classList.remove("open")
  icon.classList.replace("fa-xmark", "fa-bars");

  let arearesponse = await fetch(
    "https://www.themealdb.com/api/json/v1/1/list.php?a=list"
  );
  let areasData = await arearesponse.json();
  let areas = areasData.meals;
  console.log(areas);

  for (let [index, area] of areas.entries()) {
    let areaCard = ` 

       <div class=" col-md-3 area-card">
          <div class=" text-center g-3">
            <div>
              <i class="fs-2 text-white fa-solid fa-house-laptop"></i>
            </div>
            <h1 class="fs-5 text-white">${area.strArea}</h1>
          </div>
        </div>`;
    maincontainer.innerHTML += areaCard;
  }

  let areaCards = document.querySelectorAll(".area-card");

  for (let [index, areaCard] of areaCards.entries()) {
    areaCard.addEventListener("click", async function () {
      let thisArea = areas[index];
      treaApi = `${araeApi}?a=${thisArea.strArea}`;

      await getAllMeals(treaApi);
    });
  }
});

//! Ingrediants
ingrdiants.addEventListener("click", async function () {
  console.clear;
  maincontainer.innerHTML = "";
  searchContainer.classList.add("d-none");
  contactSection.classList.add("d-none");
  innermenu.classList.remove("open")
  miniMenu.classList.remove("open")
  icon.classList.replace("fa-xmark", "fa-bars");

  let ingrdiantsApi = await fetch(
    "https://www.themealdb.com/api/json/v1/1/list.php?i=list"
  );
  let ingrdiantsData = await ingrdiantsApi.json();
  let ingrdiantsMeals = ingrdiantsData.meals;
  console.log(ingrdiantsMeals);

  for (let i = 0; i < 20 && i < ingrdiantsMeals.length; i++) {
    let ingrdiantsMeal = ingrdiantsMeals[i];

    let ingrediantCard = `
      <div class="col-md-3 mb-4">
        <div class="ingrediant-card inner text-center position-relative overflow-hidden">
          <i class="fs-1 text-white fa-solid fa-drumstick-bite"></i>
          <h1 class="fs-5 text-white mt-3">${ingrdiantsMeal.strIngredient}</h1>
          <p class="text-white small">
            ${
              ingrdiantsMeal.strDescription
                ? ingrdiantsMeal.strDescription.slice(0, 100) + "..."
                : "No description available"
            }
          </p>
        </div>
      </div>`;

    maincontainer.innerHTML += ingrediantCard;
  }
  let ingrediantCards = document.querySelectorAll(".ingrediant-card");

  for (let [index, ingrediantCard] of ingrediantCards.entries()) {
    ingrediantCard.addEventListener("click", async function () {
      let inneringredian = ingrdiantsMeals[index];
      let inneringredianApi = `${ingrdiantapi}?i=${inneringredian.strIngredient}`;

      await getAllMeals(inneringredianApi);
    });
  }
});

// ! Contact Us

contactLink.addEventListener("click", function () {
  maincontainer.innerHTML = "";
  searchContainer.classList.add("d-none");
  contactSection.classList.remove("d-none");
  innermenu.classList.remove("open")
  miniMenu.classList.remove("open")
  icon.classList.replace("fa-xmark", "fa-bars");
});

const userName = document.getElementById("userName");
const userEmail = document.getElementById("userEmail");
const userPhone = document.getElementById("userPhone");
const userAge = document.getElementById("userAge");
const userPassword = document.getElementById("userPassword");
const userRepassword = document.getElementById("userRepassword");
const submitBtn = document.getElementById("submitBtn");

const nameRegex = /^[A-Za-z\s]{3,30}$/;
const emailRegex = /^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/;
const phoneRegex = /^(010|011|012|015)[0-9]{8}$|^[\+]?[0-9]{10,14}$/;
const ageRegex = /^(1[0-9]|[2-7][0-9]|80)$/;
const passwordRegex = /^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d@$!%*?&]{8,}$/;

function validateAll() {
  const isNameValid = nameRegex.test(userName.value.trim());
  const isEmailValid = emailRegex.test(userEmail.value.trim());
  const isPhoneValid = phoneRegex.test(userPhone.value.trim());
  const isAgeValid = ageRegex.test(userAge.value);
  const isPasswordValid = passwordRegex.test(userPassword.value);
  const isRepasswordValid =
    userPassword.value === userRepassword.value && userRepassword.value !== "";

  toggleValidation(userName, isNameValid);
  toggleValidation(userEmail, isEmailValid);
  toggleValidation(userPhone, isPhoneValid);
  toggleValidation(userAge, isAgeValid);
  toggleValidation(userPassword, isPasswordValid);
  toggleValidation(userRepassword, isRepasswordValid);

  if (
    isNameValid &&
    isEmailValid &&
    isPhoneValid &&
    isAgeValid &&
    isPasswordValid &&
    isRepasswordValid
  ) {
    submitBtn.disabled = false;
    submitBtn.classList.remove("btn-outline-danger");
    submitBtn.classList.add("btn-danger");
  } else {
    submitBtn.disabled = true;
    submitBtn.classList.remove("btn-danger");
    submitBtn.classList.add("btn-outline-danger");
  }
}

function toggleValidation(input, isValid) {
  if (input.value === "") {
    input.classList.remove("is-valid", "is-invalid");
    input.nextElementSibling.style.display = "none";
  } else if (isValid) {
    input.classList.remove("is-invalid");
    input.classList.add("is-valid");
    input.nextElementSibling.style.display = "none";
  } else {
    input.classList.remove("is-valid");
    input.classList.add("is-invalid");
    input.nextElementSibling.style.display = "block";
  }
}

[userName, userEmail, userPhone, userAge, userPassword, userRepassword].forEach(
  (input) => {
    input.addEventListener("input", validateAll);
  }
);

submitBtn.addEventListener("click", function () {
  if (!submitBtn.disabled) {
    Swal.fire({
      position: "top-end",
      icon: "success",
      title: "Data was sent successfully",
      showConfirmButton: false,
      timer: 1500,
    });
  }
});
////////////////////////////////////////
