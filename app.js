const PHONE="27636593136";
const industries=[
{name:"Mining",desc:"Mining-spec clothing, underground safety and site PPE.",products:[
["White mining-spec boilersuit","Workwear","White / unbleached","Men's, Women's, Unisex","Cotton workwear; reflective layout and mine specification must be confirmed."],
["Orange reflective mining overall","Workwear","Orange / silver","Men's, Women's, Unisex","High-visibility mining garment; confirm reflective configuration and site approval."],
["Navy two-piece mining conti suit","Workwear","Navy / lime / silver","Men's, Women's, Unisex","Two-piece shirt and trouser workwear for mining operations."],
["Mining cap-lamp helmet","Head protection","White / approved site colours","Unisex","Helmet and lamp-mount compatibility must be confirmed for the exact model."],
["Underground mining safety boots","Foot protection","Black","Men's, Women's","Select footwear to the mine's required toe, midsole and sole specification."]]},
{name:"Construction & Civil Engineering",desc:"High-visibility construction workwear and site protection.",products:[
["Orange reflective construction overall","Workwear","Orange / silver","Men's, Women's, Unisex","Full-body site garment with reflective detailing; verify required visibility class."],
["Lime two-piece construction conti suit","Workwear","Lime / navy / silver","Men's, Women's, Unisex","Two-piece high-visibility workwear for construction crews."],
["Construction hard hat","Head protection","White / yellow / blue","Unisex","Helmet type, harness and accessories subject to site requirements."],
["Concrete-handling protective gloves","Hand protection","Grey / blue","Unisex","Choose glove material and resistance for the concrete task."],
["Fall-arrest harness","Fall protection","Black / high-visibility accents","Unisex","Harness selection requires a task-specific fall-protection assessment."]]},
{name:"Cleaning & Janitorial",desc:"Practical uniforms and chemical-aware cleaning protection.",products:[
["Housekeeping tunic","Uniform","Royal blue / navy / white","Women's / Unisex","Professional tunic; fabric, fit and pocket options confirmed on request."],
["Two-piece cleaning uniform","Uniform","Navy / grey / green","Men's, Women's, Unisex","Shirt and trouser combination for cleaning teams."],
["Cleaning protective apron","Apron","White / navy / green","Unisex","Apron options for wet and general cleaning tasks."],
["Chemical-resistant cleaning gloves","Hand protection","Green / yellow","Unisex","Select glove material and breakthrough rating for the chemical used."],
["Non-slip cleaning footwear","Foot protection","Black / white","Men's, Women's","Footwear suitability depends on floor, liquid and slip-risk conditions."]]},
{name:"Welding & Metal Fabrication",desc:"Heat, sparks, eye and hand protection for fabrication work.",products:[
["Leather welding jacket","Protective clothing","Brown leather / navy","Men's, Women's, Unisex","Leather protection garment; verify relevant welding garment standard and class."],
["Flame-resistant welding overall","Workwear","Navy / charcoal","Men's, Women's, Unisex","FR claim and certification must be confirmed from garment documentation."],
["Leather welding apron","Apron","Brown leather","Unisex","Leather apron for specified welding tasks; confirm coverage and material."],
["Welding gloves","Hand protection","Brown leather","Unisex","Select glove type for process, heat exposure and dexterity."],
["Auto-darkening welding helmet","Eye & face protection","Black","Unisex","Confirm shade range, optical class and applicable standard before supply."]]},
{name:"Manufacturing & Factory Work",desc:"Industrial uniforms and task-specific factory PPE.",products:[
["Factory industrial coverall","Workwear","Navy / grey / royal blue","Men's, Women's, Unisex","One-piece workwear; confirm fabric weight, fit and fastening."],
["Two-piece factory uniform","Workwear","Navy / charcoal / grey","Men's, Women's, Unisex","Matching industrial shirt and trousers for production teams."],
["Cut-resistant handling gloves","Hand protection","Grey / black","Unisex","Cut level must be selected for the material and risk assessment."],
["Industrial safety shoes","Foot protection","Black","Men's, Women's","Confirm toe protection, slip resistance and anti-static needs."],
["Hearing protection earmuffs","Hearing protection","Black / hi-vis","Unisex","Attenuation rating must suit measured workplace noise exposure."]]},
{name:"Healthcare & Laboratory",desc:"Clinical uniforms, coats and hygiene protection.",products:[
["Medical scrub set","Uniform","Teal / blue / navy / pink","Men's, Women's, Unisex","Separate cuts and size charts where supplier options exist."],
["Nursing tunic and trousers","Uniform","White / teal / facility colours","Women's / Unisex","Healthcare uniform with practical pockets and fit options."],
["Laboratory coat","Protective clothing","White","Men's, Women's, Unisex","Lab coat fabric and closure selected for the laboratory task."],
["Disposable medical gloves","Hand protection","Blue / white","Unisex","Material, medical status and relevant standards must be confirmed."],
["Face shield and protective eyewear","Eye & face protection","Clear","Unisex","Select appropriate eye/face protection for the identified exposure."]]},
{name:"Food Production & Hospitality",desc:"Food-safe uniforms and hygienic kitchen clothing.",products:[
["Chef jacket","Uniform","White / black","Men's, Women's, Unisex","Chef jacket styles, fabric and sizes vary by supplier."],
["Chef trousers","Uniform","Black / checked","Men's, Women's, Unisex","Kitchen trousers with practical fit and movement."],
["Butcher / food-production coat","Protective clothing","White / blue","Men's, Women's, Unisex","Food production coat; confirm hygiene-zone requirements."],
["Food-service apron","Apron","White / black / navy","Unisex","Apron options for kitchen and service operations."],
["Non-slip kitchen shoes","Foot protection","Black / white","Men's, Women's","Select sole performance for wet or greasy floor conditions."]]},
{name:"Agriculture & Forestry",desc:"Farm, field, spray and forestry protective clothing.",products:[
["Agricultural field overall","Workwear","Khaki / olive / navy","Men's, Women's, Unisex","Durable field garment; fabric and fit options confirmed by supplier."],
["Chemical-spray protective suit","Chemical protection","White / approved colours","Men's, Women's, Unisex","Chemical suit selection must match chemical label and exposure assessment."],
["Forestry chainsaw protective trousers","Protective clothing","Orange / green","Men's, Women's","Chainsaw protection class and garment certification must be verified."],
["Agricultural gumboots","Foot protection","Green / black","Men's, Women's","Confirm material, height and protective toe requirement."],
["Wide-brim field hat","Head protection","Khaki / olive","Unisex","Sun-protection options and sizing subject to supplier range."]]},
{name:"Security & Facilities Management",desc:"Professional security uniforms and facilities workwear.",products:[
["Security uniform shirt","Uniform","Navy / white / black","Men's, Women's","Shirt cuts, insignia placement and colours subject to lawful client specification."],
["Security uniform trousers","Uniform","Navy / black","Men's, Women's","Matching uniform trousers with size and fit options."],
["Reflective security jacket","High visibility","Navy / lime / silver","Men's, Women's, Unisex","High-visibility jacket for roadside and outdoor duties."],
["Facilities maintenance overall","Workwear","Navy / grey","Men's, Women's, Unisex","General maintenance garment for facilities teams."],
["Weatherproof rain jacket","Weather protection","Navy / black","Men's, Women's, Unisex","Waterproof rating and seam construction to be confirmed."]]},
{name:"Transport & Logistics",desc:"Warehouse, driver and loading-bay PPE.",products:[
["Warehouse two-piece workwear","Workwear","Navy / grey","Men's, Women's, Unisex","Practical work shirt and trouser combination."],
["High-visibility driver jacket","High visibility","Orange / lime / silver","Men's, Women's, Unisex","Reflective outerwear for transport and roadside tasks."],
["Cargo work trousers","Workwear","Navy / charcoal","Men's, Women's","Utility pocket configuration and fit options."],
["Cold-storage insulated clothing","Cold protection","Navy / orange","Men's, Women's, Unisex","Insulation and temperature suitability confirmed per product."],
["Handling and grip gloves","Hand protection","Grey / black","Unisex","Select grip, abrasion and cut properties for cargo handling."]]},
{name:"Energy & Utilities",desc:"Electrical, utility and working-at-height protection.",products:[
["Arc-rated electrical coverall","Arc protection","Navy / orange","Men's, Women's, Unisex","Arc rating and garment system must be supported by test documentation."],
["Flame-resistant utility overall","Workwear","Navy / royal blue","Men's, Women's, Unisex","Verify flame-resistance standard and garment label before supply."],
["Insulating electrical gloves","Electrical protection","Natural rubber / approved","Unisex","Voltage class and test date must be confirmed from product records."],
["Electrical safety helmet","Head protection","White / orange","Unisex","Helmet electrical class and accessories must match work requirements."],
["Fall-protection equipment","Fall protection","Black / high-visibility","Unisex","System components and inspection requirements must be confirmed."]]},
{name:"Oil, Gas & Petrochemical",desc:"Flame, anti-static and chemical protection for process sites.",products:[
["Flame-resistant petrochemical coverall","Workwear","Navy / orange / red","Men's, Women's, Unisex","FR specification must be verified against the actual garment certificate."],
["Anti-static workwear set","Workwear","Navy / grey","Men's, Women's, Unisex","Anti-static performance and garment system documentation required."],
["Chemical-resistant protective suit","Chemical protection","White / yellow","Men's, Women's, Unisex","Confirm chemical permeation data for the specific chemical."],
["Chemical-resistant safety boots","Foot protection","Black","Men's, Women's","Boot material and resistance must match exposure assessment."],
["Gas detection equipment","Gas safety","Instrument-specific","Unisex","Only supplied to confirmed model, calibration and sensor specification."]]},
{name:"Automotive & Engineering",desc:"Mechanic uniforms and workshop protection.",products:[
["Mechanic two-piece uniform","Workwear","Navy / charcoal / black","Men's, Women's, Unisex","Workshop shirt and trouser set with practical pocket options."],
["Automotive overall","Workwear","Navy / grey","Men's, Women's, Unisex","One-piece workshop garment; confirm fabric and fit."],
["Oil-resistant workshop safety boots","Foot protection","Black","Men's, Women's","Sole and upper suitability confirmed for workshop conditions."],
["Mechanic grip gloves","Hand protection","Black / grey","Unisex","Select dexterity, abrasion and oil resistance for task."],
["Workshop eye protection","Eye protection","Clear / tinted","Unisex","Lens type and impact rating to be confirmed."]]},
{name:"Education & Public Facilities",desc:"School, campus and public-facility maintenance PPE.",products:[
["Maintenance overall","Workwear","Navy / royal blue","Men's, Women's, Unisex","General maintenance coverall with size and fit options."],
["Cleaning staff uniform","Uniform","Navy / grey / white","Men's, Women's, Unisex","Uniform range for institutional cleaning teams."],
["Laboratory coat","Protective clothing","White","Men's, Women's, Unisex","Lab coat styles and fabric options for education laboratories."],
["Groundskeeping safety boots","Foot protection","Black / brown","Men's, Women's","Footwear selection based on terrain and task risk."],
["Reflective maintenance vest","High visibility","Lime / orange","Men's, Women's, Unisex","Confirm garment class and reflective layout for site use."]]},
{name:"General Industry",desc:"Flexible workwear and core PPE for mixed workplaces.",products:[
["Industrial coverall","Workwear","Navy / grey / black","Men's, Women's, Unisex","General industrial coverall; confirm fabric, size and task suitability."],
["Two-piece workwear set","Workwear","Navy / charcoal / orange","Men's, Women's, Unisex","Separate shirt and trouser combination for daily operations."],
["Safety footwear","Foot protection","Black","Men's, Women's","Toe, midsole, sole and fit options vary by product."],
["Workplace safety gloves","Hand protection","Multiple","Unisex","Choose glove material and performance to suit task hazards."],
["Workplace eye protection","Eye protection","Clear / tinted","Unisex","Impact and optical properties must be verified for exact model."]]}
];
const state={basket:JSON.parse(localStorage.getItem("nls-basket")||"[]"),industry:""};
const el=id=>document.getElementById(id);
const safe=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const allProducts=industries.flatMap((ind,ii)=>ind.products.map((p,pi)=>({id:ii+"-"+pi,industry:ind.name,name:p[0],category:p[1],colours:p[2],fits:p[3],description:p[4]})));
const industryPhotos={
 "Mining":"https://tecolotito.elsiglodedurango.com.mx/i/2025/04/1310301.jpeg",
 "Construction & Civil Engineering":"https://static.wixstatic.com/media/7b3551_83a49aac1673491f84642f333c4fece1~mv2.jpg/v1/fit/w_980%2Ch_651%2Cq_90%2Cenc_avif%2Cquality_auto/7b3551_83a49aac1673491f84642f333c4fece1~mv2.jpg",
 "Cleaning & Janitorial":"https://bluecollarclean.com/assets/team-photo-BdUSFsbu.jpg",
 "Welding & Metal Fabrication":"https://us.pipglobal.com/images/PIP_Welder.JPG",
 "Manufacturing & Factory Work":"https://www.kuebler.eu/media/48/28/6c/1763136554/Mittel%20%28kuebler-iconiq-pro_1365%29.jpeg?ts=1763136554",
 "Healthcare & Laboratory":"https://s.alicdn.com/@sc04/kf/Heb56b5fc28284faabffd05d86c3acefcr/Charming-Customized-100-Cotton-Women-s-Medical-Lab-Coat-OEM-Nurse-Doctor-Uniforms-Fashion-Print-Scrubs-Plus-Hospital-Uniforms.jpg",
 "Food Production & Hospitality":"https://www.bp-online.com/media/00/84/2b/1759835479/restaurant-koechin-kochhose2.jpg?ts=1771248867",
 "Agriculture & Forestry":"https://www.hele.de/eShop/out/pictures/master/product/6/k23528301_06.jpg",
 "Security & Facilities Management":"https://shopping.c.yimg.jp/lib/craftworks/ms-j38-10.jpg",
 "Transport & Logistics":"https://www.huhtalalogistics.com/content/img/header/huhtala-logistics.jpg?mod=2021-04-30T10%3A06%3A09",
 "Energy & Utilities":"https://www.mitchellinstrument.com/media/catalog/product/cache/dd4850ad4231b6306bceadf38a0bbeed/f/l/flash-hood-kit_1_53.jpg",
 "Oil, Gas & Petrochemical":"https://cdn11.bigcommerce.com/s-eokud1lf5m/images/stencil/1280x1280/products/1401/10495/fr-coverall-flame-resistant-work-suit-oil-gas-petrochemical-worker__00264.1780604209.webp?c=1",
 "Automotive & Engineering":"https://www.autouniform.com/cdn/shop/files/hyundai_uniform_1074425d-c7c5-4680-a4ae-85832ca89277.jpg?v=1777108288&width=533",
 "Education & Public Facilities":"https://www.aramark.com/content/dam/aramark/en/about/services/facilities-services/b-i-resource-center/interactive-pages/The%20Hidden%20Costs%20of%20Managing%20Your%20Facilities%20In-House1.jpg",
 "General Industry":"https://crystalrbr.com/web/image/18584-a6b27ac3/ChatGPT%20Image%2013%20%D9%85%D8%A7%D9%8A%D9%88%202026%D8%8C%2009_39_13%20%D9%85.webp"
};
function renderIndustries(){el("industry-grid").innerHTML=industries.map((i,n)=>'<article class="industry-card" data-industry="'+safe(i.name)+'"><div class="industry-card-photo"><img src="'+industryPhotos[i.name]+'" alt="'+safe(i.name)+' industry workwear and PPE reference" loading="lazy" onerror="this.parentElement.style.display=&quot;none&quot;"></div><div class="industry-card-copy"><span class="num">INDUSTRY '+String(n+1).padStart(2,"0")+' <span class="arrow">↗</span></span><h3>'+safe(i.name)+'</h3><p>'+safe(i.desc)+'</p></div></article>').join("");document.querySelectorAll(".industry-card").forEach(c=>c.addEventListener("click",()=>{state.industry=c.dataset.industry;el("industry-filter").value=state.industry;renderProducts();el("catalogue").scrollIntoView({behavior:"smooth"});}));}
function setupSelects(){const opts=industries.map(i=>'<option>'+safe(i.name)+'</option>').join("");el("industry-filter").insertAdjacentHTML("beforeend",opts);el("corporate-industry").insertAdjacentHTML("beforeend",opts);}
function productPhoto(p){
 const industryTags={
  "Mining":"underground,mine,miner,orange,reflective,hardhat",
  "Construction & Civil Engineering":"construction,building,site,hardhat,hi-vis,orange,yellow",
  "Cleaning & Janitorial":"janitorial,cleaning,housekeeping,blue,uniform",
  "Welding & Metal Fabrication":"welding,fabrication,welder,leather,black,heat",
  "Manufacturing & Factory Work":"factory,manufacturing,industrial,navy,grey,workwear",
  "Healthcare & Laboratory":"healthcare,medical,nurse,laboratory,teal,white,scrubs",
  "Food Production & Hospitality":"chef,kitchen,hospitality,foodservice,white,black",
  "Agriculture & Forestry":"agriculture,farming,forestry,olive,khaki,fieldwork",
  "Security & Facilities Management":"security,guard,navy,black,reflective,uniform",
  "Transport & Logistics":"warehouse,logistics,transport,orange,hi-vis,loading",
  "Energy & Utilities":"electrician,utilities,electrical,arcflash,protective,red",
  "Oil, Gas & Petrochemical":"petrochemical,oilgas,refinery,blue,flameresistant",
  "Automotive & Engineering":"automotive,mechanic,workshop,blue,grey,engineering",
  "Education & Public Facilities":"school,maintenance,groundskeeping,grey,green,uniform",
  "General Industry":"industrial,workwear,worker,safety,navy,grey"
 };
 const itemTerms={
  "Head protection":"hardhat,safetyhelmet,headprotection",
  "Foot protection":"safetyboots,workboots,protectivefootwear",
  "Hand protection":"protectivegloves,workgloves",
  "Eye & face protection":"faceshield,safetyglasses,eyeprotection",
  "Eye protection":"safetyglasses,protectiveeyewear",
  "Fall protection":"safetyharness,fallarrest",
  "Chemical protection":"chemicalprotectivesuit,chemicalgloves",
  "Hearing protection":"earmuffs,hearingprotection",
  "Electrical protection":"insulatinggloves,electricalsafety",
  "Arc protection":"arcflashprotectiveclothing",
  "Gas safety":"gasdetector,gasmonitor",
  "Uniform":"uniform,workshirt,worktrousers",
  "Workwear":"coverall,workwear,boilersuit",
  "Protective clothing":"protectiveclothing,workwear",
  "Apron":"protectiveapron,workapron"
 };
 const productTerms=p.name.toLowerCase().split(/\\s+/).filter(w=>w.length>2&&!("with and for the two piece".split(" ").includes(w))).join(",");
 const colourTerms=(p.colours||"").toLowerCase().split(/\\s*\\/\\s*|,|\\s+/).filter(w=>w.length>2&&!["approved","colours","colour","multiple","instrument-specific"].includes(w)).join(",");
 const fitTerms=(p.fits||"").toLowerCase().includes("women")?"women,men,unisex": "unisex,workwear";
 const terms=[industryTags[p.industry]||"industrial,safety,workwear",itemTerms[p.category]||"protectiveequipment",productTerms,colourTerms,fitTerms].filter(Boolean).join(",");
 const parts=p.id.split("-").map(Number);
 const lock=7200+(parts[0]||0)*100+(parts[1]||0)+1;
 return "https://loremflickr.com/900/720/"+encodeURIComponent(terms).replace(/%2C/g,",")+"?lock="+lock;
}
function renderProducts(){const q=el("product-search").value.toLowerCase().trim(),ind=el("industry-filter").value,fit=el("fit-filter").value;let list=allProducts.filter(p=>(!ind||p.industry===ind)&&(!fit||p.fits.includes(fit)||p.fits.includes("Unisex"))&&(!q||(p.name+" "+p.industry+" "+p.description+" "+p.category).toLowerCase().includes(q)));el("catalogue-label").textContent=(ind||"All industry products")+" • "+list.length+" catalogue items";el("product-grid").innerHTML=list.map(p=>'<article class="product-card"><div class="product-photo"><img src="'+productPhoto(p)+'" alt="Representative workplace photograph for '+safe(p.industry)+'" loading="lazy" onerror="this.style.display=&quot;none&quot;;this.nextElementSibling.style.display=&quot;flex&quot;"><span class="industry-tag">'+safe(p.industry)+'</span><div class="photo-pending" style="display:none"><b>IMAGE UNAVAILABLE</b><span>Contact us for product photos</span></div><span class="photo-caption">Reference product image • confirm exact model</span></div><div class="product-info"><div class="product-meta">'+safe(p.category)+'</div><h3>'+safe(p.name)+'</h3><p>'+safe(p.description)+'</p><div class="product-spec"><span>'+safe(p.colours)+'</span><span>'+safe(p.fits)+'</span></div><div class="product-controls"><select id="fit-'+p.id+'" aria-label="Fit"><option value="">Fit / gender</option>'+p.fits.split(", ").map(x=>'<option>'+safe(x)+'</option>').join("")+'</select><select id="colour-'+p.id+'" aria-label="Colour"><option value="">Preferred colour</option>'+p.colours.split(" / ").map(x=>'<option>'+safe(x)+'</option>').join("")+'</select><input id="size-'+p.id+'" placeholder="Size / breakdown" aria-label="Size or size breakdown"><input id="qty-'+p.id+'" type="number" min="1" max="10000" value="1" aria-label="Quantity"><button data-add="'+p.id+'">＋ Add to quotation</button></div></div></article>').join("")||'<div class="no-results">No matching products. Try another search or industry.</div>';document.querySelectorAll("[data-add]").forEach(b=>b.addEventListener("click",()=>addToBasket(b.dataset.add)));}
function persist(){localStorage.setItem("nls-basket",JSON.stringify(state.basket));}
function addToBasket(id){const p=allProducts.find(x=>x.id===id);const item={id:p.id,name:p.name,industry:p.industry,fit:el("fit-"+id).value||"To be confirmed",colour:el("colour-"+id).value||"To be confirmed",size:el("size-"+id).value||"To be confirmed",qty:Math.max(1,Number(el("qty-"+id).value)||1)};const existing=state.basket.find(x=>x.id===id&&x.fit===item.fit&&x.colour===item.colour&&x.size===item.size);if(existing)existing.qty+=item.qty;else state.basket.push(item);persist();renderBasket();const b=document.querySelector('[data-add="'+id+'"]');b.textContent="Added ✓";setTimeout(()=>b.textContent="＋ Add to quotation",1100);}
function removeItem(index){state.basket.splice(index,1);persist();renderBasket();}
function renderBasket(){el("basket-count").textContent=state.basket.reduce((n,x)=>n+x.qty,0)+" ITEMS";el("basket-items").innerHTML=state.basket.length?state.basket.map((x,i)=>'<div class="basket-item"><div><b>'+safe(x.name)+'</b><small>'+safe(x.industry)+' • '+safe(x.colour)+' • '+safe(x.fit)+' • Size: '+safe(x.size)+' • Qty: '+x.qty+'</small></div><button type="button" data-remove="'+i+'">Remove</button></div>').join(""):'<div class="empty-basket">Your quotation list is empty.<br><a href="#catalogue">Browse the catalogue →</a></div>';document.querySelectorAll("[data-remove]").forEach(b=>b.addEventListener("click",()=>removeItem(Number(b.dataset.remove))));}
function formToObject(form){return Object.fromEntries(new FormData(form).entries());}
function openWhatsApp(message){window.open("https://wa.me/"+PHONE+"?text="+encodeURIComponent(message),"_blank","noopener,noreferrer");}
el("quote-form").addEventListener("submit",e=>{e.preventDefault();if(!state.basket.length){alert("Please add at least one product to your quotation list.");return;}const f=formToObject(e.currentTarget);const lines=state.basket.map((x,i)=>(i+1)+". "+x.name+" | "+x.industry+" | "+x.colour+" | "+x.fit+" | Size: "+x.size+" | Qty: "+x.qty).join("\n");openWhatsApp("NQOBILE LUSITO SERVICES - QUOTATION REQUEST\n\nCustomer: "+f.name+"\nCompany: "+(f.company||"Individual") +"\nPhone: "+f.phone+"\nEmail: "+(f.email||"Not supplied")+"\nDelivery: "+(f.location||"To be confirmed")+"\n\nPRODUCT REQUIREMENTS\n"+lines+"\n\nAdditional requirements: "+(f.notes||"None") +"\n\nPlease confirm exact models, supplier availability, specifications, pricing and delivery. This is a quotation enquiry, not an order confirmation.");});
el("laundry-service").addEventListener("change",()=>{const s=el("laundry-service").value;const options=s==="Duvets"||s==="Blankets"?["Single","Double","Queen","King"]:s==="Everyday laundry"?["Small","Medium","Large","Extra Large"]:["Small","Medium","Large","To be discussed"];el("laundry-size").innerHTML='<option value="">Choose size</option>'+options.map(x=>'<option>'+x+'</option>').join("");});
el("laundry-form").addEventListener("submit",e=>{e.preventDefault();const f=formToObject(e.currentTarget);openWhatsApp("NQOBILE LUSITO SERVICES - LAUNDRY BOOKING ENQUIRY\nName: "+f.name+"\nPhone: "+f.phone+"\nService: "+f.service+"\nSize: "+f.size+"\nQuantity: "+f.quantity+"\nCollection: "+f.collection+"\nLocation: "+(f.location||"To be confirmed")+"\nInstructions: "+(f.notes||"None")+"\nPlease confirm availability, turnaround and any additional charges. This is an enquiry, not a confirmed booking.");});
el("corporate-form").addEventListener("submit",e=>{e.preventDefault();const f=formToObject(e.currentTarget);openWhatsApp("NQOBILE LUSITO SERVICES - CORPORATE / PROCUREMENT ENQUIRY\nCompany: "+f.company+"\nContact: "+f.contact+"\nEmail: "+(f.email||"Not supplied")+"\nPhone: "+f.phone+"\nIndustry: "+f.industry+"\nRequired date: "+(f.date||"To be discussed")+"\nRequirements: "+f.requirements+"\nDelivery: "+f.location);});
el("product-search").addEventListener("input",renderProducts);el("industry-filter").addEventListener("change",()=>{state.industry=el("industry-filter").value;renderProducts();});el("fit-filter").addEventListener("change",renderProducts);
el("menu-toggle").addEventListener("click",()=>{const nav=el("nav"),open=nav.classList.toggle("open");el("menu-toggle").setAttribute("aria-expanded",String(open));});document.querySelectorAll("#nav a").forEach(a=>a.addEventListener("click",()=>{el("nav").classList.remove("open");el("menu-toggle").setAttribute("aria-expanded","false");}));
el("year").textContent=new Date().getFullYear();renderIndustries();setupSelects();renderProducts();renderBasket();
