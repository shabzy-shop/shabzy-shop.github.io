/* SHABZY storefront. Edit the products array to manage your catalogue. */
const WHATSAPP_NUMBER = "2348126981631";
const photo = id => `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=720&h=480&fit=crop`;
const products = [
  {id:"water",name:"Bottled Water",category:"drinks",description:"A refreshing essential for every gathering.",image:photo(15524063)},
  {id:"soft-drinks",name:"Soft Drinks",category:"drinks",description:"Popular fizzy favourites. Ask what’s chilled.",image:photo(15811838)},
  {id:"energy",name:"Energy Drinks",category:"drinks",description:"Energy drink options available on request.",image:photo(17423274)},
  {id:"juice",name:"Juices & Mixers",category:"drinks",description:"Juices and mixers for your setup.",image:photo(17612820)},
  {id:"charcoal",name:"Shisha Charcoal",category:"accessories",description:"Charcoal options for your shisha session.",image:photo(28834322)},
  {id:"mouth-tips",name:"Disposable Mouth Tips",category:"accessories",description:"Convenient individual mouth tips.",image:photo(19414218)},
  {id:"hose",name:"Replacement Hose",category:"accessories",description:"Replacement hose options. Confirm fitment.",image:photo(18781628)},
  {id:"bowl",name:"Shisha Bowl",category:"accessories",description:"Replacement bowls in available styles.",image:photo(15936066)},
  {id:"tongs",name:"Charcoal Tongs",category:"accessories",description:"A practical accessory for handling charcoal.",image:photo(22940116)}
];
let cart = JSON.parse(localStorage.getItem("shabzy-cart") || "{}");
const $ = s => document.querySelector(s);
const moneyNote = "Price confirmed on WhatsApp";
function wa(message){window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`,"_blank","noopener");}
function renderProducts(category="all"){
  const list=products.filter(p=>category==="all"||p.category===category);
  $("#productGrid").innerHTML=list.map(p=>`<article class="product-card"><div class="product-art"><img src="${p.image}" alt="${p.name}" loading="lazy"><span class="category-label">${p.category==="drinks"?"DRINKS":"ACCESSORIES"}</span></div><div class="product-info"><h3>${p.name}</h3><p>${p.description}</p><div class="product-bottom"><span class="price-note">${moneyNote}</span><button class="add-btn" data-add="${p.id}">Add to cart +</button></div></div></article>`).join("");
}
function persist(){localStorage.setItem("shabzy-cart",JSON.stringify(cart));renderCart();}
function count(){return Object.values(cart).reduce((a,b)=>a+b,0);}
function renderCart(){
  $("#cartCount").textContent=count();
  const rows=Object.entries(cart).filter(([id,q])=>q>0);
  $("#cartItems").innerHTML=rows.length?rows.map(([id,q])=>{const p=products.find(x=>x.id===id);return `<div class="cart-row"><div><h4>${p.name}</h4><small>${moneyNote}</small><div class="quantity"><button data-change="${id}" data-delta="-1" aria-label="Decrease">−</button><span>${q}</span><button data-change="${id}" data-delta="1" aria-label="Increase">+</button></div></div><button class="remove" data-remove="${id}">Remove</button></div>`}).join(""):`<div class="cart-empty">Your cart is empty.<br>Add something from the collection.</div>`;
  $("#checkout").disabled=!rows.length;$("#checkout").style.opacity=rows.length?1:.5;
}
function openCart(){ $("#cartDrawer").classList.add("open");$("#overlay").classList.add("show");$("#cartDrawer").setAttribute("aria-hidden","false");}
function closeCart(){ $("#cartDrawer").classList.remove("open");$("#overlay").classList.remove("show");$("#cartDrawer").setAttribute("aria-hidden","true");}
document.addEventListener("click",e=>{
  const add=e.target.closest("[data-add]");if(add){cart[add.dataset.add]=(cart[add.dataset.add]||0)+1;persist();add.textContent="Added ✓";setTimeout(()=>add.textContent="Add to cart +",900);}
  const change=e.target.closest("[data-change]");if(change){const id=change.dataset.change;cart[id]=(cart[id]||0)+Number(change.dataset.delta);if(cart[id]<=0)delete cart[id];persist();}
  const remove=e.target.closest("[data-remove]");if(remove){delete cart[remove.dataset.remove];persist();}
  const filter=e.target.closest("[data-category]");if(filter){document.querySelectorAll(".filter").forEach(b=>b.classList.toggle("active",b===filter));renderProducts(filter.dataset.category);}
});
$("#cartOpen").addEventListener("click",openCart);$("#cartClose").addEventListener("click",closeCart);$("#overlay").addEventListener("click",closeCart);
$("#checkout").addEventListener("click",()=>{const rows=Object.entries(cart).filter(([id,q])=>q>0);if(!rows.length)return;const details=rows.map(([id,q])=>{const p=products.find(x=>x.id===id);return `• ${p.name} × ${q}`}).join("\n");wa(`Hello SHABZY! I'd like to order:\n${details}\n\nPlease confirm availability, prices and delivery. My name:\nMy location:`);});
$("#rentalOpen").addEventListener("click",()=>$("#rentalModal").classList.add("open"));$("#rentalClose").addEventListener("click",()=>$("#rentalModal").classList.remove("open"));
$("#rentalModal").addEventListener("click",e=>{if(e.target===$("#rentalModal"))$("#rentalModal").classList.remove("open");});
$("#rentalForm").addEventListener("submit",e=>{e.preventDefault();const d=new FormData(e.currentTarget);wa(`Hello SHABZY! I'd like a shisha rental quote.\nName: ${d.get("name")}\nEvent date: ${d.get("date")}\nLocation: ${d.get("location")}\nDetails: ${d.get("details")||"Please advise on options."}\nPlease confirm availability and pricing.`);$("#rentalModal").classList.remove("open");});
$("#menuToggle").addEventListener("click",()=>$("#mainNav").classList.toggle("show"));$("#mainNav").querySelectorAll("a").forEach(a=>a.addEventListener("click",()=>$("#mainNav").classList.remove("show")));
$("#year").textContent=new Date().getFullYear();renderProducts();renderCart();
