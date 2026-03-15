// ------ ניהול כניסה ------
function login(){
    const username = document.getElementById("username").value;
    const password = document.getElementById("password").value;
    const users = JSON.parse(localStorage.getItem("users")) || [];
    const user = users.find(u => u.username===username && u.password===password);
    if(user){
        localStorage.setItem("currentUser", username);
        window.location.href = "recipes.html";
    } else {
        alert("Username or password incorrect");
    }
}

// ------ Dark Mode לפי הגדרות ------
function applyTheme(){
    const users = JSON.parse(localStorage.getItem("users")) || [];
    const currentUser = localStorage.getItem("currentUser");
    if (!currentUser) return;
    
    const user = users.find(u => u.username===currentUser);
    if(user && user.settings.theme==="dark") {
        document.body.classList.add("dark");
    } else {
        document.body.classList.remove("dark");
    }
}

// ------ רשימת מתכונים ------
function renderRecipes(){
    const recipesList = document.getElementById("recipesList");
    if(!recipesList) return;
    recipesList.innerHTML="";
    const recipes = JSON.parse(localStorage.getItem("recipes")) || [];
    recipes.forEach((r,i)=>{
        const div = document.createElement("div");
        div.classList.add("row");
        div.innerText = r.title;
        div.onclick = ()=>{ openRecipe(i) };
        recipesList.appendChild(div);
    });
}

// ------ חיפוש מתכון ------
function searchRecipe(){
    const search = document.getElementById("searchInput").value.toLowerCase();
    const recipesList = document.getElementById("recipesList");
    if(!recipesList) return;
    recipesList.innerHTML="";
    
    const recipes = JSON.parse(localStorage.getItem("recipes")) || [];
    recipes.forEach((r, i) => {
        if(r.title.toLowerCase().includes(search)) {
            const div = document.createElement("div");
            div.classList.add("row");
            div.innerText = r.title;
            div.onclick = ()=>{ openRecipe(i) }; // שומר על האינדקס המקורי
            recipesList.appendChild(div);
        }
    });
}

// ------ פתיחת מתכון ------
function openRecipe(index){
    localStorage.setItem("currentRecipe", index);
    window.location.href = "recipe.html";
}

// ------ הצגת מתכון + הקראה קולית ------
let speech = null;
let readingIndex = 0;
let isReading = false;
let timeoutId = null;

function loadRecipe(){
    applyTheme();
    const recipes = JSON.parse(localStorage.getItem("recipes")) || [];
    const index = localStorage.getItem("currentRecipe");
    
    if (index === null || !recipes[index]) {
        const titleEl = document.getElementById("recipeTitle");
        if(titleEl) titleEl.innerText = "Recipe not defined";
        return;
    }

    const recipe = recipes[index];
    document.getElementById("recipeTitle").innerText = recipe.title;
    document.getElementById("ingredients").innerHTML = recipe.ingredients.join("<br>");
    document.getElementById("steps").innerHTML = recipe.steps.join("<br>");
    
    readingIndex = 0; // איפוס הקראה במעבר למתכון
}

function startReading() {
    if (isReading) return; // מניעת הפעלה כפולה
    const recipes = JSON.parse(localStorage.getItem("recipes")) || [];
    const index = localStorage.getItem("currentRecipe");
    if (index === null || !recipes[index]) return;
    
    const recipe = recipes[index];
    const users = JSON.parse(localStorage.getItem("users")) || [];
    const user = users.find(u => u.username === localStorage.getItem("currentUser"));
    const delay = user ? user.settings.waitTime : 1000;

    isReading = true;
    readNextStep(recipe.steps, delay);
}

function readNextStep(steps, delay) {
    if (readingIndex >= steps.length || !isReading) {
        isReading = false;
        return; 
    }

    speech = new SpeechSynthesisUtterance(steps[readingIndex]);
    
    speech.onend = () => {
        readingIndex++;
        if (isReading) {
            timeoutId = setTimeout(() => {
                readNextStep(steps, delay);
            }, delay);
        }
    };
    
    window.speechSynthesis.speak(speech);
}

function stopReading() {
    isReading = false;
    window.speechSynthesis.cancel();
    clearTimeout(timeoutId); 
}

function continueReading() {
    if (!isReading) {
        startReading();
    }
}

// ------ הגדרות משתמש ------
function loadSettings(){
    applyTheme();
    const users = JSON.parse(localStorage.getItem("users")) || [];
    const user = users.find(u => u.username===localStorage.getItem("currentUser"));
    if(user) {
        const themeInput = document.getElementById("themeInput");
        const delayInput = document.getElementById("delayInput");
        if(themeInput) themeInput.value = user.settings.theme;
        if(delayInput) delayInput.value = user.settings.waitTime;
    }
}

function saveSettings(){
    const users = JSON.parse(localStorage.getItem("users")) || [];
    const userIndex = users.findIndex(u => u.username===localStorage.getItem("currentUser"));
    
    if(userIndex !== -1) {
        users[userIndex].settings.theme = document.getElementById("themeInput").value;
        users[userIndex].settings.waitTime = parseInt(document.getElementById("delayInput").value);
        localStorage.setItem("users", JSON.stringify(users));
        applyTheme();
        alert("Settings saved!");
    }
}