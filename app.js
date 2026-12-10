const PHONE="27636593136";
const industries=[
{name:"Mining",desc:"Mining-spec clothing, underground safety and site PPE.",products:[
["Dromex D59 SASOL mining boilersuit","Workwear","White / Orange / Yellow","Men's, Women's, Unisex","100% cotton mining boilersuit with reflective detailing; confirm exact colour, specification and available size with supplier."],
["Orange reflective mining overall","Workwear","Orange / silver","Men's, Women's, Unisex","High-visibility mining garment; confirm reflective configuration and site approval."],
["Dromex two-tone poly-cotton conti suit","Workwear","Navy Blue / Grey / Olive Green / Khaki","Men's, Women's, Unisex","Two-piece poly-cotton workwear set with utility pockets; confirm available colour and size."],
["Mining cap-lamp helmet","Head protection","White / approved site colours","Unisex","Helmet and lamp-mount compatibility must be confirmed for the exact model."],
["Laceless Chelsea-style steel-toe safety boots","Foot protection","Black","Men's, Women's, Unisex","Slip-on elastic-sided safety boot option; confirm toe protection, sole rating, fit and site specification before supply."]]},
{name:"Construction & Civil Engineering",desc:"High-visibility construction workwear and site protection.",products:[
["Rubberised two-piece rainsuit","Weather protection","Navy Blue / Yellow","Men's, Women's, Unisex","Rubberised hooded jacket and trouser set; confirm waterproof rating, sizes, reflective details and exact supplier model before supply."],
["Dromex Maximus poly-cotton conti suit","Workwear","Red / Navy Blue / Royal Blue / Emerald Green","Men's, Women's, Unisex","80/20 poly-cotton two-piece suit with utility pockets; confirm available colour and size."],
["Construction hard hat","Head protection","White / yellow / blue","Unisex","Helmet type, harness and accessories subject to site requirements."],
["Dromex 55M-Y seamless Cut5 gloves","Hand protection","Yellow","Unisex","Seamless cut-resistant gloves; confirm the required cut level against the task risk assessment."],
["Fall-arrest harness","Fall protection","Black / high-visibility accents","Unisex","Harness selection requires a task-specific fall-protection assessment."]]},
{name:"Cleaning & Janitorial",desc:"Practical uniforms and chemical-aware cleaning protection.",products:[
["Dromex DW-8020 poly-cotton dust coat","Uniform","Royal Blue / Navy Blue / White","Men's, Women's, Unisex","Poly-cotton coat with concealed press-stud closure and practical pockets; confirm colours and fit."],
["Dromex DW-J54-J Execufit conti jacket","Uniform","Black / Emerald Green / Grey / Navy Blue / Orange / Royal Blue","Men's, Women's, Unisex","Poly-cotton work jacket for cleaning and facilities teams; matching trousers can be quoted separately."],
["Cleaning protective apron","Apron","White / navy / green","Unisex","Apron options for wet and general cleaning tasks."],
["Dromex 0742 nitrile-coated safety-cuff gloves","Hand protection","Navy Blue","Unisex","Nitrile-coated safety-cuff gloves; verify chemical compatibility for the actual chemical and exposure."],
["Laceless slip-on safety footwear","Foot protection","Black","Men's, Women's, Unisex","Laceless slip-on safety footwear option; confirm toe protection, outsole and slip resistance for the work area."]]},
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
["Laceless Chelsea-style industrial safety boots","Foot protection","Black","Men's, Women's, Unisex","Slip-on elastic-sided safety boot option; confirm toe protection, slip resistance and anti-static requirements."],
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
["High-visibility reflective vest","High visibility","Lime / Orange","Men's, Women's, Unisex","Lime or orange reflective vest reference options; confirm the exact supplier model, garment class and site suitability before ordering."],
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
["Laceless chemical-protective safety boots (subject to chemical compatibility)","Foot protection","Black","Men's, Women's, Unisex","Laceless slip-on boot style requested; chemical compatibility and permeation resistance must be verified for the exact chemical before supply."],
["Gas detection equipment","Gas safety","Instrument-specific","Unisex","Only supplied to confirmed model, calibration and sensor specification."]]},
{name:"Automotive & Engineering",desc:"Mechanic uniforms and workshop protection.",products:[
["Mechanic two-piece uniform","Workwear","Navy / charcoal / black","Men's, Women's, Unisex","Workshop shirt and trouser set with practical pocket options."],
["Automotive overall","Workwear","Navy / grey","Men's, Women's, Unisex","One-piece workshop garment; confirm fabric and fit."],
["Laceless ladies’ Chelsea-style safety boots","Foot protection","Black","Women's","Laceless slip-on safety boot option; confirm toe protection, fit, outsole and workshop suitability."],
["Dromex DG-MIG-F6 Cut Level F impact gloves","Hand protection","Black / grey","Unisex","Select dexterity, abrasion and oil resistance for task."],
["Dromex Focus anti-scratch safety spectacles","Eye protection","Blue frame / Clear lens","Unisex","Anti-scratch and anti-fog safety eyewear; verify exact lens variant and impact specification."]]},
{name:"Education & Public Facilities",desc:"School, campus and public-facility maintenance PPE.",products:[
["Maintenance overall","Workwear","Navy / royal blue","Men's, Women's, Unisex","General maintenance coverall with size and fit options."],
["Cleaning staff uniform","Uniform","Navy / grey / white","Men's, Women's, Unisex","Uniform range for institutional cleaning teams."],
["Laboratory coat","Protective clothing","White","Men's, Women's, Unisex","Lab coat styles and fabric options for education laboratories."],
["Laceless groundskeeping safety boots","Foot protection","Black / brown","Men's, Women's, Unisex","Laceless slip-on safety boot option; confirm grip, toe protection and suitability for the terrain and task."],
["High-visibility reflective vest","High visibility","Lime / Orange","Men's, Women's, Unisex","Lime or orange reflective vest reference options; confirm the exact supplier model, garment class and site suitability before ordering."]]},
{name:"General Industry",desc:"Flexible workwear and core PPE for mixed workplaces.",products:[
["Industrial coverall","Workwear","Navy / grey / black","Men's, Women's, Unisex","General industrial coverall; confirm fabric, size and task suitability."],
["Two-piece workwear set","Workwear","Navy / charcoal / orange","Men's, Women's, Unisex","Separate shirt and trouser combination for daily operations."],
["Laceless Chelsea-style safety boots","Foot protection","Black","Men's, Women's, Unisex","Slip-on elastic-sided safety boot option; confirm toe, midsole, sole and fit specification."],
["Dromex 0722 nitrile-coated knitted-wrist gloves","Hand protection","Multiple","Unisex","Choose glove material and performance to suit task hazards."],
["Dromex DV-326B-AF anti-fog safety goggles","Eye protection","Clear / Grey","Unisex","Anti-fog protective goggles; verify impact rating and ventilation type for the task."]]}
];
let savedBasket=[];try{const rawBasket=localStorage.getItem("nls-basket");const parsedBasket=rawBasket?JSON.parse(rawBasket):[];if(Array.isArray(parsedBasket))savedBasket=parsedBasket;}catch(error){console.warn("Saved quotation list could not be restored; starting a new list.",error);}
const state={basket:savedBasket,industry:""};
const el=id=>document.getElementById(id);
const safe=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const allProducts=industries.flatMap((ind,ii)=>ind.products.map((p,pi)=>({id:ii+"-"+pi,industry:ind.name,name:p[0],category:p[1],colours:p[2],fits:p[3],description:p[4]})));
const industryPhotos={
 "Mining":"https://apps.digitaldistrict.co.za/EH/product-images/EH070M.jpg?tr=w-480",
 "Construction & Civil Engineering":"https://apps.digitaldistrict.co.za/EH/product-images/EH0420.jpg?tr=w-480",
 "Cleaning & Janitorial":"https://apps.digitaldistrict.co.za/EH/product-images/EH0613%20Navy%20Blue.jpg?tr=w-480",
 "Welding & Metal Fabrication":"https://apps.digitaldistrict.co.za/EH/product-images/EH203P.jpg?tr=w-480",
 "Manufacturing & Factory Work":"https://apps.digitaldistrict.co.za/EH/product-images/EH200O.jpg?tr=w-480",
 "Healthcare & Laboratory":"https://apps.digitaldistrict.co.za/neomedic-tst/scripts/uploads/Surgeon%20Cap%20.png",
 "Food Production & Hospitality":"https://apps.digitaldistrict.co.za/EH/product-images/EH2027.jpg?tr=w-480",
 "Agriculture & Forestry":"https://apps.digitaldistrict.co.za/EH/product-images/EH390A.jpg?tr=w-480",
 "Security & Facilities Management":"https://apps.digitaldistrict.co.za/EH/product-images/EH04DC%20Navy%20Blue.jpg?tr=w-480",
 "Transport & Logistics":"https://apps.digitaldistrict.co.za/EH/product-images/EH0407%20Navy.jpg?tr=w-480",
 "Energy & Utilities":"https://apps.digitaldistrict.co.za/EH/product-images/EH3143.jpg?tr=w-480",
 "Oil, Gas & Petrochemical":"https://apps.digitaldistrict.co.za/EH/product-images/EH1001.jpg?tr=w-480",
 "Automotive & Engineering":"https://apps.digitaldistrict.co.za/EH/product-images/EH200K.jpg?tr=w-480",
 "Education & Public Facilities":"https://apps.digitaldistrict.co.za/EH/product-images/EH3603.jpg?tr=w-480",
 "General Industry":"https://apps.digitaldistrict.co.za/EH/product-images/EH020G.jpg?tr=w-480"
};
function renderIndustries(){
 const grid=el("industry-grid");
 if(!grid)return;
 grid.innerHTML=industries.map((i,n)=>{
  const photo=industryPhotos[i.name]||"";
  return '<article class="industry-card" data-industry="'+safe(i.name)+'" tabindex="0" role="button" aria-label="View '+safe(i.name)+' PPE catalogue"><div class="industry-card-photo">'+(photo?'<img src="'+photo+'" alt="'+safe(i.name)+' PPE products" loading="eager" decoding="async" onerror="setReliableImageFallback(this,\''+i.name+'\');">':'<span class="industry-photo-fallback">PPE RANGE</span>')+'</div><div class="industry-card-copy"><span class="num">INDUSTRY '+String(n+1).padStart(2,"0")+' / 15 <span class="arrow">↗</span></span><h3>'+safe(i.name)+'</h3><p>'+safe(i.desc)+'</p><span class="industry-card-action">Explore products →</span></div></article>';
 }).join("");
 const openIndustry=c=>{state.industry=c.dataset.industry;el("industry-filter").value=state.industry;renderProducts();el("catalogue").scrollIntoView({behavior:"smooth"});};
 grid.querySelectorAll(".industry-card").forEach(c=>{
  c.addEventListener("click",()=>openIndustry(c));
  c.addEventListener("keydown",e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();openIndustry(c);}});
 });
}
function setupSelects(){const opts=industries.map(i=>'<option>'+safe(i.name)+'</option>').join("");el("industry-filter").insertAdjacentHTML("beforeend",opts);el("corporate-industry").insertAdjacentHTML("beforeend",opts);}
const productImages={
 "0-0":"https://apps.digitaldistrict.co.za/EH/product-images/EH070K%20white.jpg?tr=w-480",
 "0-2":"https://apps.digitaldistrict.co.za/EH/product-images/EH3454%20Navy%20Blue%20Grey.jpg?tr=w-480",
 "0-3":"https://apps.digitaldistrict.co.za/EH/product-images/EH1111.jpg?tr=w-480",
 "0-4":"https://ftssafety.co.za/web/image/product.product/38270/image_1024/%5BFX2-CB-S1P-03%5D%20Rebel%20FX2%20Chelsea%20Boot%20-%20Black%20%283%29?unique=e2c6bb0",
 "1-0":"https://apps.digitaldistrict.co.za/EH/product-images/EH1536%20Lime%20green.jpg?tr=w-480",
 "1-1":"https://apps.digitaldistrict.co.za/EH/product-images/EH0135%20Red.jpg?tr=w-480",
 "1-3":"https://apps.digitaldistrict.co.za/EH/product-images/EH2007.jpg?tr=w-480",
 "2-0":"https://apps.digitaldistrict.co.za/EH/product-images/EH05B1%20Royal%20Blue.jpg?tr=w-480",
 "2-1":"https://apps.digitaldistrict.co.za/EH/product-images/EH3411%20Black.jpg?tr=w-480",
 "2-3":"https://apps.digitaldistrict.co.za/EH/product-images/EH2038.jpg?tr=w-480",
 "2-4":"https://www.africapro.co.za/cdn/shop/files/Untitleddesign_31_b1f55a6e-479f-4cf0-91de-cb44fdd45cb6.png?v=1770877659",
 "3-1":"https://apps.digitaldistrict.co.za/EH/product-images/EH01D6.jpg?tr=w-480",
 "3-2":"https://apps.digitaldistrict.co.za/EH/product-images/EH2039.jpg?tr=w-480",
 "3-3":"https://apps.digitaldistrict.co.za/EH/product-images/EH1217.jpg?tr=w-480",
 "3-4":"https://apps.digitaldistrict.co.za/EH/product-images/EH1210.jpg?tr=w-480",
 "4-0":"https://apps.digitaldistrict.co.za/EH/product-images/EH010K%20Olive%20Green.jpg?tr=w-480",
 "4-1":"https://apps.digitaldistrict.co.za/EH/product-images/EH34S3%20Royal%20Blue.jpg?tr=w-480",
 "4-2":"https://apps.digitaldistrict.co.za/EH/product-images/EH2014.jpg?tr=w-480",
 "4-3":"https://onlineindustrial.co.za/cdn/shop/products/PB001-BLK_700x_41f564a5-6e41-4ab4-977a-5f96a6bdff36.webp?v=1769959136",
 "5-2":"https://apps.digitaldistrict.co.za/neomedic-tst/scripts/uploads/Non%20Sterile%20Lab%20Coat.png",
 "5-4":"https://apps.digitaldistrict.co.za/EH/product-images/EH14A6.jpg?tr=w-480",
 "6-2":"https://apps.digitaldistrict.co.za/EH/product-images/EH3416%20Navy%20Blue.jpg?tr=w-480",
 "6-4":"https://apps.digitaldistrict.co.za/EH/product-images/EH3905.jpg?tr=w-480",
 "7-0":"https://apps.digitaldistrict.co.za/EH/product-images/EH1517.jpg?tr=w-480",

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
 "12-2":"https://www.youngsindustrial.co.za/cdn/shop/files/PinnacleAustraBootsSide.webp?v=1762368908&width=1946",
 "12-4":"https://apps.digitaldistrict.co.za/EH/product-images/EH1407%20Blue.jpg?tr=w-480",
 "13-2":"https://apps.digitaldistrict.co.za/neomedic-tst/scripts/uploads/Non%20Woven%20Surgeons%20Gown.png",
 "14-3":"https://apps.digitaldistrict.co.za/EH/product-images/EH2037.jpg?tr=w-480",
 "14-4":"https://apps.digitaldistrict.co.za/EH/product-images/EH14AA%20Clear.jpg?tr=w-480",
 "0-1":"https://apps.digitaldistrict.co.za/EH/product-images/EH070M.jpg?tr=w-480",
 "1-2":"https://apps.digitaldistrict.co.za/EH/product-images/EH0420.jpg?tr=w-480",
 "2-2":"https://apps.digitaldistrict.co.za/EH/product-images/EH0613%20Navy%20Blue.jpg?tr=w-480",
 "3-0":"https://apps.digitaldistrict.co.za/EH/product-images/EH203P.jpg?tr=w-480",
 "4-4":"https://apps.digitaldistrict.co.za/EH/product-images/EH200O.jpg?tr=w-480",
 "5-0":"https://apps.digitaldistrict.co.za/neomedic-tst/scripts/uploads/Surgeon%20Cap%20.png",
 "6-0":"https://apps.digitaldistrict.co.za/EH/product-images/EH2027.jpg?tr=w-480",
 "7-1":"https://apps.digitaldistrict.co.za/EH/product-images/EH390A.jpg?tr=w-480",
 "8-1":"https://apps.digitaldistrict.co.za/EH/product-images/EH04DC%20Navy%20Blue.jpg?tr=w-480",
 "9-2":"https://apps.digitaldistrict.co.za/EH/product-images/EH0407%20Navy.jpg?tr=w-480",
 "10-1":"https://apps.digitaldistrict.co.za/EH/product-images/EH3143.jpg?tr=w-480",
 "11-0":"https://apps.digitaldistrict.co.za/EH/product-images/EH1001.jpg?tr=w-480",
 "12-0":"https://apps.digitaldistrict.co.za/EH/product-images/EH200K.jpg?tr=w-480",
 "13-0":"https://apps.digitaldistrict.co.za/EH/product-images/EH3603.jpg?tr=w-480",
 "14-0":"https://apps.digitaldistrict.co.za/EH/product-images/EH020G.jpg?tr=w-480",
 "1-4":"https://agear.co.za/cdn/shop/files/8.37D-PERFORM-3-PT_2000x.png?v=1717144837",
 "5-1":"https://cdn11.bigcommerce.com/s-1a7tcor/images/stencil/500x659/products/567/53411/Udine_Top_Azulwear__35534.1762091871.jpg?c=2",
 "5-3":"https://www.africapro.co.za/cdn/shop/files/Untitleddesign_49.png?v=1739957241",
 "6-1":"https://www.expsafety.co.za/cdn/shop/files/poseidon-or-600x600-1.jpg?v=1753954548",
 "6-3":"https://trusths.co.za/images/category-workwear.jpg",
 "7-2":"https://supplysa.com/products/SSASS027b.jpg",
 "7-4":"https://cdn11.bigcommerce.com/s-1a7tcor/images/stencil/1280x1280/products/8250/44884/Screen_Shot_2023-03-28_at_10.27.36__71561.1680082601.png?c=2",
 "8-2":"https://cdn-d03d5231-5b2e278c.mysagestore.com/444aaea5242084cee0847fdc0520b8b7/contents/DW-6535-S/DW-6535-S.jpg",
 "10-3":"https://vmarsh.com/assets/dist/frontend/img/work_img.jpg",
 "10-4":"https://movoglobal.co/assets/catalog/medical-categories.jpg",
 "11-1":"https://www.safetysupplyamerica.com/images/product/large/6934.jpg",
 "11-2":"https://image.made-in-china.com/202f0j00DqTinkBEgKzp/Factory-Direct-Supply-Chemical-Protective-Clothing-Yellow-Lightweight-PPE-Suits-Overalls-1920353512.html.webp",
 "11-3":"https://www.expsafety.co.za/cdn/shop/files/Mighty_Nite_Gumboots.jpg?v=1771321808&width=690",
 "11-4":"https://static.messe-essen-digitalmedia.de/uploads/E301/img/product/comprehensive-welding-safety-product-range-of-mingshun-70183-product_fs.jpg",
 "12-1":"https://safeapparels.com/cdn/shop/collections/uniforms_c305ac6e-40bb-49ff-a1d0-66dba6d37560.jpg?v=1768546390",
 "12-3":"https://safetyware.com/wp-content/uploads/2025/02/image-15.png",
 "13-1":"https://safetyshark.au/cdn/shop/collections/Apr_27_2025_08_01_00_AM.png?v=1745712062&width=1296",
 "13-3":"https://www.pearlblade.co.za/cdn/shop/files/Work-Boot-Crazy-Horse-Black-Side-Single-Rebel.webp?v=1770100841",
 "13-4":"https://consumex.in/images/products/ppe-safety.png",
 "14-1":"https://www.westbs.co.uk/uploads/images/large-image/workwear_and_ppe.jpg",
 "14-2":"https://cdn-d03d5231-5b2e278c.mysagestore.com/444aaea5242084cee0847fdc0520b8b7/contents/FX2-CB-S1P/FX2-CB-S1P%403.jpg"
};

