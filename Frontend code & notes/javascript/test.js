//test js
//1.
let a =10;
let b =5;
console.log(a+b);
//2.
let x=7;
x *=2;
console.log(x);
//3.
var num = 3;
if(num %2==0)
{
    console.log("even");
}
else{
    console.log("odd");
}
//4.
let a1 = 5;
let b1 = "5";
console.log(a1==b1);//true
console.log(a1===b1);//false
//5.
var age = 20;
console.log(age>=18 ? "Adult":"Minor");
//6.
let n =110;
console.log(n>=1 && n<=100);//false
//7.
let x1=10;
x1 -=3;
x1 +=2;
console.log(x1);//9
//8.
var rem = 17%4;
if(rem==0){
    console.log("divi by 4 remender is 0");
}else{
    console.log("not divi by 4 remainder is:"+rem);
}
//9.
let isLoggedIn = false;
console.log(!isLoggedIn);//true
//10.
var gnum = 34;
console.log( gnum > 20 ? "greater number":"lesser number");
//11.
if(13>=18){
    console.log("eligible to vote");
}
else{
    console.log("not eligible to vote");
}
//12.
var check=-7;
if(check>0){
    console.log("positive");
}else if(check<0){
    console.log("neagtive");
}
else{
    console.log("Zero");
}
//13.
let score = 75;

if (score > 90) {
  console.log("Grade A");
} else if (score > 75) {
  console.log("Grade B");
} else {
  console.log("Grade C");//grade C
}
//14.
switch (7) {
    case 1:
        console.log("monday");
        break;
    case 2:
        console.log("tuesday");
        break;
    case 3:
        console.log("wednesday");
        break;
    case 4:
        console.log("thursday");
        break;
    case 5:
        console.log("friday");
        break;
    case 6:
        console.log("saturday");
        break;
    case 7:
        console.log("sunday");
        break;
    default:
        console.log("inaild value try again");
        break;
}
//15.
let marks = 45;
if (marks >= 50) {
  console.log("Pass");//pass
} else {
  console.log("Fail");
}
//16.loop 1 to 10
var num = [];
for (let index = 1; index <=10; index++){
    num  +=index;   
}
console.log(num);
//17.
var i=1;
var count =0;
while (i<=10 && count<3) {
    
    if(i%2==0){
        console.log(i);
        count++;
    }
    i++;
}
// 18.
let x3 = 1;

do {
  console.log("Hello");
  x3++;
} while (x3 <= 3);
//19.
if(9%3==0 && 9%5==0)
{
    console.log("value 15 is divisible by both 3 and 5");
}
else{
    console.log("the value pass one condition another condition is failed");    
}
//20.
let status = "offline";

if (status === "online") {
  console.log("User is online");
} else {
  console.log("User is offline");//false
}
// 21.
let sentence = "Learning JavaScript is fun";

console.log(sentence.includes("JavaScript")); // true
console.log(sentence.includes("Python"));     
//22.
var name1 ="javascript";
var name2 ="JAVASCRIPT"
console.log(name1.toUpperCase());
console.log(name2.toLowerCase());
//23.
var sub="substring";
console.log(sub.slice(3,9));
//24.
let str24 = "I like Java";
console.log(str24.replace("Java", "JavaScript"));

//25.
let str25 = "HTML CSS JS";
console.log(str25.split(" "));

//26.
let str26 = "   Hello World   ";
console.log(str26.trim());

//27.
console.log(Math.round(4.6)); // 5

//28.
console.log(Math.random());

//29.
console.log(Math.max(10, 25, 5, 40)); // 40
console.log(Math.min(10, 25, 5, 40)); // 5

//30.
console.log(Math.abs(-15)); // 15

//31.
console.log(Math.sqrt(25)); // 5

//32.
function greet(name = "Guest") {
  console.log("Hello " + name);
}
greet();

//33.
function sumAll(...nums) {
  let total = 0;
  for (let n of nums) {
    total += n;
  }
  return total;
}
console.log(sumAll(1, 2, 3, 4)); // 10

//34.
const square = (n) => n * n;
console.log(square(5)); // 25

//35.
(function () {
  console.log("Self-invoking function called");
})();

