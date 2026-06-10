

//----loading---//
$("document").ready(function () {
  $(".lds-roller").fadeOut(700, function () {
    $("#loading-main-section").fadeOut(300);
    $("body").css("overflow", "auto");
  });
});
//-------------------------------------------------
async function areaData(area) {
  var meal = await fetch(
    `https://www.themealdb.com/api/json/v1/1/filter.php?a=${area}`
  );
  let meals = await meal.json();
  $(".search-section").addClass("d-none");
  $(".main-departments").removeClass("d-none");
  $(".area-details").siblings().addClass("d-none");
  $(".area-details").removeClass("d-none");
  var Meal = "";
  var size = 20;
  if (meals.meals.length < 20) { size = meals.meals.length }
  for (var i = 0; i < size; i++) {
    Meal += `<div class="col-md-6 col-lg-3 my-3">
          <div  class="mealcontainer position-relative cursor" onclick="getData(${meals.meals[i].idMeal})">
              <div class="meal">
                  <img src="${meals.meals[i].strMealThumb}" class="w-100 rounded ">
                  <div class="layout-data d-flex align-items-center text-center">
                      <h2 class="px-2 meal-name fs-3 fw-normal">${meals.meals[i].strMeal}</h2>
          
                  </div>
  
              </div>
          </div>
  
      </div>
       `;
  }
  $(".area-details").html(Meal);
}

async function getArea() {
  var area = await fetch(
    `https://www.themealdb.com/api/json/v1/1/list.php?a=list`
  );
  var areas = await area.json();
  $(".contact-info").addClass("d-none")
  $(".search-section").addClass("d-none");
  $(".main-departments").removeClass("d-none");
  $(".info-area").siblings().addClass("d-none");
  $(".info-area").removeClass("d-none");
  var box = "";
  for (var i = 0; i < 20; i++) {
    box += `<div class="col-md-6 col-lg-3 my-3 ">
        <div class="rounded position-relative">
            <div onclick="areaData('${areas.meals[i].strArea}')" class="boxArea text-white">
                <i class="fa-solid fa-city fa-3x"></i>
                <h2 class="text-white">${areas.meals[i].strArea}</h2>
            </div>
        </div>
    </div>`;
  }

  $(".info-area").html(box);
}
$("#area").click(function () {
  getArea();
});

//-------------------------------------
async function getCategory(category) {
  let meal = await fetch(
    `https://www.themealdb.com/api/json/v1/1/filter.php?c=${category}`
  );
  var meals = await meal.json();
  $(".search-section").addClass("d-none");
  $(".main-departments").removeClass("d-none");
  $(".category-details").siblings().addClass("d-none");
  $(".category-details").removeClass("d-none");
  var Meal = "";
  var size = 20;
  if (meals.meals.length < 20) { size = meals.meals.length }
  for (var i = 0; i < size; i++) {
    Meal += `<div class="col-md-6 col-lg-3 my-3">
          <div  class="mealcontainer position-relative cursor" onclick="getData(${meals.meals[i].idMeal})">
              <div class="meal" >
                  <img src="${meals.meals[i].strMealThumb}" class="w-100 rounded ">
                  <div class="layout-data d-flex align-items-center text-center">
                      <h2 class="px-2 meal-name fs-3 fw-normal">${meals.meals[i].strMeal}</h2>
                  </div>
  
              </div>
          </div>
  
      </div>
       `;
  }

  $(".category-details").html(Meal);
}
//--------------------------------------------
async function getData(id) {
  let meal = await fetch(
    `https://www.themealdb.com/api/json/v1/1/lookup.php?i=${id}`
  );
  let meals = await meal.json();
  $(".search-section").addClass("d-none");
  $(".main-departments").removeClass("d-none");
  $(".info-meal").siblings().addClass("d-none");
  $(".info-meal").removeClass("d-none");
  $(".mealhead").html(meals.meals[0].strMeal);
  $(".image-meal").attr("src", `${meals.meals[0].strMealThumb}`);
  $(".instruction").html(`${meals.meals[0].strInstructions}`);
  $(".area").html(`${meals.meals[0].strArea}`);
  $(".category").html(`${meals.meals[0].strCategory}`);
  $(".source").attr("href", `${meals.meals[0].strSource}`);
  $(".youtube").attr("href", `${meals.meals[0].strYoutube}`);
  let myMeal = meals.meals[0];
  let count = 1;
  let ingredients = [];
  for (let i in myMeal) {
    let ingredient = "";
    let measure = "";
    if (i.startsWith("strIngredient") && myMeal[i]) {
      ingredient = myMeal[i];
      measure = myMeal[`strMeasure` + count];
      count += 1;
      ingredients.push(`${measure} ${ingredient}`);
    }
  }
  let recipe = "";
  for (var i = 0; i < ingredients.length; i++) {
    recipe += `<li class="my-3 mx-1 p-1 colorg rounded w-auto">${ingredients[i]}</li>`;
  }
  $("#recipes").html(recipe);



  var tags = meals.meals[0].strTags;
  if (tags !== null) {
    var tagsArr = tags.split(",");
    let tag = "";
    for (var i = 0; i < tagsArr.length; i++) {
      tag += `<li class="my-3 mx-1 p-1 bground rounded w-auto">${tagsArr[i]}</li>`;
    }
    $("#tags").html(tag);
  }
}
//---------------------------------------------------------------------------

