const str1 ="40";
const str2 ="40.2";

const resultOne= parseInt(str1);
const resulttwo= parseInt(str2);  // ignores the decimal part
const resultthree = parseFloat(str2);

console.log("parseInt of str1:",resultOne);
console.log("parseFloat of str2:",resulttwo);
console.log("Number of str2:",resultthree);

console.log(parseInt("123"));
console.log(parseFloat("123.456"));

console.log(parseInt("56abc"));
console.log(parseFloat("78.9xyz"));

console.log(parseInt("123",10));
console.log(parseInt("111101",2)); // binary to decimal
console.log(parseInt("7B",16)); // hexadecimal to decimal
console.log(parseInt("   1111 ")); // leading whitespace
console.log(parseFloat("   45.67 ")); // leading whitespace

console.log(parseInt("Inalid"));


console.log(isNaN("vinod"));
console.log(isNaN(parseInt("xyz"))); 
console.log(isNaN(parseInt("@#$")));