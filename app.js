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
function renderIndustries(){el("industry-grid").innerHTML=industries.map((i,n)=>'<article class="industry-card" data-industry="'+safe(i.name)+'"><span class="num">INDUSTRY '+String(n+1).padStart(2,"0")+' <span class="arrow">↗</span></span><h3>'+safe(i.name)+'</h3><p>'+safe(i.desc)+'</p></article>').join("");document.querySelectorAll(".industry-card").forEach(c=>c.addEventListener("click",()=>{state.industry=c.dataset.industry;el("industry-filter").value=state.industry;renderProducts();el("catalogue").scrollIntoView({behavior:"smooth"});}));}
function setupSelects(){const opts=industries.map(i=>'<option>'+safe(i.name)+'</option>').join("");el("industry-filter").insertAdjacentHTML("beforeend",opts);el("corporate-industry").insertAdjacentHTML("beforeend",opts);}
function productPhoto(p){
 const industryPhotos={
  "Mining":"https://caracol.com.co/resizer/v2/RMIMBEOOWREGVBU227RU6HXPKM.png?auth=82f767c461a45a0b79487800b145532fba252dd92bb7f5866ad4ce65481adfb0",
  "Construction & Civil Engineering":"https://www.hakcs.cz/uploads/editor/files/1112715%20220521_3M_0177_2_rgb-scaled.jpg",
  "Cleaning & Janitorial":"https://storage.googleapis.com/a1aa/image/6219609f-9fde-467b-1eeb-d1fb772a3539.jpg",
  "Welding & Metal Fabrication":"https://media.s-bol.com/gKMYn08pN5Br/XW6R78/550x572.jpg",
  "Manufacturing & Factory Work":"https://ferreteriavca.cl/cdn/shop/files/banner_seguridad_industrial.png?v=1781283214&width=1254",
  "Healthcare & Laboratory":"https://cdn11.bigcommerce.com/s-sb8f5ei7ew/images/stencil/original/y/medical%20grade%20ppe__08760.original.jpg",
  "Food Production & Hospitality":"https://http2.mlstatic.com/D_NQ_NP_851469-MLB52484473340_112022-W.jpg",
  "Agriculture & Forestry":"https://i.ebayimg.com/images/g/urgAAOSwCP9lI63f/s-l1600.jpg",
  "Security & Facilities Management":"https://image.rakuten.co.jp/craft-works/cabinet/10960942/11070500/ms-b22-2024-1.jpg",
  "Transport & Logistics":"https://cdn11.bigcommerce.com/s-eokud1lf5m/images/stencil/1280x1280/products/1093/10891/worker-wearing-orange-insulated-cold-weather-coveralls-handling-products-and-pallet-rack__23421.1783024556.webp?c=1",
  "Energy & Utilities":"https://industrialsafety.com/media/catalog/product/cache/99dc5e1dc90eb9727970ba1a904a05a5/n/s/nsa-en12ktntnb01.png",
  "Oil, Gas & Petrochemical":"https://sp-ao.shortpixel.ai/client/to_auto%2Cq_lossy%2Cret_img%2Cw_500%2Ch_500/https%3A/www.hazchemsafety.com/wp-content/uploads/2021/04/Petrochemical-Operator-PPE-Kit-500x500.jpg",
  "Automotive & Engineering":"https://dudu.lt/cdn/shop/collections/ne-iliustracija-turi-b-ti-kaip-nuotraukos-itin-ultra-realisti-ka-lyg-profesionaliai-padaryta-pasmabdziu-fotografus-ir-atliekant-rrwalia-fotosesija-sios-kategorijos-r-b-iliusatravimui.png?v=1772097342",
  "Education & Public Facilities":"https://www.thefinethreads.com/images/product/worker-uniforms4.jpg",
  "General Industry":"https://vesotsupply.com/cdn/shop/files/ppe-safety.png?v=1777343551&width=832"
 };
 return industryPhotos[p.industry]||industryPhotos["General Industry"];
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