async function getIngrediants() {
  let meal = await fetch(
    `https://www.themealdb.com/api/json/v1/1/list.php?i=list`
  );
  let meals = await meal.json();
  $(".contact").addClass("d-none")
  $(".search-section").addClass("d-none");
  $(".main-departments").removeClass("d-none");
  $(".info-ingrediants").siblings().addClass("d-none");
  $(".info-ingrediants").removeClass("d-none");
  var Meal = "";
  var size = 20;
  if (meals.meals.length < 20) { size = meals.meals.length }
  for (let i = 0; i < size; i++) {
    Meal += `
      <div class="col-md-6 col-lg-3 my-3">
              <div class="rounded position-relative overflow-hidden">
                <div class="overflow-hidden cursor" onclick=" mealByIngrediants('${meals.meals[i].strIngredient
      }')">
                  <i class="fa-solid fa-bowl-food fa-3x text-white"></i>
                  <h2 class="text-white">${meals.meals[i].strIngredient}</h2>
                  <p class="text-white overflow-hidden fs-6 mt-1 px-0 fw-lighter">
                   ${meals.meals[i].strDescription
        .split(" ")
        .splice(0, 20)
        .join(" ")}</p>
                </div>
              </div>
              </div>`;
  }
  $(".info-ingrediants").html(Meal);
}
$("#ingredients").click(function () {
  getIngrediants();
});
//--------------------------------------------------------------
async function mealByIngrediants(ingrediant) {
  let meal = await fetch(
    `https://www.themealdb.com/api/json/v1/1/filter.php?i=${ingrediant}`
  );
  let meals = await meal.json();
  $(".search-section").addClass("d-none");
  $(".main-departments").removeClass("d-none");
  $(".ingrediants-details").siblings().addClass("d-none");
  $(".ingrediants-details").removeClass("d-none");
  var Meal = "";
  for (let i = 0; i < meals.meals.length; i++) {
    Meal += `<div class="col-md-6 col-lg-3 my-3">
          <div  class="mealcontainer position-relative cursor" onclick="getData(${meals.meals[i].idMeal})">
              <div class="meal">
                  <img src="${meals.meals[i].strMealThumb}" class="w-100 rounded ">
                  <div class="layout-data d-flex align-items-center text-center">
                      <h2 class="px-2 meal-name fs-3 fw-normal">${meals.meals[i].strMeal}</h2>
          
                  </div>
  
              </div>
          </div>
  
      </div>
       `;
  }
  $(".ingrediants-details").html(Meal);
}
//-------------------------------------------
$("#openlist").click(function () {
  let openMenu = $("#openlist");
  let openOffset = openMenu.offset().left;
  if (openOffset < 20) {
    $(".icons").animate({ left: 230 }, 200);

    $(".main-body").animate({ left: 0 }, 200, function () {
      $("#search").animate(
        { opacity: "1", paddingTop: "25px" },
        { duration: 300, function() { } }
      );
      $("#categories").animate(
        { opacity: "1", paddingTop: "25px" },
        { duration: 500, function() { } }
      );
      $("#area").animate(
        { opacity: "1", paddingTop: "25px" },
        { duration: 700, function() { } }
      );
      $("#ingredients").animate(
        { opacity: "1", paddingTop: "25px" },
        { duration: 900, function() { } }
      );
      $("#contact").animate(
        { opacity: "1", paddingTop: "25px" },
        { duration: 1100, function() { } }
      );
    });
    $("#closelist").addClass("fa-xmark");
  }
  if (openOffset > 249) {
    $("#search").animate(
      { opacity: "0", paddingTop: "100px" },
      { duration: 100, function() { } }
    );
    $("#categories").animate(
      { opacity: "0", paddingTop: "100px" },
      { duration: 100, function() { } }
    );
    $("#area").animate(
      { opacity: "0", paddingTop: "100px" },
      { duration: 100, function() { } }
    );
    $("#ingredients").animate(
      { opacity: "0", paddingTop: "100px" },
      { duration: 100, function() { } }
    );
    $("#contact").animate(
      { opacity: "0", paddingTop: "100px" },
      { duration: 100, function() { } }
    );
    $(".main-body").animate({ left: -250 }, 150);
    $(".icons").animate({ left: 0 }, 200);
    $("#closelist").removeClass("fa-xmark");
  }
});
$("item-list").click(function () {
  $(".main-body").animate({ left: -250 }, 150);
  $(".icons").animate({ left: 0 }, 200);
  $("#closelist").removeClass("fa-xmark");
});
//---------------------------------------------
async function getMainData() {
  let mealf = await fetch(`https://www.themealdb.com/api/json/v1/1/search.php?s=`);
  let meal = await mealf.json();
  let categoriesData = await fetch(
    `https://www.themealdb.com/api/json/v1/1/categories.php`
  );
  let categories = await categoriesData.json();
  displayMeals(meal.meals);
  async function displayMeals(arr) {
    var Meal = "";
    var size = 20;
    if (meal.meals.length < 20) { size = meal.meals.length }
    for (let i = 0; i < arr.length; i++) {
      Meal += `<div class="col-md-6 col-lg-3 my-3">
          <div  class="mealcontainer position-relative cursor" onclick="getData(${meal.meals[i].idMeal})">
              <div class="meal">
                  <img src="${meal.meals[i].strMealThumb}" class="w-100 rounded ">
                  <div class="layout-data d-flex align-items-center text-center">
                      <h2 class="px-2 meal-name fs-3 fw-normal">${meal.meals[i].strMeal}</h2>
          
                  </div>
  
              </div>
          </div>
  
      </div>
       `;
    }
    $(".info-meals").html(Meal);
  }

  async function displayCategories(arr) {
    $(".contact-info").addClass("d-none")
    $(".search-section").addClass("d-none");
    $(".main-departments").removeClass("d-none");
    $(".info-categories ").siblings().addClass("d-none");
    $(".info-categories ").removeClass("d-none");
    var categoryBox = "";
    for (let i = 0; i < arr.length; i++) {
      categoryBox += `<div class="col-md-6 col-lg-3 my-3 x">
          <div class="categorybook cursor position-relative overflow-hidden">
              <div class="categoryD" onclick="getCategory('${categories.categories[i].strCategory}')">
                  <img src="${categories.categories[i].strCategoryThumb}" class="w-100 rounded">
                  <div class="layout-data d-flex flex-column align-items-center text-center justify-content-center">
                      <h2 class="px-2  fs-3 fw-normal two-category">${categories.categories[i].strCategory}</h2>
                      <p class="overflow-hidden fs-6 fw-lighter px-2">${categories.categories[i].strCategoryDescription}</p>
  
          
                  </div>
              </div>
          </div>
  
      </div>`;
    }
    $(".info-categories").html(categoryBox);

  }
  //----------------------------------------------
  $(".info-meals >div").click(function () {
    let index = $(this).index();
    $(".mealhead").html(meal.meals[index].strMeal);
    $(".image-meal").attr("src", `${meal.meals[index].strMealThumb}`);
    $(".instruction-info").html(`${meal.meals[index].strInstructions}`);
    $(".area").html(`${meal.meals[index].strArea}`);
    $(".category").html(`${meal.meals[index].strCategory}`);
    $(".source").attr("href", `${meal.meals[index].strSource}`);
    $(".youtube").attr("href", `${meal.meals[index].strYoutube}`);

    var tags = meal.meals[index].strTags;
    if (tags !== null) {
      var tagsArr = tags.split(",");
      let tag = "";
      for (var i = 0; i < tagsArr.length; i++) {
        tag += `<li class="my-3 mx-1 p-1 bground rounded w-auto">${tagsArr[i]}</li>`;
      }
      $(".tags").html(tag);
    }
    if (index !== null) {
      $(".info-meals ").addClass("d-none");
    }
    $(".meal-details").removeClass("d-none");
  });
  $("#categories").click(function () {
    displayCategories(categories.categories);
  });
}
getMainData();

