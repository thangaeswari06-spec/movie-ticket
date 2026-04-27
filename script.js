function togglesidebar(){
    document.getElementById("sideMenu").classList.toggle("active");
}
function toggleMenu(){
let m=document.getElementById("sideMenu");
m.style.left=m.style.left==="0px"?"-250px":"0px";
}

// SEARCH
document.addEventListener("input",e=>{
if(e.target.id==="searchBox"){
let val=e.target.value.toLowerCase();
document.querySelectorAll(".movie-card").forEach(m=>{
m.style.display=m.dataset.name.toLowerCase().includes(val)?"block":"none";
});
}
});

// GO SHOW
function goShow(name,price,poster){
localStorage.setItem("movie",name);
localStorage.setItem("price",price);
localStorage.setItem("poster",poster);
location="show.html";
}

// SHOW PAGE
if(document.getElementById("screen1")){
let movie=localStorage.getItem("movie");

movieName.innerText=movie;
poster.src="assets/"+localStorage.getItem("poster");

let data={
"Spider-Man":{s1:["10 AM","1 PM"],s2:["11 AM","3 PM"]},
"Leo":{s1:["9 AM","1 PM"],s2:["11 AM","3 PM"]},
"Youth":{s1:["10 AM","2 PM"],s2:["12 PM","4 PM"]},
"Kadaisi Vivasayi":{s1:["9:30 AM","1 PM"],s2:["11 AM","2 PM"]}
};

data[movie].s1.forEach(t=>{
let b=document.createElement("button");
b.innerText=t;
b.onclick=()=>{
localStorage.setItem("screen","Screen 1");
localStorage.setItem("time",t);
location="booking.html";
};
screen1.appendChild(b);
});

data[movie].s2.forEach(t=>{
let b=document.createElement("button");
b.innerText=t;
b.onclick=()=>{
localStorage.setItem("screen","Screen 2");
localStorage.setItem("time",t);
location="booking.html";
};
screen2.appendChild(b);
});
}

// BOOKING
if(document.getElementById("seats")){
let price=+localStorage.getItem("price");

movieName.innerText=localStorage.getItem("movie");
poster.src="assets/"+localStorage.getItem("poster");
info.innerText=localStorage.getItem("screen")+" | "+localStorage.getItem("time");

let selected=[];

for(let i=1;i<=40;i++){
let s=document.createElement("div");
s.className="seat";
s.innerText=i;

s.onclick=()=>{
s.classList.toggle("selected");
selected=[...document.querySelectorAll(".selected")].map(x=>x.innerText);
count.innerText=selected.length;
total.innerText=selected.length*price;
};

seats.appendChild(s);
}

window.goPayment=()=>{
if(selected.length==0)return alert("Select seats");

localStorage.setItem("data",JSON.stringify({
movie:movieName.innerText,
poster:localStorage.getItem("poster"),
screen:localStorage.getItem("screen"),
time:localStorage.getItem("time"),
price,
seats:selected
}));

location="payment.html";
};
}

// PAYMENT
if(document.getElementById("summary")){
let d=JSON.parse(localStorage.getItem("data"));
summary.innerText=`${d.movie} | ${d.screen} | ${d.time}`;
}

function pay(){
let card=document.getElementById("card").value;
if(card.length!=16)return alert("Enter valid 16 digit card");

let d=JSON.parse(localStorage.getItem("data"));
let subtotal=d.price*d.seats.length;
let tax=Math.round(subtotal*0.1);
let total=subtotal+tax;

localStorage.setItem("final",JSON.stringify({...d,subtotal,tax,total}));
location="success.html";
}

// SUCCESS
if(document.getElementById("bill")){
let d=JSON.parse(localStorage.getItem("final"));

poster.src="assets/"+d.poster;
movie.innerText=d.movie;
details.innerText=d.screen+" | "+d.time;
seatinfo.innerText="Seats: "+d.seats.join(",");

bill.innerText=`Rate: ₹${d.price}
Subtotal: ₹${d.subtotal}
Tax: ₹${d.tax}
Total: ₹${d.total}`;
}