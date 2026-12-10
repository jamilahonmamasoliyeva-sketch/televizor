const products = [
  {size:32, price:1890000, group:"small", image:"https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?w=700&q=85"},
  {size:32, price:1990000, group:"small", image:"https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?w=700&q=85"},
  {size:40, price:2490000, group:"small", image:"https://images.unsplash.com/photo-1593784991095-a205069470b6?w=700&q=85"},
  {size:43, price:2890000, group:"small", image:"https://images.unsplash.com/photo-1593784991095-a205069470b6?w=700&q=85&sat=-20"},
  {size:43, price:3190000, group:"small", image:"https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?w=700&q=85&sat=-20"},
  {size:50, price:3890000, group:"medium", image:"https://images.unsplash.com/photo-1601944179066-29786cb9d32a?w=700&q=85"},
  {size:50, price:4190000, group:"medium", image:"https://images.unsplash.com/photo-1593784991095-a205069470b6?w=700&q=85&blur=1"},
  {size:55, price:4790000, group:"medium", image:"https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?w=700&q=85&fit=crop"},
  {size:55, price:5290000, group:"medium", image:"https://images.unsplash.com/photo-1601944179066-29786cb9d32a?w=700&q=85&sat=20"},
  {size:55, price:5690000, group:"medium", image:"https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?w=700&q=85&sat=10"},
  {size:65, price:6490000, group:"large", image:"https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?w=900&q=85"},
  {size:65, price:6990000, group:"large", image:"https://images.unsplash.com/photo-1601944179066-29786cb9d32a?w=900&q=85"},
  {size:65, price:7390000, group:"large", image:"https://images.unsplash.com/photo-1593784991095-a205069470b6?w=900&q=85"},
  {size:70, price:8290000, group:"large", image:"https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?w=900&q=85"},
  {size:75, price:9490000, group:"large", image:"https://images.unsplash.com/photo-1601944179066-29786cb9d32a?w=900&q=85&sat=-10"},
  {size:75, price:9990000, group:"large", image:"https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?w=900&q=85&sat=15"},
  {size:75, price:10990000, group:"large", image:"https://images.unsplash.com/photo-1593784991095-a205069470b6?w=900&q=85&sat=15"},
  {size:80, price:12490000, group:"large", image:"https://images.unsplash.com/photo-1601944179066-29786cb9d32a?w=900&q=85&sat=25"},
  {size:85, price:14990000, group:"large", image:"https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?w=1000&q=85"},
  {size:85, price:16990000, group:"large", image:"https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?w=1000&q=85"}
];

