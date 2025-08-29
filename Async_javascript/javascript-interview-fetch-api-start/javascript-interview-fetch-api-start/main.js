// Write an example of fetching data using fetch API.
fetch('https://api.github.com/users').then((res)=>res.json()).then((data)=>console.log("success",data)).catch((err)=>console.log(err));