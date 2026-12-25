var ADMIN_PASSWORD = "admin123";
var phone = localStorage.getItem("shopPhone") || "201000000000";
var shopNameSaved = localStorage.getItem("shopName") || "النور للأجهزة الكهربائية";

var defaultProducts = [
{id:1,cat:"fridge",brand:"Samsung",name:"تلاجة سامسونج 18 قدم",desc:"نوفروست إنفرتر",price:38999,old:44999,rate:4.8,img:"https://images.unsplash.com/photo-1571175443880-49e1d25b2bc5?w=700"},
{id:2,cat:"washer",brand:"LG",name:"غسالة LG 8 كيلو",desc:"أوتوماتيك إنفرتر",price:24999,old:28999,rate:4.9,img:"https://images.unsplash.com/photo-1626806787461-102c1bfaaea1?w=700"},
{id:3,cat:"ac",brand:"Sharp",name:"تكييف شارب 1.5 حصان",desc:"بارد بلازما",price:31999,old:35999,rate:4.7,img:"https://images.unsplash.com/photo-1631545806609-24040d63f8d1?w=700"},
{id:4,cat:"tv",brand:"Samsung",name:"شاشة سامسونج 55 بوصة 4K",desc:"سمارت ريسيفر داخلي",price:22999,old:26999,rate:4.8,img:"https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?w=700"},
{id:5,cat:"small",brand:"Philips",name:"إير فراير فيليبس XL",desc:"أكل صحي من غير زيت",price:6999,old:8499,rate:4.9,img:"https://images.unsplash.com/photo-1626074353765-517a681e40be?w=700"},
{id:6,cat:"fridge",brand:"Toshiba",name:"تلاجة توشيبا 14 قدم",desc:"نوفروست سيلفر",price:28999,old:32999,rate:4.6,img:"https://images.unsplash.com/photo-1584568694244-14fbdf83bd30?w=700"}
];

var saved = localStorage.getItem("productsV5");
var products = saved ? JSON.parse(saved) : defaultProducts;
var cat = "all";
var cart = [];

function el(id){ return document.getElementById(id); }
function saveProducts(){ localStorage.setItem("productsV5", JSON.stringify(products)); }
function toastMsg(t){
  el("toast").innerText = t;
  el("toast").style.display = "block";
  setTimeout(function(){ el("toast").style.display = "none"; }, 1700);
}
function goRepair(){ el("repair").scrollIntoView({behavior:"smooth"}); }
function goProducts(){ el("productsArea").scrollIntoView({behavior:"smooth"}); }
function closeModal(id){ el(id).style.display = "none"; }
function openWhats(text){
  window.open("https://wa.me/" + phone + "?text=" + encodeURIComponent(text));
}

function setCat(c){
  cat = c;
  renderProducts();
  goProducts();
}

function renderProducts(){
  var q = el("search").value.toLowerCase();
  var list = products.filter(function(p){
    return (cat == "all" || p.cat == cat) &&
    (p.name.toLowerCase().indexOf(q) > -1 || p.brand.toLowerCase().indexOf(q) > -1);
  });

  if(el("sort").value == "low") list.sort(function(a,b){ return a.price - b.price; });
  if(el("sort").value == "high") list.sort(function(a,b){ return b.price - a.price; });

  el("resultText").innerText = list.length + " نتيجة";
  var html = "";

  list.forEach(function(p){
    var off = p.old > p.price ? Math.round((1 - p.price / p.old) * 100) : 0;
html += '<div class="card" onclick="openDetails(' + p.id + ')">';

    if(off) html += '<span class="off">-' + off + '%</span>';
    html += '<img src="' + p.img + '">';
    html += '<div class="txt"><div class="brand">' + p.brand + '</div>';
    html += '<h3>' + p.name + '</h3>';
    html += '<div class="stars">★★★★★ ' + p.rate + '</div>';
    html += '<p class="price">' + Number(p.price).toLocaleString() + ' جنيه</p>';
    if(p.old) html += '<p class="old">' + Number(p.old).toLocaleString() + ' جنيه</p>';
    html += '<p>' + p.desc + '</p>';
    html += '<p class="fast">توصيل سريع • ضمان • صيانة 🔧</p>';
html += '<button class="btn full" onclick="event.stopPropagation();addCart(' + p.id + ')">إضافة إلى السلة</button>';
    html += '</div></div>';
  });

  el("grid").innerHTML = html || "<p>لا توجد نتائج</p>";
  renderAdmin();
}

