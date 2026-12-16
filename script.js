const API_KEY = 'ded7bbedd88a4be6b31d943077c0faac';
fetch(`https://api.spoonacular.com/recipes/random?number=10&apiKey=${API_KEY}`)
.then((data)=>{
    return data.json()
}).then((data)=>{
    console.log(data)
}).catch((error)=>{
    console.log(error)
})