//-------------------------------------------
$("#search").click(function () {
  $(".search-section").siblings().addClass("d-none");
  $(".search-section").removeClass("d-none");

});

function search() {
  var mealName = $("searchI").value;
  searchI(mealName);
}
$("#searchI").keyup(function (e) {
  searchI(e.target.value);
});
async function searchI(mealName) {
  let meal = await fetch(
    `https://www.themealdb.com/api/json/v1/1/search.php?s=${mealName}`
  );
  let meals = await meal.json();
  var Meal = "";
  for (let i = 0; i < meals.meals.length; i++) {
    Meal += `<div class="col-md-6 col-lg-3 my-3">
          <div  class="mealcontainer position-relative  cursor" onclick="getData(${meals.meals[i].idMeal})">
              <div class="meal">
                  <img src="${meals.meals[i].strMealThumb}" class="w-100 rounded ">
                  <div class="layout-data d-flex align-items-center text-center">
                      <h2 class="px-2 meal-name fs-3 fw-normal">${meals.meals[i].strMeal}</h2>
          
                  </div>
  
              </div>
          </div>
  
      </div>
       `;
  }
  $(".search-Food").html(Meal);
}
$("#searchAlphabet").keyup(function (e) {
  searchFirstMeal(e.target.value);
});

async function searchFirstMeal(mealLetter) {
  let meal = await fetch(
    `https://www.themealdb.com/api/json/v1/1/search.php?f=${mealLetter}`
  );
  let meals = await meal.json();
  var Meal = "";
  for (let i = 0; i < meals.meals.length; i++) {
    Meal += `<div class="col-md-6 col-lg-3 my-3">
          <div  class=" mealcontainer position-relative cursor " onclick="getData(${meals.meals[i].idMeal})">
              <div class="meal">
                  <img src="${meals.meals[i].strMealThumb}" class="w-100 rounded ">
                  <div class="layout-data d-flex align-items-center text-center">
                      <h2 class="px-2 meal-name fs-3 fw-normal">${meals.meals[i].strMeal}</h2>
          
                  </div>
  
              </div>
          </div>
  
      </div>
       `;
  }
  $(".search-Food").html(Meal);
}

