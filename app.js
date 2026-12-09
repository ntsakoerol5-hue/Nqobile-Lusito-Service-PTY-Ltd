const PHONE="27636593136";
const industries=[
{name:"Mining",desc:"Mining-spec clothing, underground safety and site PPE.",products:[
["Dromex D59 SASOL mining boilersuit","Workwear","White / Orange / Yellow","Men's, Women's, Unisex","100% cotton mining boilersuit with reflective detailing; confirm exact colour, specification and available size with supplier."],
["Orange reflective mining overall","Workwear","Orange / silver","Men's, Women's, Unisex","High-visibility mining garment; confirm reflective configuration and site approval."],
["Dromex two-tone poly-cotton conti suit","Workwear","Navy Blue / Grey / Olive Green / Khaki","Men's, Women's, Unisex","Two-piece poly-cotton workwear set with utility pockets; confirm available colour and size."],
["Mining cap-lamp helmet","Head protection","White / approved site colours","Unisex","Helmet and lamp-mount compatibility must be confirmed for the exact model."],
["Dromex Boxer STC safety boots","Foot protection","Black","Men's, Women's","Black steel-toe safety boots with slip-resistant, oil-resistant outsole; confirm exact size and specification."]]},
{name:"Construction & Civil Engineering",desc:"High-visibility construction workwear and site protection.",products:[
["Dromex PRSRUB reflective two-piece rainsuit","Weather protection","Lime / Orange / Navy Blue","Men's, Women's, Unisex","Water-resistant two-piece rainsuit with reflective tape; confirm selected colour, size and weather rating."],
["Dromex Maximus poly-cotton conti suit","Workwear","Red / Navy Blue / Royal Blue / Emerald Green","Men's, Women's, Unisex","80/20 poly-cotton two-piece suit with utility pockets; confirm available colour and size."],
["Construction hard hat","Head protection","White / yellow / blue","Unisex","Helmet type, harness and accessories subject to site requirements."],
["Dromex 55M-Y seamless Cut5 gloves","Hand protection","Yellow","Unisex","Seamless cut-resistant gloves; confirm the required cut level against the task risk assessment."],
["Fall-arrest harness","Fall protection","Black / high-visibility accents","Unisex","Harness selection requires a task-specific fall-protection assessment."]]},
{name:"Cleaning & Janitorial",desc:"Practical uniforms and chemical-aware cleaning protection.",products:[
["Dromex DW-8020 poly-cotton dust coat","Uniform","Royal Blue / Navy Blue / White","Men's, Women's, Unisex","Poly-cotton coat with concealed press-stud closure and practical pockets; confirm colours and fit."],
["Dromex DW-J54-J Execufit conti jacket","Uniform","Black / Emerald Green / Grey / Navy Blue / Orange / Royal Blue","Men's, Women's, Unisex","Poly-cotton work jacket for cleaning and facilities teams; matching trousers can be quoted separately."],
["Cleaning protective apron","Apron","White / navy / green","Unisex","Apron options for wet and general cleaning tasks."],
["Dromex 0742 nitrile-coated safety-cuff gloves","Hand protection","Navy Blue","Unisex","Nitrile-coated safety-cuff gloves; verify chemical compatibility for the actual chemical and exposure."],
["Dromex Ulteco STC safety shoe","Foot protection","Black","Men's, Women's","Protective safety shoe; verify toe protection, outsole and slip resistance for the work area."]]},
{name:"Welding & Metal Fabrication",desc:"Heat, sparks, eye and hand protection for fabrication work.",products:[
["Leather welding jacket","Protective clothing","Brown leather / navy","Men's, Women's, Unisex","Leather protection garment; verify relevant welding garment standard and class."],
["Dromex D59 flame-retardant reflective overall","Workwear","Fern Green","Men's, Women's, Unisex","Flame-retardant reflective workwear; obtain the exact garment certificate and confirm task suitability."],
["Dromex S-H35 aluminated leather welding gloves","Hand protection","Silver / Orange","Unisex","Aluminated leather heat-protection gloves; confirm welding process and exposure rating."],
["Dromex DG-GOAT premium goatskin welding gloves","Hand protection","Grey","Unisex","Premium goatskin leather gloves designed for TIG welding and driver-style handling."],
["Dromex DV-GW5 welding goggles","Eye & face protection","Red & Black","Unisex","Welding goggles; confirm lens shade and suitability for the specific welding process."]]},
{name:"Manufacturing & Factory Work",desc:"Industrial uniforms and task-specific factory PPE.",products:[
["Dromex DW-6535 poly-cotton Execufit conti suit","Workwear","Olive Green","Men's, Women's, Unisex","Poly-cotton two-piece workwear suit; confirm size, fit and available colour options."],
["Dromex DW-J54-ANG mining-spec reflective conti suit","Workwear","Royal Blue / Yellow reflective tape","Men's, Women's, Unisex","Mining-spec reflective two-piece workwear; confirm the site's required colour and reflective layout."],
["Cut-resistant handling gloves","Hand protection","Grey / black","Unisex","Cut level must be selected for the material and risk assessment."],
["Industrial safety shoes","Foot protection","Black","Men's, Women's","Confirm toe protection, slip resistance and anti-static needs."],
["Hearing protection earmuffs","Hearing protection","Black / hi-vis","Unisex","Attenuation rating must suit measured workplace noise exposure."]]},
{name:"Healthcare & Laboratory",desc:"Clinical uniforms, coats and hygiene protection.",products:[
["Medical scrub set","Uniform","Teal / blue / navy / pink","Men's, Women's, Unisex","Separate cuts and size charts where supplier options exist."],
["Nursing tunic and trousers","Uniform","White / teal / facility colours","Women's / Unisex","Healthcare uniform with practical pockets and fit options."],
["Healthease non-woven lab coat","Protective clothing","White","Men's, Women's, Unisex","Lab coat fabric and closure selected for the laboratory task."],
["Disposable medical gloves","Hand protection","Blue / white","Unisex","Material, medical status and relevant standards must be confirmed."],
["Dromex DV-026C-AF EuroSpec safety spectacles","Eye & face protection","Clear","Unisex","Select appropriate eye/face protection for the identified exposure."]]},
{name:"Food Production & Hospitality",desc:"Food-safe uniforms and hygienic kitchen clothing.",products:[
["Chef jacket","Uniform","White / black","Men's, Women's, Unisex","Chef jacket styles, fabric and sizes vary by supplier."],
["Chef trousers","Uniform","Black / checked","Men's, Women's, Unisex","Kitchen trousers with practical fit and movement."],
["Dromex HACCP poly-cotton food-production jacket","Protective clothing","White / blue","Men's, Women's, Unisex","Food production coat; confirm hygiene-zone requirements."],
["Food-service apron","Apron","White / black / navy","Unisex","Apron options for kitchen and service operations."],
["Dromex Mighty Nite food-processing gumboots","Foot protection","Black / white","Men's, Women's","Select sole performance for wet or greasy floor conditions."]]},
{name:"Agriculture & Forestry",desc:"Farm, field, spray and forestry protective clothing.",products:[
["Dromex Agrimac oilskin bib pants","Workwear","Khaki / olive / navy","Men's, Women's, Unisex","Durable field garment; fabric and fit options confirmed by supplier."],
["Dromex PromaxC4000 chemical protective coverall","Chemical protection","White / approved colours","Men's, Women's, Unisex","Chemical suit selection must match chemical label and exposure assessment."],
["Forestry chainsaw protective trousers","Protective clothing","Orange / green","Men's, Women's","Chainsaw protection class and garment certification must be verified."],
["Agricultural gumboots","Foot protection","Green / black","Men's, Women's","Confirm material, height and protective toe requirement."],
["Wide-brim field hat","Head protection","Khaki / olive","Unisex","Sun-protection options and sizing subject to supplier range."]]},
{name:"Security & Facilities Management",desc:"Professional security uniforms and facilities workwear.",products:[
["Dromex Horizon corporate work shirt","Uniform","Navy / white / black","Men's, Women's","Shirt cuts, insignia placement and colours subject to lawful client specification."],
["Security uniform trousers","Uniform","Navy / black","Men's, Women's","Matching uniform trousers with size and fit options."],
["Dromex SA14-NS two-tone high-visibility vest","High visibility","Orange / Yellow","Men's, Women's, Unisex","Two-tone sleeveless reflective vest; confirm garment class and suitability for the security assignment."],
["Dromex acid-resistant reflective utility workwear","Workwear","Navy / grey","Men's, Women's, Unisex","General maintenance garment for facilities teams."],
["Dromex Storm Lite windbreaker","Weather protection","Navy / black","Men's, Women's, Unisex","Waterproof rating and seam construction to be confirmed."]]},
{name:"Transport & Logistics",desc:"Warehouse, driver and loading-bay PPE.",products:[
["Dromex Horizon two-tone safari work shirt","Workwear","Olive Green / Khaki","Men's, Women's, Unisex","Two-tone work shirt; confirm size and colour availability with supplier."],
["Dromex DW-HVLS reflective vented shirt","High visibility","Navy Blue / Orange & Navy Blue / Yellow & Navy Blue","Men's, Women's, Unisex","Cotton reflective operational shirt with vented back yoke and reflective tape."],
["Cargo work trousers","Workwear","Navy / charcoal","Men's, Women's","Utility pocket configuration and fit options."],
["Cold-storage insulated clothing","Cold protection","Navy / orange","Men's, Women's, Unisex","Insulation and temperature suitability confirmed per product."],
["Dromex Oil-Tech Dura Grip gloves","Hand protection","Grey / black","Unisex","Select grip, abrasion and cut properties for cargo handling."]]},
{name:"Energy & Utilities",desc:"Electrical, utility and working-at-height protection.",products:[
["Dromex 9.6 CAL arc-flash long-sleeve shirt","Arc protection","Sky Blue","Men's, Women's, Unisex","Arc-rated shirt; select protection level from the site arc-flash assessment and product certificate."],
["Flame-resistant utility overall","Workwear","Navy / royal blue","Men's, Women's, Unisex","Verify flame-resistance standard and garment label before supply."],
["Dromex 51 CAL arc-flash leather gloves","Electrical protection","Beige","Unisex","Arc-rated leather gloves; verify rating, size and inspection requirements before use."],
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
["Dromex Nobuhle ladies STC safety boots","Foot protection","Black","Men's, Women's","Sole and upper suitability confirmed for workshop conditions."],
["Dromex DG-MIG-F6 Cut Level F impact gloves","Hand protection","Black / grey","Unisex","Select dexterity, abrasion and oil resistance for task."],
["Dromex Focus anti-scratch safety spectacles","Eye protection","Blue frame / Clear lens","Unisex","Anti-scratch and anti-fog safety eyewear; verify exact lens variant and impact specification."]]},
{name:"Education & Public Facilities",desc:"School, campus and public-facility maintenance PPE.",products:[
["Maintenance overall","Workwear","Navy / royal blue","Men's, Women's, Unisex","General maintenance coverall with size and fit options."],
["Cleaning staff uniform","Uniform","Navy / grey / white","Men's, Women's, Unisex","Uniform range for institutional cleaning teams."],
["Laboratory coat","Protective clothing","White","Men's, Women's, Unisex","Lab coat styles and fabric options for education laboratories."],
["Groundskeeping safety boots","Foot protection","Black / brown","Men's, Women's","Footwear selection based on terrain and task risk."],
["Dromex SA14-NS two-tone high-visibility vest","High visibility","Lime / orange","Men's, Women's, Unisex","Confirm garment class and reflective layout for site use."]]},
{name:"General Industry",desc:"Flexible workwear and core PPE for mixed workplaces.",products:[
["Industrial coverall","Workwear","Navy / grey / black","Men's, Women's, Unisex","General industrial coverall; confirm fabric, size and task suitability."],
["Two-piece workwear set","Workwear","Navy / charcoal / orange","Men's, Women's, Unisex","Separate shirt and trouser combination for daily operations."],
["Safety footwear","Foot protection","Black","Men's, Women's","Toe, midsole, sole and fit options vary by product."],
["Dromex 0722 nitrile-coated knitted-wrist gloves","Hand protection","Multiple","Unisex","Choose glove material and performance to suit task hazards."],
["Dromex DV-326B-AF anti-fog safety goggles","Eye protection","Clear / Grey","Unisex","Anti-fog protective goggles; verify impact rating and ventilation type for the task."]]}
];
const state={basket:JSON.parse(localStorage.getItem("nls-basket")||"[]"),industry:""};
const el=id=>document.getElementById(id);
const safe=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const allProducts=industries.flatMap((ind,ii)=>ind.products.map((p,pi)=>({id:ii+"-"+pi,industry:ind.name,name:p[0],category:p[1],colours:p[2],fits:p[3],description:p[4]})));
const industryPhotos={
 "Mining":"https://apps.digitaldistrict.co.za/EH/product-images/EH070M.jpg?tr=w-480",
 "Construction & Civil Engineering":"https://apps.digitaldistrict.co.za/EH/product-images/EH0420.jpg?tr=w-480",
 "Cleaning & Janitorial":"https://apps.digitaldistrict.co.za/EH/product-images/EH05B1%20Royal%20Blue.jpg?tr=w-480",
 "Welding & Metal Fabrication":"https://apps.digitaldistrict.co.za/EH/product-images/EH203P.jpg?tr=w-480",
 "Manufacturing & Factory Work":"https://apps.digitaldistrict.co.za/EH/product-images/EH200O.jpg?tr=w-480",
 "Healthcare & Laboratory":"https://apps.digitaldistrict.co.za/neomedic-tst/scripts/uploads/Surgeon%20Cap%20.png",
 "Food Production & Hospitality":"https://apps.digitaldistrict.co.za/EH/product-images/EH2027.jpg?tr=w-480",
 "Agriculture & Forestry":"https://apps.digitaldistrict.co.za/EH/product-images/EH390A.jpg?tr=w-480",
 "Security & Facilities Management":"https://apps.digitaldistrict.co.za/EH/product-images/EH04DC%20Navy%20Blue.jpg?tr=w-480",
 "Transport & Logistics":"https://apps.digitaldistrict.co.za/EH/product-images/EH0407%20Navy.jpg?tr=w-480",
 "Energy & Utilities":"https://apps.digitaldistrict.co.za/EH/product-images/EH3143.jpg?tr=w-480",
 "Oil, Gas & Petrochemical":"https://apps.digitaldistrict.co.za/EH/product-images/EH200O.jpg?tr=w-480",
 "Automotive & Engineering":"https://apps.digitaldistrict.co.za/EH/product-images/EH200K.jpg?tr=w-480",
 "Education & Public Facilities":"https://apps.digitaldistrict.co.za/EH/product-images/EH3603.jpg?tr=w-480",
 "General Industry":"https://apps.digitaldistrict.co.za/EH/product-images/EH020G.jpg?tr=w-480"
};
function renderIndustries(){el("industry-grid").innerHTML=industries.map((i,n)=>'<article class="industry-card" data-industry="'+safe(i.name)+'"><div class="industry-card-photo"><img src="'+industryPhotos[i.name]+'" alt="'+safe(i.name)+' supplier PPE product reference" loading="lazy" onerror="this.parentElement.style.display=&quot;none&quot;"><span class="industry-photo-credit">Eezi Health product reference</span></div><div class="industry-card-copy"><span class="num">INDUSTRY '+String(n+1).padStart(2,"0")+' <span class="arrow">↗</span></span><h3>'+safe(i.name)+'</h3><p>'+safe(i.desc)+'</p></div></article>').join("");document.querySelectorAll(".industry-card").forEach(c=>c.addEventListener("click",()=>{state.industry=c.dataset.industry;el("industry-filter").value=state.industry;renderProducts();el("catalogue").scrollIntoView({behavior:"smooth"});}));}
function setupSelects(){const opts=industries.map(i=>'<option>'+safe(i.name)+'</option>').join("");el("industry-filter").insertAdjacentHTML("beforeend",opts);el("corporate-industry").insertAdjacentHTML("beforeend",opts);}
// Supplier product photographs are used only where the pictured item matches the catalogue product.
const productImages={
 "0-0":"https://apps.digitaldistrict.co.za/EH/product-images/EH070K%20white.jpg?tr=w-480",
 "0-2":"https://apps.digitaldistrict.co.za/EH/product-images/EH3454%20Navy%20Blue%20Grey.jpg?tr=w-480",
 "0-3":"https://apps.digitaldistrict.co.za/EH/product-images/EH1111.jpg?tr=w-480",
 "0-4":"https://apps.digitaldistrict.co.za/EH/product-images/EH020D.jpg?tr=w-480",
 "1-0":"https://apps.digitaldistrict.co.za/EH/product-images/EH1536%20Lime%20green.jpg?tr=w-480",
 "1-1":"https://apps.digitaldistrict.co.za/EH/product-images/EH0135%20Red.jpg?tr=w-480",
 "1-3":"https://apps.digitaldistrict.co.za/EH/product-images/EH2007.jpg?tr=w-480",
 "2-0":"https://apps.digitaldistrict.co.za/EH/product-images/EH05B1%20Royal%20Blue.jpg?tr=w-480",
 "2-1":"https://apps.digitaldistrict.co.za/EH/product-images/EH3411%20Black.jpg?tr=w-480",
 "2-3":"https://apps.digitaldistrict.co.za/EH/product-images/EH2038.jpg?tr=w-480",
 "2-4":"https://apps.digitaldistrict.co.za/EH/product-images/EH0240.jpg?tr=w-480",
 "3-1":"https://apps.digitaldistrict.co.za/EH/product-images/EH01D6.jpg?tr=w-480",
 "3-2":"https://apps.digitaldistrict.co.za/EH/product-images/EH2039.jpg?tr=w-480",
 "3-3":"https://apps.digitaldistrict.co.za/EH/product-images/EH1217.jpg?tr=w-480",
 "3-4":"https://apps.digitaldistrict.co.za/EH/product-images/EH1210.jpg?tr=w-480",
 "4-0":"https://apps.digitaldistrict.co.za/EH/product-images/EH010K%20Olive%20Green.jpg?tr=w-480",
 "4-1":"https://apps.digitaldistrict.co.za/EH/product-images/EH34S3%20Royal%20Blue.jpg?tr=w-480",
 "4-2":"https://apps.digitaldistrict.co.za/EH/product-images/EH2014.jpg?tr=w-480",
 "4-3":"https://apps.digitaldistrict.co.za/EH/product-images/EH0254.jpg?tr=w-480",
 "5-2":"https://apps.digitaldistrict.co.za/neomedic-tst/scripts/uploads/Non%20Sterile%20Lab%20Coat.png",
 "5-4":"https://apps.digitaldistrict.co.za/EH/product-images/EH14A6.jpg?tr=w-480",
 "6-2":"https://apps.digitaldistrict.co.za/EH/product-images/EH3416%20Navy%20Blue.jpg?tr=w-480",
 "6-4":"https://apps.digitaldistrict.co.za/EH/product-images/EH3905.jpg?tr=w-480",
 "7-0":"https://apps.digitaldistrict.co.za/EH/product-images/EH1517.jpg?tr=w-480",
 "7-1":"https://apps.digitaldistrict.co.za/EH/product-images/EH1001.jpg?tr=w-480",
 "7-3":"https://apps.digitaldistrict.co.za/EH/product-images/EH3920.jpg?tr=w-480",
 "8-0":"https://apps.digitaldistrict.co.za/EH/product-images/EH191K.jpg?tr=w-480",
 "8-3":"https://apps.digitaldistrict.co.za/EH/product-images/EH0608.jpg?tr=w-480",
 "8-4":"https://apps.digitaldistrict.co.za/EH/product-images/EH0411%20Black.jpg?tr=w-480",
 "9-0":"https://apps.digitaldistrict.co.za/EH/product-images/EH191N%20Olive%20Green%20Khaki.jpg?tr=w-480",
 "9-1":"https://apps.digitaldistrict.co.za/EH/product-images/EH385H%20Navy%20Blue.jpg?tr=w-480",
 "9-3":"https://apps.digitaldistrict.co.za/EH/product-images/EH1516.jpg?tr=w-480",
 "9-4":"https://apps.digitaldistrict.co.za/EH/product-images/EH2026.jpg?tr=w-480",
 "10-0":"https://apps.digitaldistrict.co.za/EH/product-images/EH3142.jpg?tr=w-480",
 "10-2":"https://apps.digitaldistrict.co.za/EH/product-images/EH4320.jpg?tr=w-480",
 "12-2":"https://apps.digitaldistrict.co.za/EH/product-images/EH0255.jpg?tr=w-480",
 "12-4":"https://apps.digitaldistrict.co.za/EH/product-images/EH1407%20Blue.jpg?tr=w-480",
 "13-2":"https://apps.digitaldistrict.co.za/neomedic-tst/scripts/uploads/Non%20Woven%20Surgeons%20Gown.png",
 "14-3":"https://apps.digitaldistrict.co.za/EH/product-images/EH2037.jpg?tr=w-480",
 "14-4":"https://apps.digitaldistrict.co.za/EH/product-images/EH14AA%20Clear.jpg?tr=w-480"
};
function productHasSupplierPhoto(p){return Boolean(productImages[p.id]);}
function illustrationColour(p){
 const s=p.colours.toLowerCase();
 if(s.includes("orange"))return "#f07824";
 if(s.includes("yellow")||s.includes("lime"))return "#c8ed39";
 if(s.includes("green")||s.includes("khaki"))return "#477b50";
 if(s.includes("red"))return "#c43c39";
 if(s.includes("royal blue"))return "#245ab4";
 if(s.includes("navy")||s.includes("blue"))return "#23466e";
 if(s.includes("white")||s.includes("clear"))return "#e9eef2";
 if(s.includes("brown")||s.includes("leather"))return "#98623d";
 if(s.includes("grey")||s.includes("gray"))return "#89939d";
 if(s.includes("black"))return "#303943";
 if(s.includes("teal"))return "#218c91";
 if(s.includes("pink"))return "#d67ca4";
 return "#72869b";
}
function productIllustration(p){
 const colour=illustrationColour(p), dark="#1c2a3b", light="#ffffff";
 const name=(p.name+" "+p.category).toLowerCase();
 let shape="";
 if(/boot|shoe|footwear|gumboot|sneaker/.test(name)){
  shape='<path d="M105 90h42v72l34 28h63q15 0 15 15v15H86q-10-6-5-20l24-39z" fill="'+colour+'" stroke="'+dark+'" stroke-width="5"/><path d="M83 207h176v16H87q-12-4-4-16z" fill="'+dark+'"/><path d="M120 112h25m-25 15h25m-25 15h25" stroke="'+light+'" stroke-width="5" stroke-linecap="round"/>';
 }else if(/helmet|hard hat|cap-lamp|head protection/.test(name)){
  shape='<path d="M65 151a95 95 0 0 1 190 0v14H65z" fill="'+colour+'" stroke="'+dark+'" stroke-width="5"/><path d="M50 160h220v20H50z" rx="10" fill="'+colour+'" stroke="'+dark+'" stroke-width="5"/><path d="M155 57v92" stroke="'+light+'" stroke-width="5"/><rect x="135" y="90" width="40" height="25" rx="7" fill="'+light+'" stroke="'+dark+'" stroke-width="4"/>';
 }else if(/glove|hand protection/.test(name)){
  shape='<path d="M105 205l-15-64q-4-18 10-21 12-2 17 14l9 26-5-83q0-18 15-18t16 18l4 69 4-82q1-17 16-16 14 1 13 18l-1 81 9-67q3-17 17-13 14 4 10 20l-9 75q-5 54-52 64l-28 1q-35-2-40-22z" fill="'+colour+'" stroke="'+dark+'" stroke-width="5"/><path d="M115 180h85" stroke="'+light+'" stroke-width="5" opacity=".8"/>';
 }else if(/goggle|glasses|eyewear|eye protection|face shield/.test(name)){
  shape='<path d="M55 115q40-28 90-5 50-23 100 5l-8 61q-5 24-30 24h-23q-26 0-39-31-13 31-39 31h-23q-25 0-30-24z" fill="'+colour+'" fill-opacity=".35" stroke="'+dark+'" stroke-width="7"/><path d="M145 122q-8 20 0 42m-90-47l-20-10m210 10l20-10" stroke="'+dark+'" stroke-width="7" stroke-linecap="round"/>';
 }else if(/harness|fall arrest|lanyard|fall protection/.test(name)){
  shape='<path d="M105 65l-25 42 28 35-15 70h125l-15-70 28-35-25-42-38 26z" fill="'+colour+'" stroke="'+dark+'" stroke-width="6"/><path d="M110 75l45 52 45-52M108 143h94M122 210l33-83 33 83" fill="none" stroke="'+light+'" stroke-width="9"/><circle cx="155" cy="127" r="11" fill="'+dark+'"/>';
 }else if(/apron/.test(name)){
  shape='<path d="M112 75q43-30 86 0l27 143H85z" fill="'+colour+'" stroke="'+dark+'" stroke-width="5"/><path d="M115 78q-30-45 0-52m80 52q30-45 0-52" fill="none" stroke="'+dark+'" stroke-width="7"/><path d="M120 145h70" stroke="'+light+'" stroke-width="5"/>';
 }else if(/mask|respirator|respiratory/.test(name)){
  shape='<path d="M78 115q77-65 154 0l-18 75q-58 39-118 0z" fill="'+colour+'" stroke="'+dark+'" stroke-width="6"/><path d="M78 126L45 100m187 26l33-26" stroke="'+dark+'" stroke-width="7"/><path d="M125 145h60m-60 18h60" stroke="'+light+'" stroke-width="5"/>';
 }else if(/ear|hearing|earmuff/.test(name)){
  shape='<path d="M85 150a70 70 0 0 1 140 0" fill="none" stroke="'+dark+'" stroke-width="17"/><rect x="58" y="130" width="45" height="80" rx="18" fill="'+colour+'" stroke="'+dark+'" stroke-width="6"/><rect x="207" y="130" width="45" height="80" rx="18" fill="'+colour+'" stroke="'+dark+'" stroke-width="6"/>';
 }else if(/detector|instrument|gas safety/.test(name)){
  shape='<rect x="100" y="55" width="110" height="170" rx="18" fill="'+colour+'" stroke="'+dark+'" stroke-width="6"/><rect x="118" y="77" width="74" height="48" rx="6" fill="'+light+'" stroke="'+dark+'" stroke-width="4"/><circle cx="155" cy="162" r="22" fill="'+light+'" stroke="'+dark+'" stroke-width="5"/><path d="M130 205h50" stroke="'+dark+'" stroke-width="6" stroke-linecap="round"/>';
 }else if(/trouser|pants|cargo/.test(name)){
  shape='<path d="M95 58h120l-8 82-15 88h-48l11-88-16 88H91l15-88z" fill="'+colour+'" stroke="'+dark+'" stroke-width="6"/><path d="M100 92h110M155 62v76" stroke="'+light+'" stroke-width="5"/>';
 }else if(/vest|high visibility/.test(name)){
  shape='<path d="M105 55l50 35 50-35 35 45-25 35-17-13v105H112V122l-17 13-25-35z" fill="'+colour+'" stroke="'+dark+'" stroke-width="6"/><path d="M104 155h102m-102 25h102" stroke="'+light+'" stroke-width="12"/>';
 }else{
  shape='<path d="M112 50l43 22 43-22 45 30-24 49-22-12v105H113V117l-22 12-24-49z" fill="'+colour+'" stroke="'+dark+'" stroke-width="6"/><path d="M155 73v150m-37-92h74" stroke="'+light+'" stroke-width="5" opacity=".9"/><rect x="133" y="140" width="44" height="28" rx="4" fill="'+light+'" opacity=".8"/>';
 }
 const svg='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 310 270"><rect width="310" height="270" rx="18" fill="#f5f7f8"/><circle cx="250" cy="48" r="25" fill="'+colour+'" opacity=".16"/><g>'+shape+'</g><path d="M24 239h262" stroke="#d5dce3" stroke-width="3"/><text x="155" y="258" font-family="Arial,sans-serif" font-size="9" font-weight="700" text-anchor="middle" fill="#657184">PRODUCT VISUAL • '+p.category.toUpperCase().replace(/&/g,"AND")+'</text></svg>';
 return "data:image/svg+xml;charset=UTF-8,"+encodeURIComponent(svg);
}
function productPhoto(p){return productImages[p.id]||productIllustration(p);}
function renderProducts(){const q=el("product-search").value.toLowerCase().trim(),ind=el("industry-filter").value,fit=el("fit-filter").value;let list=allProducts.filter(p=>(!ind||p.industry===ind)&&(!fit||p.fits.includes(fit)||p.fits.includes("Unisex"))&&(!q||(p.name+" "+p.industry+" "+p.description+" "+p.category).toLowerCase().includes(q)));el("catalogue-label").textContent=(ind||"All industry products")+" • "+list.length+" catalogue items";el("product-grid").innerHTML=list.map(p=>'<article class="product-card"><div class="product-photo"><img src="'+productPhoto(p)+'" alt="'+safe(p.name)+' product visual in '+safe(p.colours)+'" loading="lazy" onerror="this.onerror=null;this.src=productIllustration(p);"><span class="industry-tag">'+safe(p.industry)+'</span>'+(productHasSupplierPhoto(p)?'<a class="photo-caption" href="https://www.eezihealth.com/shop" target="_blank" rel="noopener">Supplier product photo • Eezi Health ↗</a>':'<span class="photo-caption illustration-caption">Illustrative product visual • confirm exact model</span>')+'</div><div class="product-info"><div class="product-meta">'+safe(p.category)+'</div><h3>'+safe(p.name)+'</h3><p>'+safe(p.description)+'</p><div class="product-spec"><span>'+safe(p.colours)+'</span><span>'+safe(p.fits)+'</span></div><div class="product-controls"><select id="fit-'+p.id+'" aria-label="Fit"><option value="">Fit / gender</option>'+p.fits.split(", ").map(x=>'<option>'+safe(x)+'</option>').join("")+'</select><select id="colour-'+p.id+'" aria-label="Colour"><option value="">Preferred colour</option>'+p.colours.split(" / ").map(x=>'<option>'+safe(x)+'</option>').join("")+'</select><input id="size-'+p.id+'" placeholder="Size / breakdown" aria-label="Size or size breakdown"><input id="qty-'+p.id+'" type="number" min="1" max="10000" value="1" aria-label="Quantity"><button data-add="'+p.id+'">＋ Add to quotation</button></div></div></article>').join("")||'<div class="no-results">No matching products. Try another search or industry.</div>';document.querySelectorAll("[data-add]").forEach(b=>b.addEventListener("click",()=>addToBasket(b.dataset.add)));}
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
