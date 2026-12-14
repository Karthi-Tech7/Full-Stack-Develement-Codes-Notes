// let v1 = document.getElementById("js");
// console.log(v1);
// let vid = document.getElementById("js").id;
// console.log(vid);
// let text=document.getElementById("js").innerText;
// console.log(text);

// var c1=document.getElementsByClassName("level");
// console.log(c1);

// var c2=document.getElementsByTagName("h3");
// console.log(c2);

// let q1 = document.querySelector("p");
// console.log(q1);

// console.log(document.querySelector("#js"));

// console.log(document.querySelector(".lorem"));

// var q3 = document.querySelectorAll("p");
// console.log(q3);

// var q4=document.querySelector("p.lorem");
// console.log(q4);


// document.querySelector("h1").innerHTML="Hello Welcome";

// var h1 = document.querySelector("h1")
// console.log(h1);
// var h2=h1.title;
// console.log(h2);
// h1.title="new text";

// var a1 = h1.getAttribute("tittle");
// console.log(a1);

// h1.setAttribute("title","latest");
// var a2=h1.hasAttribute("id");
// console.log(a2);

// h1.style.color="pink";
// h1.style.fontStyle="italic";

// var h3 = document.querySelector("h3");
// h3.classList.add("color","font");
// console.log(h3);
// h3.classList.remove("font");
// console.log(h3);

// function CT(){
//     document.getElementById("js").innerHTML="Hello world";
// }
// function DD(){
//     document.getElementById("demo").innerHTML=Date();
// }

// function changeText(params) {
//     document.getElementById("js").innerHTML="hello world";
// }

// function displayDate(params) {
//     document.getElementById("show").innerHTML=Date();
// }

// function changeColor(params) {
//     document.getElementById("color").style.backgroundColor="pink";
// }

// function charCount(params) {
//     var c = document.getElementById("char").value
//     var c1 = c.length;
//     document.getElementById("count").innerHTML="character Count:"+c1;
// }

// function mouseOver(params) {
//     document.getElementById("js").style.color="red";
// }

// function mouseOut(params) {
//     document.getElementById("js").style.color="yellow";
// }

// document.getElementById("click").addEventListener('click',function (params) {
//     alert("click ok");
// })

// let input=document.getElementById("name");
// let value1=document.getElementById("dis");
// input.addEventListener("input",function (params) {
//     value1.innerText=input.value;
// })

// let text = document.getElementById("text");
// text.addEventListener("change",function (params) {
//     text.value=text.value.toUpperCase();
// })


// let our = document.getElementById("js");
// our.addEventListener("mouseover",function (params) {
//     our.style.fontStyle="italic";
// })

// let over = document.getElementById("js");
// over.addEventListener("mouseout",function (params) {
//     over.style.fontStyle="normal";
// })


// document.getElementById("click").addEventListener("click",function (s) {
//     s.stopPropagation();
//     console.log("button clicked");
// })
// document.getElementById("container").addEventListener("click",function (params) {
//     console.log("conatiner clicked");
// })


// var c = document.getElementById("container");
// console.log(c);

// var ce = document.createElement("p");
// console.log(ce);

// ce.id="myid";
// ce.innerText="this create add with js ";
// console.log(ce);

// c.appendChild(ce);
// c.removeChild(ce);

// var a=document.getElementById("container");
// console.log(a);

// var all = a.children;
// console.log(all);

// let fec = a.firstElementChild;
// console.log(fec);
// console.log(a.lastElementChild);

//access parent
// var pa=document.getElementById("para")
// console.log(pa.parentElement);

// var next=pa.nextElementSibling;
// console.log(next);

// var pre=pa.previousElementSibling;
// console.log(pre);

// pa.style.color="voilet";


// var fc = a.firstChild;
// console.log(fc);

// var fe=a.firstElementChild;
// console.log(fe);

//BOM
//window
// console.log(window);//gobale level

// //window method
// window.alert("hello world");

//confirm()
// console.log(window.confirm("ok with this t&c"));

// //prompt
// console.log(window.prompt("why enter this page"));


// //settimeout()
// window.setTimeout(()=>{
//     console.log("print after 7 sec");
    
// },7000)

// //setintervial()
// window.setInterval(()=>{
//     console.log("count 2 sec once");
    
// },2000)

//windows properties
//document
// window.document.getElementById("js").innerHTML="hello world";

// //location
// function goto(params) {
//     console.log(window.location.href);
    
// }

//naviagtor
// console.log(window.navigator.userAgent);


//iframe
function iframeFun(params) {
    console.log(window.frames);
    console.log(window.frames.length);

    var va1 = window.frames[0];

    var va2 = window.frames["iframetwo"];

    let value =va1.document.getElementById("one").innerText;
    console.log(value);
    
    va2.document.getElementById("two").innerText="The i frame second value changed";
}