$("#contact").click(function () {
  $(".contact-info").removeClass("d-none");
  $(".main-departments").addClass("d-none")
  $(".search-section").addClass("d-none")

})
///----------------------------------
//validation
//-----------------------------
function nameValidation() {
  let regexName = /^[a-zA-Z ]+$/;
  let nameValue = document.getElementById("nameI").value;
  if (regexName.test(nameValue)) {
    $("#nameI").addClass("border-green");
    $("#nameI").removeClass("border-red");
    $(".name-error").addClass("d-none");
    return true;
  }
  if (regexName.test(nameValue) == false) {
    $("#nameI").addClass("border-red");
    $("#nameI").removeClass("border-green");
    $("#nameI").removeClass("right");
    $(".name-error").removeClass("d-none");
    return false;
  }
}
document.getElementById("nameI").addEventListener("input", function () {
  nameValidation();
  ContactValidation();
});

function EmailValidation() {
  let regexEmail = /^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/;
  let emailValue = document.getElementById("email").value;
  if (regexEmail.test(emailValue)) {
    $("#email").addClass("border-green");
    $("#email").removeClass("border-red");
    $(".email-error").addClass("d-none");
    return true;
  }
  if (regexEmail.test(emailValue) == false) {
    $("#email").addClass("border-red");
    $("#email").removeClass("border-green");
    $(".email-error").removeClass("d-none");
    return false;
  }
}
document.getElementById("email").addEventListener("input", function () {
  EmailValidation()
  ContactValidation()
});
function mobileValidation() {
  let regexPhone = /^[\+]?[(]?[0-9]{3}[)]?[-\s\.]?[0-9]{3}[-\s\.]?[0-9]{4,6}$/;
  let phoneValue = document.getElementById("mobile").value;
  if (regexPhone.test(phoneValue)) {
    $("#mobile").addClass("border-green");
    $("#mobile").removeClass("border-red");
    $(".mobile-error").addClass("d-none");
    return true;
  }
  if (regexPhone.test(phoneValue) == false) {
    $("#mobile").addClass("border-red");
    $("#mobile").removeClass("border-green");
    $(".mobile-error").removeClass("d-none");
    return false;
  }
}
document.getElementById("mobile").addEventListener("input", function () {
  mobileValidation()
  ContactValidation()
});

