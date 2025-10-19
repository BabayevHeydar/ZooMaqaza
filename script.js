// 36+ məhsul + qefəs + akvarium + dekor + yem
const products = [
{name:"🐾 Serval", category:"heyvanlar", price:2500, img:"images/serval.jpg", info:"Afrika mənşəli vəhşi pişik, çevik və enerjilidir."},
{name:"🐾 Bengal Cat", category:"heyvanlar", price:1200, img:"images/bengal.jpg", info:"Aktiv, oyunsevər ev pişiyidir."},
{name:"🐾 Doberman", category:"heyvanlar", price:1500, img:"images/doberman.jpg", info:"Ağıllı və sadiq itdir, qoruyucudur."},
{name:"🐾 Rottweiler", category:"heyvanlar", price:1400, img:"images/rottweiler.jpg", info:"Möhkəm və qoruyucu it növüdür."},
{name:"🐾 Golden Retriever", category:"heyvanlar", price:1300, img:"images/golden.jpg", info:"Dostcanlı, enerjili və uşaqlarla yaxşıdır."},
{name:"🐾 Caracal", category:"heyvanlar", price:3000, img:"images/caracal.jpg", info:"Afrikada yaşayan vəhşi pişik növü."},
{name:"🐾 Betta Fish", category:"heyvanlar", price:50, img:"images/betta.jpg", info:"Cox canlıdır və akvariumun şahzadəsi kimidir."},
{name:"🐾 British Shorthair", category:"heyvanlar", price:1100, img:"images/british.jpg", info:"Sakit və mehriban pişikdir."},
{name:"🐾 Scottish Fold", category:"heyvanlar", price:1150, img:"images/scottish.jpg", info:"Qıvrım qulaqlı və sakit pişik."},
{name:"🐾 Maine Coon", category:"heyvanlar", price:1800, img:"images/maine.jpg", info:"Böyük və mehriban pişik növü."},
{name:"🐾 Persian Cat", category:"heyvanlar", price:1300, img:"images/persian.jpg", info:"Uzun tüklü, sakit və evdə rahat pişik."},
{name:"🐾 Sphynx Cat", category:"heyvanlar", price:2200, img:"images/sphynx.jpg", info:"Tüklü olmayan pişik, unikal görünüş."},
{name:"🐾 Norwegian Forest Cat", category:"heyvanlar", price:1600, img:"images/norwegian.jpg", info:"Aktiv və güclü pişik."},
{name:"🐾 German Shepherd", category:"heyvanlar", price:1700, img:"images/germanshepherd.jpg", info:"Sadiq, ağıllı və qoruyucu it."},
{name:"🐾 Husky", category:"heyvanlar", price:1500, img:"images/husky.jpg", info:"Enerjili və dostcanlı it."},
{name:"🐾 Pomeranian", category:"heyvanlar", price:800, img:"images/pomeranian.jpg", info:"Kiçik, şən it növü."},
{name:"🐾 Chihuahua", category:"heyvanlar", price:700, img:"images/chihuahua.jpg", info:"Çox kiçik və mehriban it."},
{name:"🐾 Cane Corso", category:"heyvanlar", price:2000, img:"images/canecorso.jpg", info:"Böyük və qoruyucu it."},
{name:"🐾 French Bulldog", category:"heyvanlar", price:1500, img:"images/frenchbulldog.jpg", info:"Kiçik, dostcanlı it."},
{name:"🐾 Guppy", category:"heyvanlar", price:20, img:"images/guppy.jpg", info:"Kiçik və rəngli akvarium balığı."},
{name:"🐾 Angelfish", category:"heyvanlar", price:30, img:"images/angelfish.jpg", info:"Zərif və gözəl akvarium balığı."},
{name:"🐾 Discus", category:"heyvanlar", price:60, img:"images/discus.jpg", info:"Rəngarəng və sakit balıq."},
{name:"🐾 Koi Carp", category:"heyvanlar", price:70, img:"images/koi.jpg", info:"Böyük və gözəl akvarium balığı."},
{name:"🐾 Neon Tetra", category:"heyvanlar", price:15, img:"images/neon.jpg", info:"Kiçik, canlı və çox rəngli balıq."},
{name:"🐾 African Grey Parrot", category:"heyvanlar", price:2000, img:"images/africangrey.jpg", info:"Ağıllı və danışan papağan."},
{name:"🐾 Macaw", category:"heyvanlar", price:2500, img:"images/macaw.jpg", info:"Rəngarəng və səsli papağan."},
{name:"🐾 Budgerigar", category:"heyvanlar", price:150, img:"images/budgerigar.jpg", info:"Kiçik və mehriban quş."},
{name:"🐾 Cockatiel", category:"heyvanlar", price:180, img:"images/cockatiel.jpg", info:"Kiçik, oynaq quş."},
{name:"🐾 Lovebird", category:"heyvanlar", price:220, img:"images/lovebird.jpg", info:"Sevimli və sosial quş."},
{name:"🐾 Iguana", category:"heyvanlar", price:600, img:"images/iguana.jpg", info:"Evdə saxlanıla bilən sürünən."},
{name:"🐾 Leopard Gecko", category:"heyvanlar", price:350, img:"images/leopardgecko.jpg", info:"Kiçik sürünən, rahat baxılır."},
{name:"🐾 Boa Constrictor", category:"heyvanlar", price:1200, img:"images/boa.jpg", info:"Böyük, sakit ilan."},
{name:"🐾 Tortoise", category:"heyvanlar", price:300, img:"images/tortoise.jpg", info:"Sakit və uzunömürlü sürünən."},
{name:"🐾 Axolotl", category:"heyvanlar", price:250, img:"images/axolotl.jpg", info:"Nadir və sevimli akvarium heyvanı."},
{name:"🐾 Rabbit", category:"heyvanlar", price:200, img:"images/rabbit.jpg", info:"Kiçik və mehriban gəmirici."},
{name:"🐾 Hamster", category:"heyvanlar", price:80, img:"images/hamster.jpg", info:"Kiçik və sevimli gəmirici."},
{name:"🏠 Cage Small", category:"qefes", price:200, img:"images/cage_small.jpg", info:"Kiçik ev quşları üçün qəfəs."},
{name:"🏠 Cage Big", category:"qefes", price:450, img:"images/cage_big.jpg", info:"Böyük ev quşları üçün qəfəs."},
{name:"🐠 Aquarium 10L", category:"akvarium", price:100, img:"images/aquarium10.jpg", info:"10 litr həcmli kiçik akvarium."},
{name:"🐠 Aquarium 20L", category:"akvarium", price:200, img:"images/aquarium20.jpg", info:"20 litr kub formasında akvarium."},
{name:"🪨 Decor Rock", category:"dekor", price:50, img:"images/decor_rock.jpg", info:"Akvarium və qəfəs üçün dekor."},
{name:"🪨 Decor Plant", category:"dekor", price:70, img:"images/decor_plant.jpg", info:"Təbii görünüşlü dekor bitkisi."},
{name:"🍖 Fish Food", category:"yem", price:25, img:"images/fish_food.jpg", info:"Balıqlar üçün yem növləri."},
{name:"🍖 Cat Food", category:"yem", price:30, img:"images/cat_food.jpg", info:"Pişiklər üçün yem növləri."},
{name:"🍖 Dog Food", category:"yem", price:40, img:"images/dog_food.jpg", info:"İtlər üçün yem növləri."},
{name:"🍖 Bird Food", category:"yem", price:20, img:"images/bird_food.jpg", info:"Quşlar üçün yem növləri."}
];