const reliableIndustryImages = {
 "Mining":["https://images.unsplash.com/photo-1516937941344-00b4e0337589?auto=format&fit=crop&w=900&q=75","https://images.unsplash.com/photo-1581092160562-40aa08e78837?auto=format&fit=crop&w=900&q=75"],
 "Construction & Civil Engineering":["https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=900&q=75","https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=900&q=75"],
 "Cleaning & Janitorial":["https://images.unsplash.com/photo-1581578731548-c64695cc6952?auto=format&fit=crop&w=900&q=75","https://images.unsplash.com/photo-1585421514738-01798e348b17?auto=format&fit=crop&w=900&q=75"],
 "Welding & Metal Fabrication":["https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?auto=format&fit=crop&w=900&q=75","https://images.unsplash.com/photo-1530124566582-a618bc2615dc?auto=format&fit=crop&w=900&q=75"],
 "Manufacturing & Factory Work":["https://images.unsplash.com/photo-1581092160562-40aa08e78837?auto=format&fit=crop&w=900&q=75","https://images.unsplash.com/photo-1567789884554-0b844b597180?auto=format&fit=crop&w=900&q=75"],
 "Healthcare & Laboratory":["https://images.unsplash.com/photo-1584982751601-97dcc096659c?auto=format&fit=crop&w=900&q=75","https://images.unsplash.com/photo-1584515933487-779824d29309?auto=format&fit=crop&w=900&q=75"],
 "Food Production & Hospitality":["https://images.unsplash.com/photo-1556911220-bff31c812dba?auto=format&fit=crop&w=900&q=75","https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?auto=format&fit=crop&w=900&q=75"],
 "Agriculture & Forestry":["https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=900&q=75","https://images.unsplash.com/photo-1499529112087-3cb3b73c0e77?auto=format&fit=crop&w=900&q=75"],
 "Security & Facilities Management":["https://images.unsplash.com/photo-1582139329536-e7284fece509?auto=format&fit=crop&w=900&q=75","https://images.unsplash.com/photo-1519608487953-e999c86e7455?auto=format&fit=crop&w=900&q=75"],
 "Transport & Logistics":["https://images.unsplash.com/photo-1580674285054-bed31e145f59?auto=format&fit=crop&w=900&q=75","https://images.unsplash.com/photo-1566576912321-d58ddd7a6088?auto=format&fit=crop&w=900&q=75"],
 "Energy & Utilities":["https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?auto=format&fit=crop&w=900&q=75","https://images.unsplash.com/photo-1497435334941-8c899ee9e8e9?auto=format&fit=crop&w=900&q=75"],
 "Oil, Gas & Petrochemical":["https://images.unsplash.com/photo-1516937941344-00b4e0337589?auto=format&fit=crop&w=900&q=75","https://images.unsplash.com/photo-1513828583688-c52646e6a309?auto=format&fit=crop&w=900&q=75"],
 "Automotive & Engineering":["https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?auto=format&fit=crop&w=900&q=75","https://images.unsplash.com/photo-1487754180451-c456f719a1fc?auto=format&fit=crop&w=900&q=75"],
 "Education & Public Facilities":["https://images.unsplash.com/photo-1580582932707-520aed937b7b?auto=format&fit=crop&w=900&q=75","https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=900&q=75"],
 "General Industry":["https://images.unsplash.com/photo-1581092160562-40aa08e78837?auto=format&fit=crop&w=900&q=75","https://images.unsplash.com/photo-1567789884554-0b844b597180?auto=format&fit=crop&w=900&q=75"]
};
function setReliableImageFallback(img, industry, category = "PPE") {
 const list = reliableIndustryImages[industry] || reliableIndustryImages["General Industry"];
 const n = Number(img.dataset.fallbackIndex || 0);
 if (n < list.length) { img.dataset.fallbackIndex = String(n + 1); img.src = list[n]; return; }
 img.onerror = null;
 const holder = img.parentElement;
 img.remove();
 if (holder) { holder.classList.add("photo-unavailable"); holder.setAttribute("aria-label", category + " image unavailable; request product photograph"); }
}
function handleProductImageError(img, id) {
 const p = allProducts.find(item => item.id === id);
 setReliableImageFallback(img, p ? p.industry : "General Industry", p ? p.category : "PPE");
}

