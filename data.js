// מחלקות: Settings, User, Recipe
class Settings {
    constructor(theme = "light", waitTime = 1000) {
        this.theme = theme;
        this.waitTime = waitTime;
    }
}

class User {
    constructor(username, password, settings = new Settings()) {
        this.username = username;
        this.password = password;
        this.settings = settings;
    }
}

class Recipe {
    constructor(title, ingredients = [], steps = []) {
        this.title = title;
        this.ingredients = ingredients;
        this.steps = steps;
    }
}

// נתוני התחלה
if(!localStorage.getItem("users")) {
    const defaultUsers = [
        new User("admin","1234"),
        new User("user1","1111")
    ];
    localStorage.setItem("users", JSON.stringify(defaultUsers));
}

if(!localStorage.getItem("recipes")) {
    const defaultRecipes = [
        new Recipe("Chocolate Cake", ["2 cups flour", "1 cup sugar"], ["Mix ingredients", "Bake 30 min"]),
        new Recipe("Cinnamon Roll", ["1 cup flour", "2 tbsp cinnamon"], ["Mix dough", "Roll and bake"])
    ];
    localStorage.setItem("recipes", JSON.stringify(defaultRecipes));
}