const grid = document.getElementById("productGrid");
let cart = [];

function renderProducts(list) {
  grid.innerHTML = "";
  list.forEach(p => {
    const card = document.createElement("div");
    card.className = "card";
    card.innerHTML = `
      <img src="${p.img}" alt="${p.name}" onclick="showModal('${p.name}','${p.info}')">
      <h3>${p.name}</h3>
      <p class="price">${p.price} AZN</p>
      <button class="add" onclick="addToCart('${p.name}', ${p.price})">Səbətə əlavə et</button>
    `;
    grid.appendChild(card);
  });
}

function showModal(name, info){
  document.getElementById("modalName").textContent=name;
  document.getElementById("modalInfo").textContent=info;
  document.getElementById("overlay").style.display="block";
  document.getElementById("modal").style.display="block";
}

function closeModal(){
  document.getElementById("overlay").style.display="none";
  document.getElementById("modal").style.display="none";
}

function addToCart(name, price) {
  const exist = cart.find(i=>i.name===name);
  if(exist) exist.qty+=1;
  else cart.push({name, price, qty:1});
  updateCart();
}

function updateCart() {
  const cartItems = document.getElementById("cartItems");
  cartItems.innerHTML = "";
  let total=0;
  cart.forEach(item=>{
    total+=item.price*item.qty;
    const li=document.createElement("li");
    li.innerHTML=`${item.name} - ${item.price} AZN x ${item.qty} 
      <button onclick="removeFromCart('${item.name}')">X</button>
      <button onclick="changeQty('${item.name}',1)">+</button>
      <button onclick="changeQty('${item.name}',-1)">-</button>`;
    cartItems.appendChild(li);
  });
  document.getElementById("total").textContent="Ümumi: "+total+" AZN";
}

function removeFromCart(name){
  cart=cart.filter(i=>i.name!==name);
  updateCart();
}

function changeQty(name,val){
  const item=cart.find(i=>i.name===name);
  if(!item) return;
  item.qty+=val;
  if(item.qty<1) removeFromCart(name);
  else updateCart();
}

function toggleCart(){
  const c=document.getElementById("cart");
  c.style.display=c.style.display==="block"?"none":"block";
}

document.getElementById("search").addEventListener("input", function(){
  const val=this.value.toLowerCase();
  const filtered=products.filter(p=>p.name.toLowerCase().includes(val));
  renderProducts(filtered);
});

function filterCategory(cat){
  if(cat==="all") renderProducts(products);
  else renderProducts(products.filter(p=>p.category===cat));
}

// Contact Modal
function showContact(){
  document.getElementById("contactOverlay").style.display="block";
  document.getElementById("contactModal").style.display="block";
}
function closeContact(){
  document.getElementById("contactOverlay").style.display="none";
  document.getElementById("contactModal").style.display="none";
}
document.getElementById("contactForm").addEventListener("submit", function(e){
  e.preventDefault();
  document.getElementById("contactResult").style.display="block";
  this.reset();
});

// About Modal
function showAbout(){
  document.getElementById("aboutOverlay").style.display="block";
  document.getElementById("aboutModal").style.display="block";
}
function closeAbout(){
  document.getElementById("aboutOverlay").style.display="none";
  document.getElementById("aboutModal").style.display="none";
}

renderProducts(products);