function productPhoto(p){return productImages[p.id]||"";}
function productHasSupplierPhoto(p){return Boolean(productImages[p.id]);}
function colourHex(name){
 const key=name.toLowerCase().trim();
 const colours={
  "orange":"#f07824","silver":"#c5ccd3","yellow":"#f1d438","lime":"#c8ed39","lime green":"#a8d72f",
  "green":"#3e8655","kelly green":"#23834a","olive green":"#596b3c","khaki":"#a18d62","brown":"#98623d",
  "navy":"#203b61","navy blue":"#203b61","royal blue":"#245ab4","blue":"#2874b8","red":"#c43c39",
  "white":"#f7f8f8","black":"#242a31","grey":"#89939d","gray":"#89939d","charcoal":"#454b54",
  "teal":"#218c91","pink":"#d67ca4","purple":"#7455a5","clear":"#e6f0f5","natural rubber":"#d8d2b2",
  "approved site colours":"#aab4bd","instrument-specific":"#64748b","multiple":"linear-gradient(90deg,#f07824,#f1d438,#2874b8,#3e8655)"
 };
 return colours[key]||"#aab4bd";
}
const standardColourOptions=["Black","White","Navy Blue","Royal Blue","Blue","Red","Orange","Yellow","Lime Green","Green","Olive Green","Khaki","Brown","Grey","Charcoal","Teal","Pink","Purple"];
function renderColourSwatches(p){
 const own=p.colours.split(" / ").map(c=>c.trim());
 const choices=[...new Set([...own,...standardColourOptions])];
 return choices.map(c=>'<button type="button" class="colour-choice '+(own.includes(c)?"listed":"request-only")+'" data-colour-choice="'+safe(p.id)+'" data-colour="'+safe(c)+'" title="'+(own.includes(c)?"Listed colour: ":"Request supplier availability: ")+safe(c)+'" aria-label="Choose '+safe(c)+'"><i style="background:'+colourHex(c)+'"></i><small>'+safe(c)+'</small></button>').join("");
}
function colourOptions(p){
 const own=p.colours.split(" / ").map(c=>c.trim());
 const options=[...new Set([...own,...standardColourOptions])];
 return options.map(c=>'<option value="'+safe(c)+'">'+safe(c)+(own.includes(c)?" — listed for this product":" — request availability")+'</option>').join("")+'<option value="Other / specify">Other / specify</option>';
}
const productColourImages={
 "0-0":{"white":"https://apps.digitaldistrict.co.za/EH/product-images/EH070K%20white.jpg?tr=w-480"},
 "1-0":{"lime":"https://apps.digitaldistrict.co.za/EH/product-images/EH1536%20Lime%20green.jpg?tr=w-480","navy blue":"https://sancosafety.co.za/wp-content/uploads/2020/03/RubberizedRainsuitNavySizeS4XL.jpg","yellow":"https://sancosafety.co.za/wp-content/uploads/2020/03/RubberizedRainsuitYellowSizeS4XL.jpg"},
 "1-1":{"red":"https://apps.digitaldistrict.co.za/EH/product-images/EH0135%20Red.jpg?tr=w-480"},
 "1-3":{"yellow":"https://apps.digitaldistrict.co.za/EH/product-images/EH2007.jpg?tr=w-480"},
 "2-0":{"royal blue":"https://apps.digitaldistrict.co.za/EH/product-images/EH05B1%20Royal%20Blue.jpg?tr=w-480"},
 "2-3":{"navy blue":"https://apps.digitaldistrict.co.za/EH/product-images/EH2038.jpg?tr=w-480"},
 "3-2":{"silver":"https://apps.digitaldistrict.co.za/EH/product-images/EH2039.jpg?tr=w-480","orange":"https://apps.digitaldistrict.co.za/EH/product-images/EH2039.jpg?tr=w-480"},
 "3-4":{"red & black":"https://apps.digitaldistrict.co.za/EH/product-images/EH1210.jpg?tr=w-480"},
 "4-1":{"royal blue":"https://apps.digitaldistrict.co.za/EH/product-images/EH06S3.jpg?tr=w-480"},
 "1-0":{"navy blue":"https://sancosafety.co.za/wp-content/uploads/2020/03/RubberizedRainsuitNavySizeS4XL.jpg","yellow":"https://sancosafety.co.za/wp-content/uploads/2020/03/RubberizedRainsuitYellowSizeS4XL.jpg"},
 "8-2":{"lime":"https://sancosafety.co.za/wp-content/uploads/2020/03/ReflectiveVestLime.jpg","lime green":"https://sancosafety.co.za/wp-content/uploads/2020/03/ReflectiveVestLime.jpg","orange":"https://sancosafety.co.za/wp-content/uploads/2020/03/ReflectiveVestOrange.jpg"},
 "13-4":{"lime":"https://sancosafety.co.za/wp-content/uploads/2020/03/ReflectiveVestLime.jpg","lime green":"https://sancosafety.co.za/wp-content/uploads/2020/03/ReflectiveVestLime.jpg","orange":"https://sancosafety.co.za/wp-content/uploads/2020/03/ReflectiveVestOrange.jpg"}
};
function updateColourPreview(card,colour){let preview=card.querySelector(".selected-colour-preview");if(!preview){preview=document.createElement("div");preview.className="selected-colour-preview";const heading=card.querySelector(".colour-picker-heading");heading.insertAdjacentElement("afterend",preview);}const id=card.dataset.productId;const product=allProducts.find(p=>p.id===id);const image=card.querySelector(".product-photo img");const variant=productColourImages[id]&&productColourImages[id][String(colour||"").toLowerCase().trim()];if(image&&product){image.onerror=()=>handleProductImageError(image,id);if(variant){image.src=variant;image.alt=product.name+" — "+colour+" colour reference photograph";preview.innerHTML='<span class="selected-colour-dot" style="background:'+colourHex(colour)+'"></span> Selected colour: <strong>'+safe(colour)+'</strong><small class="colour-photo-status">Matching colour reference photo shown · Source: Sanco Safety catalogue</small>';}else{image.src=productPhoto(product);preview.innerHTML=colour?'<span class="selected-colour-dot" style="background:'+colourHex(colour)+'"></span> Selected colour: <strong>'+safe(colour)+'</strong><small class="colour-photo-status">No exact colour photograph verified yet. Showing the default product image; confirm the variant with the supplier.</small>':"Select a colour to add it to your quotation.";}}else{preview.textContent=colour?"Selected colour: "+colour:"Select a colour to add it to your quotation.";}}
function renderProducts(){const q=el("product-search").value.toLowerCase().trim(),ind=el("industry-filter").value,fit=el("fit-filter").value;let list=allProducts.filter(p=>{const availableFits=p.fits.split(",").map(x=>x.trim());const fitMatch=!fit||availableFits.includes(fit)||availableFits.includes("Unisex");return (!ind||p.industry===ind)&&fitMatch&&(!q||(p.name+" "+p.industry+" "+p.description+" "+p.category).toLowerCase().includes(q));});el("catalogue-label").textContent=(ind||"All industry products")+" • "+list.length+" catalogue items";el("product-grid").innerHTML=list.map(p=>'<article class="product-card" data-product-id="'+p.id+'"><div class="product-photo"><img src="'+productPhoto(p)+'" alt="'+safe(p.name)+' product photo" loading="eager" decoding="async" fetchpriority="auto" onerror="handleProductImageError(this,\''+p.id+'\');"><span class="industry-tag">'+safe(p.industry)+'</span></div><div class="product-info"><div class="product-meta">'+safe(p.category)+'</div><h3>'+safe(p.name)+'</h3><p>'+safe(p.description)+'</p><div class="product-spec"><span>Listed colours: '+safe(p.colours)+'</span><span>'+safe(p.fits)+'</span></div><div class="colour-picker-heading">Choose a colour</div><details class="size-guide"><summary>Size measurement guide (cm)</summary><p>Indicative body measurements, not garment measurements. Use a tape measure and compare with the supplier’s own size chart before ordering.</p><div class="size-guide-scroll"><table><thead><tr><th>Size</th><th>Chest</th><th>Shoulder</th><th>Waist</th><th>Hip</th></tr></thead><tbody><tr><td>S</td><td>86–94</td><td>42–44</td><td>74–82</td><td>90–98</td></tr><tr><td>M</td><td>94–102</td><td>44–46</td><td>82–90</td><td>98–106</td></tr><tr><td>L</td><td>102–110</td><td>46–48</td><td>90–98</td><td>106–114</td></tr><tr><td>XL</td><td>110–118</td><td>48–50</td><td>98–106</td><td>114–122</td></tr><tr><td>2XL</td><td>118–126</td><td>50–52</td><td>106–114</td><td>122–130</td></tr><tr><td>3XL</td><td>126–134</td><td>52–54</td><td>114–122</td><td>130–138</td></tr><tr><td>4XL</td><td>134–142</td><td>54–56</td><td>122–130</td><td>138–146</td></tr><tr><td>5XL</td><td>142–150</td><td>56–58</td><td>130–138</td><td>146–154</td></tr></tbody></table></div><small>For trousers, footwear, gloves, helmets and specialist PPE, request the product-specific size chart. Women’s and brand-specific cuts can differ.</small></details><div class="product-colour-swatches" aria-label="Listed colour swatches">'+renderColourSwatches(p)+'</div><div class="product-controls"><select id="fit-'+p.id+'" aria-label="Fit"><option value="">Fit / gender</option>'+p.fits.split(", ").map(x=>'<option>'+safe(x)+'</option>').join("")+'</select><select id="colour-'+p.id+'" aria-label="Choose a colour"><option value="">Select colour</option>'+colourOptions(p)+'</select><input id="custom-colour-'+p.id+'" class="custom-colour-input" placeholder="Other colour (optional)" aria-label="Other requested colour"><select id="size-'+p.id+'" aria-label="Choose size"><option value="">Select size</option><option>XS</option><option>S</option><option>M</option><option>L</option><option>XL</option><option>2XL</option><option>3XL</option><option>4XL</option><option>5XL</option><option>Custom / size breakdown</option></select><input id="size-notes-'+p.id+'" class="size-breakdown-input" placeholder="Optional size breakdown (e.g. M×4, L×6)" aria-label="Optional size breakdown"><input id="qty-'+p.id+'" type="number" min="1" max="10000" value="1" aria-label="Quantity"><button data-add="'+p.id+'">＋ Add to quotation</button></div><small class="colour-availability-note">Colours outside the listed options are requests only and must be confirmed with the supplier.</small></div></article>').join("")||'<div class="no-results">No matching products. Try another search or industry.</div>';document.querySelectorAll("[data-add]").forEach(b=>b.addEventListener("click",()=>addToBasket(b.dataset.add)));document.querySelectorAll("[data-colour-choice]").forEach(b=>b.addEventListener("click",()=>{const select=el("colour-"+b.dataset.colourChoice);select.value=b.dataset.colour;const card=b.closest(".product-card");card.querySelectorAll(".colour-choice").forEach(x=>x.classList.toggle("selected",x===b));updateColourPreview(card,b.dataset.colour);}));document.querySelectorAll("[id^=\"colour-\"]").forEach(s=>s.addEventListener("change",()=>{const card=s.closest(".product-card");card.querySelectorAll(".colour-choice").forEach(x=>x.classList.toggle("selected",x.dataset.colour===s.value));updateColourPreview(card,s.value);}));}
function persist(){try{localStorage.setItem("nls-basket",JSON.stringify(state.basket));}catch(error){console.warn("Quotation list could not be saved in this browser.",error);}}
function addToBasket(id){const p=allProducts.find(x=>x.id===id);const chosenColour=el("colour-"+id).value;const customColour=el("custom-colour-"+id).value.trim();const item={id:p.id,name:p.name,industry:p.industry,fit:el("fit-"+id).value||"To be confirmed",colour:customColour||chosenColour||"To be confirmed (supplier options)",size:(el("size-"+id).value||"To be confirmed")+(el("size-notes-"+id).value.trim()?" ("+el("size-notes-"+id).value.trim()+")":""),qty:Math.max(1,Number(el("qty-"+id).value)||1)};const existing=state.basket.find(x=>x.id===id&&x.fit===item.fit&&x.colour===item.colour&&x.size===item.size);if(existing)existing.qty+=item.qty;else state.basket.push(item);persist();renderBasket();const b=document.querySelector('[data-add="'+id+'"]');b.textContent="Added ✓";setTimeout(()=>b.textContent="＋ Add to quotation",1100);}
function removeItem(index){state.basket.splice(index,1);persist();renderBasket();}
function renderBasket(){el("basket-count").textContent=state.basket.reduce((n,x)=>n+x.qty,0)+" ITEMS";el("basket-items").innerHTML=state.basket.length?state.basket.map((x,i)=>'<div class="basket-item"><div><b>'+safe(x.name)+'</b><small>'+safe(x.industry)+' • '+safe(x.colour)+' • '+safe(x.fit)+' • Size: '+safe(x.size)+' • Qty: '+x.qty+'</small></div><button type="button" data-remove="'+i+'">Remove</button></div>').join(""):'<div class="empty-basket">Your quotation list is empty.<br><a href="#catalogue">Browse the catalogue →</a></div>';document.querySelectorAll("[data-remove]").forEach(b=>b.addEventListener("click",()=>removeItem(Number(b.dataset.remove))));}
function formToObject(form){return Object.fromEntries(new FormData(form).entries());}
function openWhatsApp(message){window.open("https://wa.me/"+PHONE+"?text="+encodeURIComponent(message),"_blank","noopener,noreferrer");}
el("quote-form").addEventListener("submit",e=>{e.preventDefault();if(!state.basket.length){alert("Please add at least one product to your quotation list.");return;}const f=formToObject(e.currentTarget);const lines=state.basket.map((x,i)=>(i+1)+". "+x.name+" | "+x.industry+" | "+x.colour+" | "+x.fit+" | Size: "+x.size+" | Qty: "+x.qty).join("\n");openWhatsApp("NQOBILE LUSITO SERVICES - QUOTATION REQUEST\n\nCustomer: "+f.name+"\nCompany: "+(f.company||"Individual") +"\nPhone: "+f.phone+"\nEmail: "+(f.email||"Not supplied")+"\nDelivery: "+(f.location||"To be confirmed")+"\n\nPRODUCT REQUIREMENTS\n"+lines+"\n\nAdditional requirements: "+(f.notes||"None") +"\n\nPlease confirm exact models, supplier availability, specifications, pricing and delivery. This is a quotation enquiry, not an order confirmation.");});
el("laundry-service").addEventListener("change",()=>{const s=el("laundry-service").value;const options=s==="Duvets"||s==="Blankets"?["Single","Double","Queen","King"]:s==="Everyday laundry"?["Small","Medium","Large","Extra Large"]:["Small","Medium","Large","To be discussed"];el("laundry-size").innerHTML='<option value="">Choose size</option>'+options.map(x=>'<option>'+x+'</option>').join("");});
el("laundry-form").addEventListener("submit",e=>{e.preventDefault();const f=formToObject(e.currentTarget);openWhatsApp("NQOBILE LUSITO SERVICES - LAUNDRY BOOKING ENQUIRY\nName: "+f.name+"\nPhone: "+f.phone+"\nService: "+f.service+"\nSize: "+f.size+"\nQuantity: "+f.quantity+"\nCollection: "+f.collection+"\nLocation: "+(f.location||"To be confirmed")+"\nInstructions: "+(f.notes||"None")+"\nPlease confirm availability, turnaround and any additional charges. This is an enquiry, not a confirmed booking.");});
el("laundry-tender-form").addEventListener("submit", e => {
  e.preventDefault();
  const f = formToObject(e.currentTarget);
  openWhatsApp([
    "NQOBILE LUSITO SERVICES - LAUNDRY TENDER / CONTRACT ENQUIRY",
    "Organisation: " + f.organisation,
    "Contact person: " + f.contact,
    "Phone: " + f.phone,
    "Email: " + (f.email || "Not supplied"),
    "Facility type: " + f.facility,
    "Enquiry type: " + f.enquiry_type,
    "Laundry items and estimated volume: " + f.volume,
    "Service frequency: " + (f.frequency || "To be confirmed"),
    "Contract / start date: " + (f.start_date || "To be confirmed"),
    "Collection and delivery locations: " + f.location,
    "Tender reference / specification: " + (f.reference || "Not supplied"),
    "",
    "Please advise on the information required to assess this laundry tender or contract opportunity. This is an enquiry and not a confirmed service commitment."
  ].join("\n"));
});
el("corporate-form").addEventListener("submit", e => {
  e.preventDefault();
  const f = formToObject(e.currentTarget);
  openWhatsApp([
    "NQOBILE LUSITO SERVICES - CORPORATE / PROCUREMENT ENQUIRY",
    "Company: " + f.company,
    "Contact: " + f.contact,
    "Email: " + (f.email || "Not supplied"),
    "Phone: " + f.phone,
    "Industry: " + f.industry,
    "Required date: " + (f.date || "To be discussed"),
    "Requirements: " + f.requirements,
    "Delivery: " + f.location
  ].join("\n"));
});
el("product-search").addEventListener("input",renderProducts);el("industry-filter").addEventListener("change",()=>{state.industry=el("industry-filter").value;renderProducts();});el("fit-filter").addEventListener("change",renderProducts);
el("menu-toggle").addEventListener("click",()=>{const nav=el("nav"),open=nav.classList.toggle("open");el("menu-toggle").setAttribute("aria-expanded",String(open));});document.querySelectorAll("#nav a").forEach(a=>a.addEventListener("click",()=>{el("nav").classList.remove("open");el("menu-toggle").setAttribute("aria-expanded","false");}));
el("year").textContent=new Date().getFullYear();renderIndustries();setupSelects();renderProducts();renderBasket();
