const { LocalStorage } = require("node-localstorage");
const localStorage = new LocalStorage('./scratch');

localStorage.setItem("PanchalDhruv","DhruvPanchal");
console.log("Name stored in localStorage is: ");

const courseName= localStorage.getItem("PanchalDhruv");
console.log("Retrieved name from localStorage is:",courseName);

localStorage.removeItem("PanchalDhruv");
console.log("Name removed");

const userData ={
    name:"Dhruv",
    age:23,
    city:"Mumbai"
};
//convert   obj into String 

const userDataString = JSON.stringify(userData);

localStorage.setItem("userData",userDataString);
console.log("userData String:",userDataString);

const retrivedUserDataString = localStorage.getItem("userData");
const retrivedUserData =JSON.parse(retrivedUserDataString);
console.log("retrived user data obj:",retrivedUserData);

//npm install node-localstorage