//36.
function reverseString(str) {
  return str.split("").reverse().join("");
}
console.log(reverseString("hello")); // "olleh"

//37.
function isPalindrome(str) {
  let reversed = str.split("").reverse().join("");
  return str === reversed;
}
console.log(isPalindrome("madam")); // true

//38.
function checkEvenOdd(num) {
  return num % 2 === 0 ? "Even" : "Odd";
}
console.log(checkEvenOdd(7)); // "Odd"

//39.
document.getElementById("demo").innerText = "New Text";

//40.
document.getElementById("myDiv").style.backgroundColor = "yellow";

//41.
let newEl = document.createElement("p");
newEl.innerText = "New paragraph";
document.body.appendChild(newEl);

//42.
let inputVal = document.getElementById("myInput").value;
console.log(inputVal);

//43.
document.getElementById("myDiv").classList.add("active");

//44.
document.getElementById("myDiv").classList.remove("active");

//45.
document.getElementById("myBtn").addEventListener("click", function () {
  console.log("Button clicked");
});

//46.
document.getElementById("myBtn").addEventListener("mouseover", function () {
  console.log("Mouse over button");
});

//47.
document.getElementById("myInput").addEventListener("input", function (e) {
  console.log(e.target.value);
});

//48.
let paragraphs = document.querySelectorAll("p");
paragraphs.forEach((p) => {
  p.style.color = "blue";
});

//49.
let parentEl = document.getElementById("child").parentElement;
console.log(parentEl);

//50.
let childrenEl = document.getElementById("parent").children;
console.log(childrenEl);

//51.
let hasAttr = document.getElementById("myInput").hasAttribute("placeholder");
console.log(hasAttr);

//52.
document.getElementById("demo").style.fontSize = "24px";

//53.
let li = document.createElement("li");
li.innerText = "New Item";
document.getElementById("myList").appendChild(li);

//54.
document.getElementById("myInput").placeholder = "Enter your name";

//55.
let divCount = document.querySelectorAll("div").length;
console.log(divCount);

//56.
let nums56 = [10, 20, 30, 40, 50];
console.log(nums56[2]); // 30

//57.
let fruits57 = ["Apple", "Banana", "Mango", "Orange"];
console.log(fruits57[0]);
console.log(fruits57[fruits57.length - 1]);

//58.
let arr58 = [1, 2, 3];
arr58.push(4);
console.log(arr58);

//59.
let arr59 = [2, 3, 4];
arr59.unshift(1);
console.log(arr59);

//60.
let arr60 = [10, 20, 30];
let removedLast = arr60.pop();
console.log(removedLast);

//61.
let arr61 = [10, 20, 30];
arr61.shift();
console.log(arr61);

//62.
let arr62 = [1, 2, 3, 4, 5];
console.log(arr62.length);

//63.
let arr63 = [10, 20, 30, 40, 50];
console.log(arr63.slice(0, 3));

//64.
let arr64 = [1, 2, 3, 4, 5, 6];
arr64.splice(2, 2);
console.log(arr64); // [1, 2, 5, 6]

//65.
let arr65 = [1, [2, [3]]];
console.log(arr65.flat(1)); // [1, 2, [3]]

//66.
let arr66 = [5, 10, 15];
console.log(arr66.toString()); // "5,10,15"

//67.
console.log([1, 2].concat([3, 4]));

//68.
console.log([...[1, 2], ...[3, 4]]);

//69.
console.log("apple,banana,grape".split(","));

//70.
console.log(["a", "b", "c"].join("-")); // "a-b-c"

//71.
let arr71 = [1, 2, 3, 4];
console.log(arr71.map((n) => n * 2));

//72.
let arr72 = [1, 2, 3, 4, 5, 6];
console.log(arr72.filter((n) => n % 2 === 0));

//73.
let arr73 = [4, 9, 15, 22];
console.log(arr73.find((n) => n > 10)); // 15

//74.
let arr74 = [10, 30, 55, 70];
console.log(arr74.findIndex((n) => n > 50)); // 2

//75.
let arr75 = [3, -1, 5, 8];
console.log(arr75.some((n) => n < 0)); // true

