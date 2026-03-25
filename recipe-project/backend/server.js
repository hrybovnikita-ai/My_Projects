const console = require("node:console");
const { title } = require("node:process");

let recipes = [
    {
        id: 1, 
        title: "Pasta Karbonar", 
        ingredients: "Onions, becon, eggs, chees", 
        image: "https://image.unsplash.com/photo-16128747422337-6526221588e3?w=500"
    },
    {
        id: 2, 
        title: "Greece Salad", 
        ingredients: "Tomato quicumber, feta, tomato",
        image: "https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?w=500"
    }
]; 

app.get("/recipes", (req, res) => {
    res.json(recipes); 
}); 


app.post('/recipes', (req, res) => {
    const  newRecipe = { id: Date.now(), ...req.body }; 
    recipes.push(newRecipe); 
    res.json({ message: "Recept add!", recipe: newRecipe });
});