
const services = [
 ["♡","Kardiologiya","Yurak va qon-tomir salomatligi"],
 ["⌁","Nevrologiya","Asab tizimi tekshiruvi"],
 ["✿","Pediatriya","Bolalar salomatligi"],
 ["⚕","Ginekologiya","Ayollar salomatligi"],
 ["✧","Stomatologiya","Tish davolash"],
 ["◉","Dermatologiya","Teri kasalliklari"],
 ["◈","Oftalmologiya","Ko‘z tekshiruvi"],
 ["⌖","UZI diagnostika","Ultratovush tekshiruvi"],
 ["▦","Laboratoriya","Tahlil xizmatlari"],
 ["✚","Jarrohlik","Jarrohlik maslahatlari"]
];

const doctors = [
 ["Dr. Aziz Karimov","Kardiolog","https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=600"],
 ["Dr. Madina Rahimova","Nevrolog","https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=600"],
 ["Dr. Jasur Aliyev","Jarroh","https://images.unsplash.com/photo-1622253692010-333f2da6031d?w=600"],
 ["Dr. Dilnoza Ismoilova","Pediatr","https://images.unsplash.com/photo-1594824476967-48c8b964273f?w=600"],
 ["Dr. Kamola Saidova","Ginekolog","https://images.unsplash.com/photo-1584515933487-779824d29309?w=600"],
 ["Dr. Bekzod Umarov","Stomatolog","https://images.unsplash.com/photo-1622902046580-2b47f47f5471?w=600"],
 ["Dr. Shahnoza Qodirova","Dermatolog","https://images.unsplash.com/photo-1594824476967-48c8b964273f?w=600"],
 ["Dr. Sardor Tursunov","UZI mutaxassisi","https://images.unsplash.com/photo-1612531386530-97286d97c2d2?w=600"]
];

document.getElementById("servicesGrid").innerHTML = services.map(s => `
 <div class="service">
  <span>${s[0]}</span>
  <h3>${s[1]}</h3>
  <p>${s[2]}</p>
 </div>
`).join("");

document.getElementById("doctorsGrid").innerHTML = doctors.map(d => `
 <div class="doctor">
  <img src="${d[2]}" alt="${d[0]}" loading="lazy">
  <div>
   <h3>${d[0]}</h3>
   <p>${d[1]}</p>
   <button onclick="document.getElementById('appointment').scrollIntoView({behavior:'smooth'})">Qabulga yozilish →</button>
  </div>
 </div>
`).join("");

const gallery = [
 ["Klinika binosi","building","photo-1519494026892-80bbd2d6fd0d"],
 ["Klinika tashqi ko‘rinishi","building","photo-1538108149393-fbbd81895907"],
 ["Klinika fasadi","building","photo-1516549655169-df83a0774514"],
 ["Tibbiyot markazi","building","photo-1587351021759-3e566b6af7cc"],
 ["Klinika kirish qismi","building","photo-1512678080530-7760d81f"],
 ["Qabulxona","interior","photo-1629909613654-28e377c37b09"],
 ["Registratura","interior","photo-1551601651-2a8555f1a136"],
 ["Kutish zali","interior","photo-1519494080410-f9aa8f52f4e1"],
 ["Yorug‘ kutish xonasi","interior","photo-1576091160399-112ba8d25d1d"],
 ["Klinika koridori","interior","photo-1632833239869-a37e3a5806d2"],
 ["Keng koridor","interior","photo-1586773860418-d37222d8fce3"],
 ["Qabul bo‘limi","interior","photo-1516549655169-df83a0774514"],
 ["Palata","rooms","photo-1579684385127-1ef15d508118"],
 ["Bemor yotoqxonasi","rooms","photo-1584982751601-97dcc096659c"],
 ["Qulay palata","rooms","photo-1631815588090-d4bfec5b1ccb"],
 ["VIP palata","rooms","photo-1551076805-e1869033e561"],
 ["Bemor xonasi","rooms","photo-1519494026892-80bbd2d6fd0d"],
 ["Yotoq xonasi","rooms","photo-1579684385127-1ef15d508118"],
 ["Tibbiy maslahat xonasi","rooms","photo-1551601651-2a8555f1a136"],
 ["Shifokor ko‘rigi","medical","photo-1612349317150-e413f6a5b16d"],
 ["Tibbiy maslahat","medical","photo-1559839734-2b71ea197ec2"],
 ["Laboratoriya","medical","photo-1579154204601-01588f351e67"],
 ["Tahlil jarayoni","medical","photo-1582719478250-c89cae4dc85b"],
 ["Diagnostika","medical","photo-1583912267550-d3d3f7f1f0c7"],
 ["UZI xonasi","medical","photo-1579684385127-1ef15d508118"],
 ["Operatsiya xonasi","medical","photo-1559757175-0eb30cd8c063"],
 ["Tibbiyot jamoasi","medical","photo-1582750433449-648ed127bb54"],
 ["Hamshira parvarishi","medical","photo-1576091160550-2173dba999ef"],
 ["Stomatologiya","medical","photo-1606811971618-4486d14f3f99"],
 ["Kardiologiya","medical","photo-1628348068343-c6a848d2b6dd"],
 ["Pediatriya","medical","photo-1631815588090-d4bfec5b1ccb"],
 ["Tez yordam mashinasi","ambulance","photo-1587745416684-47953f16f02f"],
 ["Tez tibbiy yordam","ambulance","photo-1516574187841-cb9cc2ca948b"],
 ["Shoshilinch yordam","ambulance","photo-1584515933487-779824d29309"],
 ["Tez yordam xizmati","ambulance","photo-1615461066841-6116e61058f4"],
 ["Klinika tashqi hududi","building","photo-1538108149393-fbbd81895907"],
 ["Klinika interyeri","interior","photo-1516549655169-df83a0774514"],
 ["Tibbiy maslahat","interior","photo-1551601651-2a8555f1a136"],
 ["Kutish hududi","interior","photo-1519494080410-f9aa8f52f4e1"],
 ["Bemor palatasi","rooms","photo-1584982751601-97dcc096659c"],
 ["Shinam yotoqxona","rooms","photo-1579684385127-1ef15d508118"],
 ["Diagnostika markazi","medical","photo-1583912267550-d3d3f7f1f0c7"],
 ["Shifokor ish jarayonida","medical","photo-1622253692010-333f2da6031d"],
 ["Laboratoriya mutaxassisi","medical","photo-1579154204601-01588f351e67"],
 ["Tibbiy tekshiruv","medical","photo-1582719478250-c89cae4dc85b"],
 ["Klinika yo‘lagi","interior","photo-1632833239869-a37e3a5806d2"],
 ["Qabulxona interyeri","interior","photo-1629909613654-28e377c37b09"],
 ["Zamonaviy palata","rooms","photo-1551076805-e1869033e561"],
 ["Shifokorlar jamoasi","medical","photo-1582750433449-648ed127bb54"],
 ["Ambulans xizmati","ambulance","photo-1516574187841-cb9cc2ca948b"],
 ["Klinika panoramasi","building","photo-1519494026892-80bbd2d6fd0d"]
];