function addCart(id){
  var p = products.find(function(x){ return x.id == id; });
  cart.push(p);
  el("cartCount").innerText = cart.length;
  toastMsg("تمت الإضافة إلى السلة ✅");
}

function openCart(){
  el("cartModal").style.display = "block";
  var html = "";
  var sum = 0;
  cart.forEach(function(p,i){
    sum += Number(p.price);
    html += '<div class="adminItem"><img src="' + p.img + '"><div style="flex:1"><b>' + p.name + '</b><br>' + Number(p.price).toLocaleString() + ' جنيه</div>';html += '<button class="btn" onclick="removeCart(' + i + ')">حذف</button></div>';
  });
  el("cartItems").innerHTML = html || "<p>السلة فارغة 🛒</p>";
  el("total").innerText = sum.toLocaleString();
}
function removeCart(i){
  cart.splice(i,1);
  el("cartCount").innerText = cart.length;
  openCart();
}
function sendOrder(){
  if(!cart.length){ alert("السلة فارغة"); return; }
  var text = "أهلاً، عايز أطلب:\n";
  var sum = 0;
  cart.forEach(function(p){
    text += "- " + p.name + " : " + Number(p.price).toLocaleString() + " جنيه\n";
    sum += Number(p.price);
  });
  text += "الإجمالي: " + sum.toLocaleString() + " جنيه";
  openWhats(text);
}

function bookRepair(e){
  e.preventDefault();
  var text = "🔧 طلب صيانة جديد\n";
  text += "الاسم: " + el("rName").value + "\n";
  text += "الموبايل: " + el("rPhone").value + "\n";
  text += "الجهاز: " + el("rDevice").value + "\n";
  text += "المشكلة: " + el("rProblem").value + "\n";
  text += "العنوان: " + el("rAddress").value;
  openWhats(text);
}

/* كلام بيتكتب لوحده */
var texts = [
"تلاجات • غسالات • تكييفات 🔥",
"عندك جهاز بايظ؟ احجز صيانة 🔧",
"توصيل سريع وضمان رسمي 🛡️",
"عروض جديدة كل يوم 💰"
];
var ti = 0, ci = 0, deleting = false;
function typeText(){
  var word = texts[ti];
  el("typing").innerText = word.slice(0, ci);
  if(!deleting){
    ci++;
    if(ci > word.length){ deleting = true; setTimeout(typeText,1300); return; }
  }else{
    ci--;
    if(ci == 0){ deleting = false; ti = (ti + 1) % texts.length; }
  }
  setTimeout(typeText, deleting ? 35 : 75);
}
typeText();

/* ظهور وعد أرقام */
var observer = new IntersectionObserver(function(entries){
  entries.forEach(function(entry){
    if(entry.isIntersecting){
      entry.target.classList.add("show");
      entry.target.querySelectorAll("[data-count]").forEach(function(item){
        var target = Number(item.dataset.count);
        var c = 0;
        var timer = setInterval(function(){
          c += Math.ceil(target / 40);
          if(c >= target){ c = target; clearInterval(timer); }
          item.innerText = c.toLocaleString();
        },35);
      });
    }
  });
},{threshold:0.13});
document.querySelectorAll(".reveal").forEach(function(item){ observer.observe(item); });