//76.
let arr76 = [6, 10, 12];
console.log(arr76.every((n) => n > 5)); // true

//77.
let arr77 = ["apple", "banana", "cherry"];
console.log(arr77.includes("apple")); // true

//78.
let arr78 = ["apple", "banana", "cherry"];
console.log(arr78.indexOf("banana")); // 1

//79.
let arr79 = [5, 2, 5, 8, 5, 1];
console.log(arr79.lastIndexOf(5)); // 4

//80.
let arr80 = [10, 5, 40, 25];
console.log(arr80.sort((a, b) => b - a)); // [40, 25, 10, 5]

//81.
let arr81 = [1, 2, 3, 4];
console.log(arr81.reverse()); // [4, 3, 2, 1]

//82.
let arr82 = [10, 20, 30, 40];
console.log(arr82.slice(1, 3)); // [20, 30]

//83.
let arr83 = [1, 2, 4, 5];
arr83.splice(2, 0, 3);
console.log(arr83); // [1, 2, 3, 4, 5]

//84.
let arr84 = [1, 2, 3, 4, 5];
console.log(arr84.filter((n) => n % 2 !== 0).map((n) => n * n)); // [1, 9, 25]

//85.
let arr85 = ["A", "B", "C"];
arr85.forEach((item) => console.log(item));

//86.
const student = {
  name: "Alice",
  age: 20,
  course: "Mathematics"
};
console.log(student.name, student.course);

//87.
const fruits87 = ["Apple", "Banana", "Cherry"];
for (let fruit of fruits87) {
  console.log(fruit);
}

//88.
const users = [
  { name: "John", age: 25 },
  { name: "Jane", age: 28 }
];
users.forEach((u) => {
  console.log(`${u.name} is ${u.age} years old.`);
});

//89.
const car = {
  brand: "Toyota",
  model: "Camry"
};
car.year = 2020;
console.log(car);

//90.
const colors90 = ["Red", "Green"];
colors90.push("Blue");
console.log(colors90);

//91.
const person = {
  name: "Alice",
  age: 30,
  country: "India"
};
const { name, country } = person;
console.log(name, country);

//92.
const colors92 = ["Red", "Green", "Blue"];
const [firstColor, , thirdColor] = colors92;
console.log(firstColor, thirdColor);

//93.
const user93 = {
  id: 101,
  profile: {
    name: "Bob",
    email: "bob@example.com"
  }
};
const { profile: { name: userName, email } } = user93;
console.log(userName, email);

//94.
function printUser({ name, age }) {
  console.log(name, age);
}
const user94 = { name: "Sara", age: 22 };
printUser(user94);

//95.
const product = {
  name: "Laptop"
};
const { name: productName, price = 1000 } = product;
console.log(productName, price);

//96.
function add(a, b) {
  return a + b;
}
console.log(add(5, 3));

//97.
function sayHello() {
  setTimeout(() => {
    console.log("Hello");
  }, 2000);
}
sayHello();

//98.
async function waitOneSecond() {
  await new Promise((resolve) => setTimeout(resolve, 1000));
  return "Done";
}
waitOneSecond().then((res) => console.log(res));

//99.
// Output:
// Synchronous
// End
// Asynchronous

//100.
async function getUser() {
  return { name: "Alice", age: 25 };
}
async function showUser() {
  let data = await getUser();
  console.log(data);
}
showUser();

//101.
const p101 = new Promise((resolve) => {
  resolve("Success");
});
p101.then((msg) => console.log(msg));

//102.
const p102 = new Promise((resolve) => {
  setTimeout(() => {
    resolve("Done");
  }, 2000);
});
p102.then((msg) => console.log(msg));

//103.
const p103 = new Promise((resolve, reject) => {
  reject("Failed");
});
p103.catch((err) => console.log(err));

//104.
function loadData() {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve("Loaded");
    }, 1000);
  });
}
async function runLoad() {
  let result = await loadData();
  console.log(result);
}
runLoad();

//105.
const p1 = Promise.resolve("A");
const p2 = Promise.resolve("B");
Promise.all([p1, p2]).then((results) => console.log(results)); // ["A", "B"]