const galleryGrid = document.getElementById("galleryGrid");

galleryGrid.innerHTML = gallery.map((item,i) => `
 <div class="gallery-item" data-category="${item[1]}" data-index="${i}">
  <img loading="lazy" src="https://images.unsplash.com/${item[2]}?auto=format&fit=crop&w=600&q=80" alt="${item[0]}" onerror="this.src='https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?w=600'">
  <span>${item[0]}</span>
 </div>
`).join("");

document.getElementById("filters").addEventListener("click",e=>{
 const button=e.target.closest("button[data-filter]");
 if(!button)return;
 document.querySelectorAll(".filters button").forEach(b=>b.classList.remove("active"));
 button.classList.add("active");
 document.querySelectorAll(".gallery-item").forEach(item=>{
  item.style.display=button.dataset.filter==="all" || item.dataset.category===button.dataset.filter ? "" : "none";
 });
});

const lightbox=document.getElementById("lightbox");
galleryGrid.addEventListener("click",e=>{
 const item=e.target.closest(".gallery-item");
 if(!item)return;
 document.getElementById("lightboxImg").src=item.querySelector("img").src;
 lightbox.classList.add("show");
});
document.getElementById("closeLightbox").onclick=()=>lightbox.classList.remove("show");
lightbox.addEventListener("click",e=>{if(e.target===lightbox)lightbox.classList.remove("show")});

document.getElementById("theme").onclick=()=>{
 document.body.classList.toggle("dark");
 const dark=document.body.classList.contains("dark");
 document.getElementById("theme").textContent=dark?"☀":"☾";
 localStorage.setItem("theme",dark?"dark":"light");
};
if(localStorage.getItem("theme")==="dark"){
 document.body.classList.add("dark");
 document.getElementById("theme").textContent="☀";
}

document.getElementById("menuBtn").onclick=()=>{
 document.getElementById("nav").classList.toggle("open");
};
document.querySelectorAll("nav a").forEach(a=>{
 a.onclick=()=>document.getElementById("nav").classList.remove("open");
});

function updateStatus(){
 const time=new Intl.DateTimeFormat("en-GB",{
  timeZone:"Asia/Tashkent",hour:"2-digit",minute:"2-digit",hourCycle:"h23"
 }).format(new Date()).split(":");
 const minutes=Number(time[0])*60+Number(time[1]);
 document.getElementById("status").textContent=
  minutes>=300 && minutes<1440 ? "● Hozir ochiq" : "● Hozir yopiq";
}
updateStatus();
setInterval(updateStatus,60000);

document.getElementById("booking").onsubmit=e=>{
 e.preventDefault();
 const data=new FormData(e.target);
 document.getElementById("result").textContent=
  `Rahmat, ${data.get("name")}! So‘rovingiz qabul qilindi. Telefon: ${data.get("phone")}.`;
 e.target.reset();
};

document.getElementById("year").textContent=new Date().getFullYear();

const languageText={
 uz:["Klinika","Xizmatlar","Shifokorlar","Galereya","Aloqa","Qabulga yozilish"],
 ru:["Клиника","Услуги","Врачи","Галерея","Контакты","Записаться"],
 en:["Clinic","Services","Doctors","Gallery","Contacts","Book appointment"]
};
document.getElementById("language").onchange=e=>{
 const words=languageText[e.target.value];
 document.querySelectorAll("nav a").forEach((a,i)=>a.textContent=words[i]);
};