/* لوحة التحكم */
function openLogin(){
  if(sessionStorage.getItem("isAdmin") == "1"){
    el("adminModal").style.display = "block";
  }else{
    el("loginModal").style.display = "block";
  }
}
function login(){
  if(el("password").value == ADMIN_PASSWORD){
    sessionStorage.setItem("isAdmin","1");
    closeModal("loginModal");
    el("adminModal").style.display = "block";
  }else{
    alert("كلمة السر غلط");
  }
}
function logout(){
  sessionStorage.removeItem("isAdmin");
  closeModal("adminModal");
}
function saveSettings(){
  phone = el("shopPhone").value || phone;
  localStorage.setItem("shopPhone", phone);
  localStorage.setItem("shopName", shopNameSaved);
  toastMsg("تم الحفظ ✅");
}
function saveProduct(){
  if(!el("pName").value || !el("pPrice").value){
    alert("اكتب اسم المنتج والسعر");
    return;
  }
  var id = el("editId").value ? Number(el("editId").value) : Date.now();
  var data = {
    id:id,
    name:el("pName").value,
    brand:el("pBrand").value,
    cat:el("pCat").value,
    price:Number(el("pPrice").value),
    old:Number(el("pOld").value) || 0,
    rate:4.5,
    desc:el("pDesc").value,
    img:el("pImg").value || "https://images.unsplash.com/photo-1550009158-9ebf69173e03?w=700"
  };

  if(el("editId").value){
    products = products.map(function(p){ return p.id == id ? data : p; });
  }else{
    products.unshift(data);
  }
  saveProducts();
  renderProducts();
  clearForm();
  toastMsg("تم حفظ المنتج ✅");
}
function editProduct(id){
  var p = products.find(function(x){ return x.id == id; });
  el("editId").value = p.id;
  el("pName").value = p.name;
  el("pBrand").value = p.brand;
  el("pCat").value = p.cat;
  el("pPrice").value = p.price;
  el("pOld").value = p.old || "";
  el("pImg").value = p.img;
  el("pDesc").value = p.desc;
  el("formTitle").innerText = "✏️ تعديل: " + p.name;
}
function deleteProduct(id){
  if(confirm("مسح المنتج؟")){
    products = products.filter(function(p){ return p.id != id; });
    saveProducts();
    renderProducts();
  }
}
function clearForm(){
  el("editId").value = "";
  el("pName").value = "";
  el("pBrand").value = "";
  el("pPrice").value = "";
  el("pOld").value = "";
  el("pImg").value = "";
  el("pDesc").value = "";
  el("formTitle").innerText = "➕ إضافة منتج";
}
function renderAdmin(){
  var html = "";
  products.forEach(function(p){
    html += '<div class="adminItem"><img src="' + p.img + '">';
    html += '<div style="flex:1"><b>' + p.name + '</b><br>' + Number(p.price).toLocaleString() + ' جنيه</div>';
    html += '<button class="btn" onclick="editProduct(' + p.id + ')">تعديل</button>';
    html += '<button class="btn red" onclick="deleteProduct(' + p.id + ')">مسح</button></div>';
  });
  el("adminList").innerHTML = html;
}

el("shopPhone").value = phone;
renderProducts();/* ===== باقي تحديثات الشكل ===== */

/* شاشة التحميل */
setTimeout(function(){
if(el("loader")) el("loader").classList.add("hide");
}, 1200);

/* نور الماوس */
document.addEventListener("mousemove", function(e){
var glow = el("cursorGlow");
if(!glow) return;
glow.style.left = e.clientX + "px";
glow.style.top = e.clientY + "px";
if(e.target.closest("button,.card,img,input,select")){
glow.classList.add("big");
}else{
glow.classList.remove("big");
}
});

/* الوضع الليلي */
function toggleTheme(){
document.body.classList.toggle("dark");
el("themeBtn").innerText =
document.body.classList.contains("dark") ? "☀️" : "🌙";
}

/* إشعار شيك */
function fancyMsg(text){
var toast = el("fancyToast");
if(!toast) return;
toast.innerText = text;
toast.classList.add("show");
setTimeout(function(){ toast.classList.remove("show"); }, 2200);
}

/* قصاصات ملونة */
function confettiBlast(x, y){
var colors = ["#f97316","#ec4899","#8b5cf6","#06b6d4","#22c55e","#facc15"];
for(var i = 0; i < 45; i++){
var piece = document.createElement("div");
piece.className = "confetti";
piece.style.background = colors[i % colors.length];
piece.style.left = x + "px";
piece.style.top = y + "px";
document.body.appendChild(piece);

var angle = Math.random() * Math.PI * 2;
var distance = 90 + Math.random() * 190;
var moveX = Math.cos(angle) * distance;
var moveY = Math.sin(angle) * distance + 180;

piece.animate([
  {transform:"translate(0,0) rotate(0deg)", opacity:1},
  {transform:"translate(" + moveX + "px," + moveY + "px) rotate(540deg)", opacity:0}
], {
  duration: 950 + Math.random() * 500,
  easing: "cubic-bezier(.17,.67,.35,1)"
}).onfinish = function(){ this.effect.target.remove(); };
}
}

