let cart=[];let total=0;

function addToCart(name,price){
let item=cart.find(i=>i.name===name);
item?item.qty++:cart.push({name,price,qty:1});
updateCart();
}

function updateCart(){
let list=document.getElementById("cart-items");
let totalEl=document.getElementById("total");
let empty=document.getElementById("empty-cart");
let count=document.getElementById("cart-count");
list.innerHTML="";total=0;let c=0;

cart.forEach((i,idx)=>{
total+=i.price*i.qty;c+=i.qty;
list.innerHTML+=`
<li>
${i.name} x${i.qty}
<button onclick="removeItem(${idx})">❌</button>
</li>`;
});
empty.style.display=cart.length?"none":"block";
totalEl.innerText=total.toFixed(2);
count.innerText=c;
}

function removeItem(i){cart.splice(i,1);updateCart()}

function filterMenu(cat){
document.querySelectorAll(".menu-item").forEach(i=>{
i.style.display=(cat==="all"||i.classList.contains(cat))?"block":"none";
});
}

function searchFood(){
let q=document.getElementById("searchInput").value.toLowerCase();
document.querySelectorAll(".menu-item").forEach(i=>{
i.style.display=i.innerText.toLowerCase().includes(q)?"block":"none";
});
}

function openCheckout(){
if(!cart.length)return alert("Cart is empty!");
document.getElementById("overlay").style.display="block";
document.getElementById("checkoutModal").style.display="block";

let ci=document.getElementById("checkout-items");
ci.innerHTML="";
cart.forEach(i=>{
ci.innerHTML+=`<p>${i.name} x${i.qty} - $${(i.price*i.qty).toFixed(2)}</p>`;
});
document.getElementById("checkout-total").innerText=total.toFixed(2);
}

function closeCheckout(){
document.getElementById("overlay").style.display="none";
document.getElementById("checkoutModal").style.display="none";
}

function placeOrder(){
cart=[];updateCart();closeCheckout();
alert("🎉 Order placed successfully!");
}
