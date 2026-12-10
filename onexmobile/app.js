const plans = [
  {id:"telcel-15d-1-5gb",operator:"Telcel",name:"1.5 GB",term:"15 días",price:89,image:"assets/telcel-1-5gb-15d.svg",description:"Paquete para mantenerte conectado durante 15 días.",features:["WhatsApp sin frontera","Facebook, Instagram y Messenger ilimitados"]},
  {id:"telcel-30d-3-5gb",operator:"Telcel",name:"3.5 GB",term:"30 días",price:139,image:"assets/telcel-3-5gb-30d.svg",description:"Más datos para tu día a día durante 30 días.",features:["WhatsApp sin frontera","Facebook, Instagram y Messenger ilimitados"]},
  {id:"telcel-30d-5-5gb",operator:"Telcel",name:"5.5 GB",term:"30 días",price:239,image:"assets/telcel-5-5gb-30d.svg",description:"Más capacidad para navegar durante 30 días.",features:["WhatsApp sin frontera","Facebook, Instagram y Messenger ilimitados"]},
  {id:"bait-esim-120-saldo",operator:"BAIT",name:"eSIM con $120 de saldo",term:"Saldo incluido",price:130,image:"assets/bait-esim-130.svg",description:"eSIM BAIT con $120 MXN de saldo incluido.",features:["Incluye $120 MXN de saldo","Compatible con equipos que admiten eSIM"]}
];
const $ = selector => document.querySelector(selector);
const money = value => new Intl.NumberFormat("es-MX",{style:"currency",currency:"MXN",maximumFractionDigits:0}).format(value);
let cart=[]; let activeFilter="";
function renderPlans(){
 const query=($("#search")?.value||"").trim().toLowerCase();
 const filtered=plans.map((plan,index)=>({plan,index})).filter(({plan})=>{
  const matchFilter=!activeFilter||plan.operator===activeFilter;
  const text=[plan.operator,plan.name,plan.term,plan.description,...plan.features].join(" ").toLowerCase();
  return matchFilter&&text.includes(query);
 });
 $("#products").innerHTML=filtered.map(({plan,index})=>
  '<article class="plan-card"><div class="plan-image-wrap"><img class="plan-media" src="'+plan.image+'" alt="'+plan.operator+": "+plan.name+", "+plan.term+'" loading="lazy"></div><div class="plan-body"><span class="plan-kicker">'+plan.operator+' · eSIM</span><h3>'+plan.name+'</h3><p>'+plan.description+'</p><div class="plan-spec">Vigencia: '+plan.term+'</div><ul class="plan-features">'+plan.features.map(feature=>"<li>"+feature+"</li>").join("")+'</ul><div class="plan-price">'+money(plan.price)+' <small>MXN</small></div><button class="btn-primary" type="button" data-add="'+index+'">Solicitar paquete <span>＋</span></button></div></article>'
 ).join("")||'<p class="empty-catalog">No encontramos paquetes con esa búsqueda.</p>';
 document.querySelectorAll("[data-add]").forEach(button=>button.addEventListener("click",()=>{cart.push(Number(button.dataset.add));drawCart();notify("Paquete agregado a tu solicitud.");}));
}
function drawCart(){
 let total=0; $("#count").textContent=cart.length;
 $("#cartItems").innerHTML=cart.map((index,line)=>{const plan=plans[index];total+=plan.price;return '<div class="cart-line"><span><b>'+plan.operator+'</b> · '+plan.name+'<small>'+plan.term+'</small></span><strong>'+money(plan.price)+'</strong><button type="button" data-remove="'+line+'">Quitar</button></div>';}).join("")||"<p>Tu carrito está vacío.</p>";
 $("#total").textContent=money(total);
 document.querySelectorAll("[data-remove]").forEach(button=>button.addEventListener("click",()=>{cart.splice(Number(button.dataset.remove),1);drawCart();}));
}
function notify(message){$("#toast").textContent=message;$("#toast").style.display="block";window.setTimeout(()=>{$("#toast").style.display="none";},2200);}
document.querySelectorAll("[data-filter]").forEach(button=>button.addEventListener("click",()=>{activeFilter=button.dataset.filter;document.querySelectorAll("[data-filter]").forEach(item=>item.classList.toggle("active",item===button));renderPlans();}));
$("#search")?.addEventListener("input",renderPlans);
$("#cartOpen")?.addEventListener("click",()=>{$("#cart").classList.add("open");$("#shade").classList.add("show");});
const closeCart=()=>{$("#cart").classList.remove("open");$("#shade").classList.remove("show");};
$("#cartClose")?.addEventListener("click",closeCart); $("#shade")?.addEventListener("click",closeCart);
$("#checkout")?.addEventListener("click",()=>{
 if(!cart.length){notify("Agrega un paquete antes de continuar.");return;}
 const total=cart.reduce((sum,index)=>sum+plans[index].price,0);
 const lines=cart.map(index=>{const p=plans[index];return p.operator+" "+p.name+" ("+p.term+") — "+money(p.price);}).join("\n");
 const message="Hola, ONEX Mobile. Quiero solicitar estos paquetes eSIM:\n"+lines+"\nTotal estimado: "+money(total)+" MXN.\n¿Me pueden confirmar disponibilidad y los pasos de compra, por favor?";
 window.open("https://wa.me/526567095527?text="+encodeURIComponent(message),"_blank","noopener");
});
$("#mobileMenu")?.addEventListener("click",()=>$("#nav").classList.toggle("open"));
$("#year").textContent=new Date().getFullYear(); renderPlans(); drawCart();