const translations = {
 uz:{home:"Bosh sahifa",catalog:"Katalog",about:"Biz haqimizda",contact:"Aloqa",eyebrow:"YANGI AVLOD TEXNOLOGIYASI",heroTitle:"Har bir lahza —<br><em>katta ekranda.</em>",heroText:"Uyingiz uchun zamonaviy televizorlar. Yorqin tasvir, tiniq ovoz va qulay xarid — barchasi bir joyda.",explore:"Katalogni ko‘rish",models:"model",quality:"tasvir sifati",support:"qo‘llab-quvvatlash",visual:"Yangi taassurotlar shu yerdan boshlanadi",curated:"SIZ UCHUN TANLANDI",catalogTitle:"Bizning katalog",catalogText:"O‘zingizga mos ekranni tanlang.",all:"Barchasi",search:"Qidirish...",why:"NEGA AJOYIB?",aboutTitle:"Texnologiya va qulaylik birlashgan joy.",aboutText:"Ajoyib — televizor tanlashni oson va yoqimli qilish uchun yaratilgan namoyish do‘koni. Mahsulotlar, narxlar va rasmiylashtirish oynasi demo tarzida ishlaydi.",choose:"Tanlashni boshlash ↗",footer:"Katta ekran. Katta taassurot.",rights:"Barcha huquqlar himoyalangan.",buy:"Sotib olish",inch:"dyuym",orderEyebrow:"BUYURTMA",orderTitle:"Rasmiylashtirish",yourName:"Ism-familiya",phone:"Telefon raqam",address:"Manzil",confirm:"Buyurtmani tasdiqlash",demoNote:"Demo: ma’lumotlar serverga yuborilmaydi.",success:"Rahmat! Buyurtmangiz demo tarzida qabul qilindi.",namePlaceholder:"Ismingiz",addressPlaceholder:"Yetkazib berish manzili"},
 ru:{home:"Главная",catalog:"Каталог",about:"О нас",contact:"Контакты",eyebrow:"ТЕХНОЛОГИИ НОВОГО ПОКОЛЕНИЯ",heroTitle:"Каждый момент —<br><em>на большом экране.</em>",heroText:"Современные телевизоры для вашего дома. Яркое изображение, чистый звук и удобная покупка — всё в одном месте.",explore:"Смотреть каталог",models:"моделей",quality:"качество изображения",support:"поддержка",visual:"Новые впечатления начинаются здесь",curated:"ПОДОБРАНО ДЛЯ ВАС",catalogTitle:"Наш каталог",catalogText:"Выберите подходящий экран.",all:"Все",search:"Поиск...",why:"ПОЧЕМУ AJOYIB?",aboutTitle:"Место, где встречаются технологии и удобство.",aboutText:"Ajoyib — демонстрационный магазин, созданный для удобного выбора телевизора. Товары, цены и оформление заказа работают в демо-режиме.",choose:"Начать выбор ↗",footer:"Большой экран. Большие впечатления.",rights:"Все права защищены.",buy:"Купить",inch:"дюймов",orderEyebrow:"ЗАКАЗ",orderTitle:"Оформление заказа",yourName:"Имя и фамилия",phone:"Номер телефона",address:"Адрес",confirm:"Подтвердить заказ",demoNote:"Демо: данные не отправляются на сервер.",success:"Спасибо! Ваш демо-заказ принят.",namePlaceholder:"Ваше имя",addressPlaceholder:"Адрес доставки"},
 en:{home:"Home",catalog:"Catalog",about:"About us",contact:"Contact",eyebrow:"NEXT-GENERATION TECHNOLOGY",heroTitle:"Every moment —<br><em>on the big screen.</em>",heroText:"Modern TVs for your home. Vivid visuals, clear sound and easy shopping — all in one place.",explore:"Explore catalog",models:"models",quality:"picture quality",support:"support",visual:"A new experience starts here",curated:"SELECTED FOR YOU",catalogTitle:"Our catalog",catalogText:"Choose the screen that suits you.",all:"All",search:"Search...",why:"WHY AJOYIB?",aboutTitle:"Where technology meets convenience.",aboutText:"Ajoyib is a demo store designed to make choosing a TV simple and enjoyable. Products, prices and checkout work in demo mode.",choose:"Start choosing ↗",footer:"Big screen. Big impressions.",rights:"All rights reserved.",buy:"Buy now",inch:"inch",orderEyebrow:"ORDER",orderTitle:"Checkout",yourName:"Full name",phone:"Phone number",address:"Address",confirm:"Confirm order",demoNote:"Demo: your details are not sent to a server.",success:"Thank you! Your demo order has been received.",namePlaceholder:"Your name",addressPlaceholder:"Delivery address"},
 ar:{home:"الرئيسية",catalog:"الكتالوج",about:"معلومات عنا",contact:"اتصل بنا",eyebrow:"تقنيات الجيل الجديد",heroTitle:"كل لحظة —<br><em>على شاشة كبيرة.</em>",heroText:"تلفزيونات عصرية لمنزلك. صورة واضحة وصوت نقي وتسوق سهل — كل ذلك في مكان واحد.",explore:"تصفح الكتالوج",models:"طراز",quality:"جودة الصورة",support:"الدعم",visual:"تبدأ التجربة الجديدة من هنا",curated:"مختار لك",catalogTitle:"كتالوجنا",catalogText:"اختر الشاشة المناسبة لك.",all:"الكل",search:"بحث...",why:"لماذا AJOYIB؟",aboutTitle:"حيث تلتقي التقنية بالراحة.",aboutText:"Ajoyib متجر تجريبي صُمم لتسهيل اختيار التلفزيون. المنتجات والأسعار ونافذة الطلب تعمل بشكل تجريبي.",choose:"ابدأ الاختيار ↗",footer:"شاشة كبيرة. انطباعات كبيرة.",rights:"جميع الحقوق محفوظة.",buy:"شراء",inch:"بوصة",orderEyebrow:"طلب",orderTitle:"إتمام الطلب",yourName:"الاسم الكامل",phone:"رقم الهاتف",address:"العنوان",confirm:"تأكيد الطلب",demoNote:"نسخة تجريبية: لن يتم إرسال البيانات إلى خادم.",success:"شكراً! تم استلام طلبك التجريبي.",namePlaceholder:"اسمك",addressPlaceholder:"عنوان التوصيل"}
};