function ageValidation() {
  let regexAge = /^[0-9]{0,2}$/;
  let ageValue = document.getElementById("age").value;
  if ((regexAge.test(ageValue) && ageValue !== 0) || ageValue == 100) {
    $("#age").addClass("border-green");
    $("#age").removeClass("border-red");
    $(".age-error").addClass("d-none");
    return true;
  }
  if (regexAge.test(ageValue) == false || ageValue !== 100 || ageValue == 0) {
    $("#age").addClass("border-red");
    $("#age").removeClass("border-green");
    $(".age-error").removeClass("d-none");
    return false;
  }
}
document.getElementById("age").addEventListener("input", function () {
  ageValidation();
  ContactValidation();
});

function PasswordValidation() {
  let regexPassword = /^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d@$!%*#?&]{8,}$/;

  let passwordValue = document.getElementById("password").value;
  if (regexPassword.test(passwordValue)) {
    $("#password").addClass("border-green");
    $("#password").removeClass("border-red");
    $(".password-error").addClass("d-none");
    return true;
  }
  if (regexPassword.test(passwordValue) == false) {
    $("#password").addClass("border-red");
    $("#password").removeClass("border-green");
    $(".password-error").removeClass("d-none");
    return false;
  }
}
document.getElementById("password").addEventListener("input", function () {
  PasswordValidation();
  repasswordvalid();
  ContactValidation();
});
function repasswordvalid() {
  let passValue = document.getElementById("password").value;
  let repassValue = document.getElementById("repasswordCheck").value;
  if (passValue == repassValue) {
    $("#repasswordCheck").addClass("border-green");
    $("#repasswordCheck").removeClass("border-red");
    $(".repasswordCheckerror").addClass("d-none");
    return true;
  }
  if (passValue !== repassValue) {
    $("#repasswordCheck").addClass("border-red");
    $("repasswordCheck").removeClass("border-green");
    $(".repasswordCheckerror").removeClass("d-none");
    return false;
  }
}
document.getElementById("repasswordCheck").addEventListener("input", function () {
  repasswordvalid();
  ContactValidation();
});


function ContactValidation() {
  if (nameValidation() == true && EmailValidation() == true && mobileValidation() == true && ageValidation() == true && PasswordValidation() == true && repasswordvalid() == true
  ) {
    document.getElementById("submit").removeAttribute("disabled");
  } else {
    document.getElementById("submit").setAttribute("disabled", "true");
  }
}