/* تشغيل القصاصات والإشعار مع الأزرار */
document.addEventListener("click", function(e){
var btn = e.target.closest("button");
if(!btn) return;

if(btn.innerText.indexOf("إضافة إلى السلة") > -1){
confettiBlast(e.clientX, e.clientY);
fancyMsg("اتضاف للسلة 🛒🔥");
}

if(btn.innerText.indexOf("حفظ المنتج") > -1){
fancyMsg("تم حفظ المنتج ✅");
}
});

/* عدّاد العرض لو موجود */
setInterval(function(){
if(!el("countdown")) return;
var end = new Date();
end.setHours(23,59,59,999);
var d = end - new Date();
el("countdown").innerText = "ينتهي خلال " +
Math.floor(d / 3600000) + ":" +
String(Math.floor(d % 3600000 / 60000)).padStart(2,"0") + ":" +
String(Math.floor(d % 60000 / 1000)).padStart(2,"0");
}, 1000);

/* بانر بيتبدل لو موجود */
var banners = [
{img:"https://images.unsplash.com/photo-1550009158-9ebf69173e03?w=1600", title:"عروض الأجهزة <span>الكبيرة</span>"},
{img:"https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?w=1600", title:"شاشات <span>4K</span>"},
{img:"https://images.unsplash.com/photo-1626806787461-102c1bfaaea1?w=1600", title:"غسالات <span>إنفرتر</span>"}
];
var bannerIndex = 0;
setInterval(function(){
if(!el("bannerImg")) return;
bannerIndex = (bannerIndex + 1) % banners.length;
el("bannerImg").src = banners[bannerIndex].img;
if(el("bannerTitle")) el("bannerTitle").innerHTML = banners[bannerIndex].title;
}, 4200);
let offers = [
"🔥 خصم 20% على الغسالات",
"🚚 توصيل مجاني داخل المحافظة",
"💳 تقسيط بدون فوائد لمدة 12 شهر"
];
let oi = 0;
setInterval(()=>{
oi = (oi+1) % offers.length;
el("offerText").textContent = offers[oi];
}, 3000);

let endTime = Date.now() + 56060*1000;
setInterval(()=>{
let d = endTime - Date.now();
if(d < 0) d = 0;
let h = Math.floor(d/3600000);
let m = Math.floor(d%3600000/60000);
let s = Math.floor(d%60000/1000);
el("countdown").textContent =
String(h).padStart(2,"0")+":"+
String(m).padStart(2,"0")+":"+
String(s).padStart(2,"0");
}, 1000);
function openDetails(id){
  var p = products.find(function(x){ return x.id == id; });
  if(!p) return;
  var html = "";
  html += '<img src="' + p.img + '" style="width:100%;border-radius:12px">';
  html += '<div class="brand">' + p.brand + '</div>';
  html += '<h2>' + p.name + '</h2>';
  html += '<div class="stars">★★★★★ ' + p.rate + '</div>';
  html += '<p>' + p.desc + '</p>';
  if(p.old) html += '<p class="old">' + Number(p.old).toLocaleString() + ' جنيه</p>';
  html += '<p class="price">' + Number(p.price).toLocaleString() + ' جنيه</p>';
  html += '<h3>💳 نظام التقسيط</h3>';
  [6,12,18,24].forEach(function(m){
    html += '<p>' + m + ' شهر × ' +
      Math.ceil(p.price / m).toLocaleString() + ' جنيه</p>';
  });
  html += '<button class="btn full" onclick="addCart(' + p.id + ');closeDetails()">إضافة إلى السلة</button>';
  el("detailsContent").innerHTML = html;
  el("detailsModal").style.display = "block";
}
function closeDetails(){
  el("detailsModal").style.display = "none";
}