const grid=document.getElementById("productsGrid");
const languageSelect=document.getElementById("languageSelect");
let currentFilter="all", currentLanguage="uz", selectedProduct=null;

function money(value, lang=currentLanguage){
 const locale=lang==="uz"?"uz-UZ":lang==="ru"?"ru-RU":lang==="ar"?"ar":"en-US";
 return new Intl.NumberFormat(locale).format(value)+" so‘m";
}
function renderProducts(){
 const query=document.getElementById("searchInput").value.trim();
 const list=products.map((p,i)=>({...p,index:i})).filter(p=>(currentFilter==="all"||p.group===currentFilter)&&(!query||String(p.size).includes(query)||money(p.price).toLowerCase().includes(query.toLowerCase())));
 grid.innerHTML=list.map(p=>`<article class="product-card">
   <div class="product-image"><img src="${p.image}" alt="Televizor ${p.size} dyuym" loading="lazy" onerror="this.style.display='none';this.parentElement.insertAdjacentHTML('beforeend','<div class=&quot;screen-placeholder&quot;></div>')"></div>
   <div class="product-info"><div class="size-line"><span>${p.size}″</span><span>${translations[currentLanguage].inch}</span></div>
   <div class="price">${money(p.price)}</div><button class="buy-btn" data-index="${p.index}">${translations[currentLanguage].buy} ↗</button></div>
 </article>`).join("");
 if(!list.length) grid.innerHTML='<p class="empty-state">—</p>';
}
function setLanguage(lang){
 currentLanguage=lang; const t=translations[lang];
 document.documentElement.lang=lang;document.body.dir=lang==="ar"?"rtl":"ltr";
 document.querySelectorAll("[data-i18n]").forEach(el=>{const key=el.dataset.i18n;if(t[key])el.innerHTML=t[key]});
 document.querySelectorAll("[data-i18n-placeholder]").forEach(el=>{const key=el.dataset.i18nPlaceholder;if(t[key])el.placeholder=t[key]});
 document.querySelectorAll(".filter[data-filter='all']").forEach(el=>el.textContent=t.all);
 renderProducts();
}
document.getElementById("filters").addEventListener("click",e=>{const btn=e.target.closest(".filter");if(!btn)return;currentFilter=btn.dataset.filter;document.querySelectorAll(".filter").forEach(b=>b.classList.toggle("active",b===btn));renderProducts()});
document.getElementById("searchInput").addEventListener("input",renderProducts);
languageSelect.addEventListener("change",e=>setLanguage(e.target.value));
grid.addEventListener("click",e=>{const btn=e.target.closest(".buy-btn");if(!btn)return;selectedProduct=products[Number(btn.dataset.index)];document.getElementById("modalProduct").textContent=`${selectedProduct.size}″ · ${money(selectedProduct.price)}`;document.getElementById("successMessage").textContent="";document.getElementById("orderModal").classList.add("open");document.getElementById("orderModal").setAttribute("aria-hidden","false");document.body.style.overflow="hidden"});
function closeModal(){document.getElementById("orderModal").classList.remove("open");document.getElementById("orderModal").setAttribute("aria-hidden","true");document.body.style.overflow=""}
document.getElementById("closeModal").addEventListener("click",closeModal);
document.getElementById("orderModal").addEventListener("click",e=>{if(e.target.id==="orderModal")closeModal()});
document.addEventListener("keydown",e=>{if(e.key==="Escape")closeModal()});
document.getElementById("orderForm").addEventListener("submit",e=>{e.preventDefault();const t=translations[currentLanguage];document.getElementById("successMessage").textContent=t.success;e.target.reset()});
const menuToggle=document.getElementById("menuToggle"),nav=document.getElementById("nav");
menuToggle.addEventListener("click",()=>{const open=nav.classList.toggle("open");menuToggle.setAttribute("aria-expanded",String(open))});
nav.addEventListener("click",e=>{if(e.target.closest("a")){nav.classList.remove("open");menuToggle.setAttribute("aria-expanded","false")}});
renderProducts();