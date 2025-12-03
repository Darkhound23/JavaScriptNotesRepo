//Date and time in js 
// date() is a constructor function , built in function
// use to create date obj 
//storing data month ,year ,days ,time ,sec ,mins ,hrs ,milli-sec 
//it cretes data obj with curr date and time 
//it returns a string representing the current time.

// new Date()  
//curr daten and time 

// new Date(date string)
// new Date(year)
// new Date(year,month)
// new Date(year,month,day)
// new Date(year,month,day,hrs)
// new Date(year,month,day,hrs,mins)
// new Date(year,month,day,hrs,mins,sec)
// new Date(year,month,day,hrs,mins,sec,ms)
// new Date(milliseconds)

//curr data and time :

// const currDate =new Date();
// console.log(currDate);
//9 ways to create date object:

// const dataString = "2020-02-20T10:20:30z";
// const dateFromString = new Date(dataString);
// console.log(dateFromString);

// const dateOne =new Date(2025);
// console.log(dateOne);

// const dateTwo =new Date(2025,0);
// console.log(dateTwo);

// const dateThree =new Date(2025,0,25);
// console.log(dateThree);

// const dateFour =new Date(2025,0,25,10);
// console.log(dateFour);

// const dateFive =new Date(2025,0,25,10,30);
// console.log(dateFive);

// const dateSix =new Date(2025,0,25,10,30,45);
// console.log(dateSix);

// const dateSeven =new Date(2025,0,25,10,30,45,500);
// console.log(dateSeven);

// const dateEight =new Date(1672531199000);
// console.log(dateEight);

// //count months 0 - 11

// const dateNine =new Date("2025-12-01");
// const dateTen =new Date(2025,12,1);
// const dateEleven =new Date("January 5,2026");
// console.log(dateNine);
// console.log(dateTen);   
// console.log(dateEleven);

// //get method 
// const dateA= new Date();
// const year =dateA.getFullYear();
// console.log(year);
// const month =dateA.getMonth();
// console.log(month);
// const date =dateA.getDate();
// console.log(date);
// const day =dateA.getDay();
// console.log(day);
// const hrs =dateA.getHours();
// console.log(hrs);
// const mins =dateA.getMinutes();
// console.log(mins);
// const sec =dateA.getSeconds();
// console.log(sec);       
// const ms =dateA.getMilliseconds();
// console.log(ms);
// const time =dateA.getTime();
// console.log(time);

// // set method
// const dateB =new Date();

// dateB.setFullYear(2024);
// console.log(dateB);

// dateB.setMonth(11);
// console.log(dateB);

// dateB.setDate(25);
// console.log(dateB);  

// dateB.setHours(10);
// console.log(dateB);

// dateB.setMinutes(30);
// console.log(dateB);

// dateB.setSeconds(45);
// console.log(dateB);

// dateB.setMilliseconds(500);
// console.log(dateB);

// dateB.setTime(1672531199000);
// console.log(dateB);

// //Formate data --human readable 
// //few usefull method of the data 

// const currDateOne =new Date();

// const localString = dateA.toLocaleString();
// console.log(localString);

// const localdateString = dateA.toLocaleDateString();
// console.log(localdateString);

// const localtimeString = dateA.toLocaleTimeString();
// console.log(localtimeString);

// //parse
// const dateString = "2025-12-25";

// const DateB = Date.parse(dateString);
// console.log(DateB);

// const newDateB = new Date(DateB);
// console.log(newDateB);

// // let var for dates

// let newDate =new Date();
// //timestamp
// console.log(Date.now());
// console.log(newDate.getTime());

// //interview question
//Q1  Write a function to add a specified number of days to a given date.

const addDaysToDate = (date, extraDays) => {
    console.log(date);
    console.log(extraDays);

    console.log(date.setDate(date.getDate() + extraDays));
    
    // console.log(new Date(1709769600000));
    // let updayedDate = date.setDate(date.getDate() + extraDays);
    // return new Date(updayedDate);
    
    return date;
};
console.log(addDaysToDate(new Date("2024-06-15"), 5));


// //Example 
const addDaysToDateTwo = (date, extraDays) => {
    
    console.log("Original date:", date);
    console.log("Extra days to add:", extraDays);

    let updatedDate = new Date(date);
    updatedDate.setDate(updatedDate.getDate() + extraDays);
    
    console.log("Updated date:", updatedDate);
    return updatedDate;
};
console.log(addDaysToDateTwo(new Date("2024-06-15"), 5));

//Q2 Write a function to calculate the difference in days between two given dates.
const dateDiffInDays = (d1 , d2) =>{
    let oneDay =24 * 60 * 60 * 1000;
    let diff =Math.abs(d1 -d2);
    return Math.round(diff/oneDay);
};
const date1 =new Date("2024-06-01");
const date2 =new Date("2024-06-15");
console.log(dateDiffInDays(date1, date2));

