const $=s=>document.querySelector(s);
const grid=$("#linkGrid"), search=$("#searchInput"), categoryBox=$("#categoryFilters");
const suggestions=$("#searchSuggestions"), searchHint=$("#searchHint");
const categories=["All categories",...new Set(LINKS.map(x=>x.category))];
let category="All categories",mode="all",saved=JSON.parse(localStorage.getItem("och-pro-saved")||"[]"),activeSuggestion=-1;
const colorMap={"Government":"#e9efff","Healthcare":"#e2f6ef","Education":"#fff1dc","Jobs":"#f0eaff","Industry & Business":"#e4f2fa","Travel":"#e4f5f5","Hotels":"#fff0ed","Finance":"#e9f3e7","Utilities":"#fff5d9","Safety":"#ffe9e9","Legal":"#f0ebff","Communication":"#eaf0ff","Environment":"#e5f4e9"};
$("#totalLinks").textContent=LINKS.length;$("#totalCategories").textContent=categories.length-1;$("#allCount").textContent=LINKS.length;$("#year").textContent=new Date().getFullYear();
function renderCategories(){categoryBox.innerHTML=categories.map(c=>`<button class="category-pill ${category===c?"active":""}" data-category="${c}">${c==="All categories"?"✦  All categories":c}</button>`).join("");categoryBox.querySelectorAll("button").forEach(b=>b.addEventListener("click",()=>{category=b.dataset.category;renderCategories();render();hideSuggestions()}))}
function safe(s){return String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]))}
function render(){
 let q=search.value.trim().toLowerCase();
 let items=LINKS.filter(x=>(category==="All categories"||x.category===category)&&[x.name,x.description,x.category,x.tag].join(" ").toLowerCase().includes(q)&&(mode!=="favorites"||saved.includes(x.url)));
 if($("#sortSelect").value==="az")items.sort((a,b)=>a.name.localeCompare(b.name));
 $("#listTitle").textContent=mode==="favorites"?"Your saved destinations":category==="All categories"?(q?`Search results for “${safe(q)}”`:"Popular destinations"):category;
 $("#listSub").textContent=`${items.length} ${items.length===1?"website":"websites"} to explore`;
 $("#savedCount").textContent=saved.length;
 $("#noResults").classList.toggle("hidden",items.length>0);
 grid.innerHTML=items.map((x,i)=>`<article class="site-card" style="animation-delay:${Math.min(i*25,250)}ms"><div class="card-head"><div class="site-emoji" style="--tile:${colorMap[x.category]||"#efedff"}">${x.icon}</div><button class="save-btn ${saved.includes(x.url)?"saved":""}" data-save="${encodeURIComponent(x.url)}" aria-label="${saved.includes(x.url)?"Remove from":"Save to"} favorites" title="Save favorite">${saved.includes(x.url)?"★":"☆"}</button></div><h3 class="card-title">${safe(x.name)}</h3><p class="card-description">${safe(x.description)}</p><div class="card-footer"><span class="card-tag">${safe(x.tag)}</span><a class="open-site" href="${safe(x.url)}" target="_blank" rel="noopener noreferrer" aria-label="Open ${safe(x.name)} in a new tab">Visit website <span>↗</span></a></div></article>`).join("");
 grid.querySelectorAll("[data-save]").forEach(b=>b.addEventListener("click",()=>{let url=decodeURIComponent(b.dataset.save);saved=saved.includes(url)?saved.filter(v=>v!==url):[...saved,url];localStorage.setItem("och-pro-saved",JSON.stringify(saved));render()}));
}
function hideSuggestions(){suggestions.classList.add("hidden");suggestions.innerHTML="";activeSuggestion=-1;search.setAttribute("aria-expanded","false")}
function getSuggestions(query){
 const q=query.trim().toLowerCase();if(!q)return [];
 const matches=LINKS.map((x,index)=>{
  const name=x.name.toLowerCase(),cat=x.category.toLowerCase(),desc=x.description.toLowerCase(),tag=x.tag.toLowerCase();
  let score=name.startsWith(q)?100:name.includes(q)?80:cat.startsWith(q)?70:cat.includes(q)?60:tag.includes(q)?45:desc.includes(q)?25:0;
  return {item:x,index,score};
 }).filter(x=>x.score>0).sort((a,b)=>b.score-a.score||a.item.name.localeCompare(b.item.name));
 return matches.slice(0,7);
}
function showSuggestions(){
 const q=search.value.trim();activeSuggestion=-1;
 if(!q){hideSuggestions();searchHint.textContent="Start typing to see matching websites and categories.";searchHint.classList.remove("has-query");return}
 const results=getSuggestions(q);
 searchHint.textContent=results.length?`Suggestions related to “${q}” — choose one or keep typing.`:`No quick suggestions for “${q}”. Try another keyword or browse categories.`;
 searchHint.classList.add("has-query");
 if(!results.length){hideSuggestions();return}
 suggestions.innerHTML=`<div class="suggestion-heading">Suggested destinations</div>`+results.map(({item},i)=>`<button class="suggestion-item" type="button" role="option" aria-selected="false" data-suggestion="${i}"><span class="suggestion-emoji" style="background:${colorMap[item.category]||"#efedff"}">${item.icon}</span><span class="suggestion-copy"><strong>${safe(item.name)}</strong><small>${safe(item.description)}</small></span><span class="suggestion-type">${safe(item.category)}</span></button>`).join("");
 suggestions.classList.remove("hidden");search.setAttribute("aria-expanded","true");
 suggestions.querySelectorAll("[data-suggestion]").forEach((btn,i)=>btn.addEventListener("click",()=>selectSuggestion(results[i].item)));
}
function selectSuggestion(item){
 search.value=item.name;category="All categories";mode="all";
 document.querySelectorAll(".tab").forEach(t=>t.classList.toggle("active",t.dataset.mode==="all"));
 renderCategories();render();hideSuggestions();
 $("#explore").scrollIntoView({behavior:"smooth",block:"start"});
}
function moveSuggestion(delta){
 const buttons=[...suggestions.querySelectorAll("[data-suggestion]")];if(!buttons.length)return;
 activeSuggestion=(activeSuggestion+delta+buttons.length)%buttons.length;
 buttons.forEach((b,i)=>{b.classList.toggle("active",i===activeSuggestion);b.setAttribute("aria-selected",i===activeSuggestion?"true":"false")});
}
search.addEventListener("input",()=>{render();showSuggestions()});
search.addEventListener("focus",()=>{if(search.value.trim())showSuggestions()});
search.addEventListener("keydown",e=>{
 if(e.key==="ArrowDown"&&!suggestions.classList.contains("hidden")){e.preventDefault();moveSuggestion(1)}
 else if(e.key==="ArrowUp"&&!suggestions.classList.contains("hidden")){e.preventDefault();moveSuggestion(-1)}
 else if(e.key==="Enter"&&!suggestions.classList.contains("hidden")){e.preventDefault();const b=suggestions.querySelectorAll("[data-suggestion]")[activeSuggestion>=0?activeSuggestion:0];if(b)b.click()}
 else if(e.key==="Escape"){hideSuggestions()}
});
document.addEventListener("click",e=>{if(!e.target.closest(".search-area"))hideSuggestions()});
$("#clearSearch").addEventListener("click",()=>{search.value="";render();hideSuggestions();searchHint.textContent="Start typing to see matching websites and categories.";searchHint.classList.remove("has-query");search.focus()});
document.querySelectorAll(".tab").forEach(b=>b.addEventListener("click",()=>{mode=b.dataset.mode;document.querySelectorAll(".tab").forEach(t=>t.classList.toggle("active",t===b));render();hideSuggestions()}));
$("#sortSelect").addEventListener("change",render);
$("#resetFilters").addEventListener("click",()=>{search.value="";category="All categories";mode="all";document.querySelectorAll(".tab").forEach(t=>t.classList.toggle("active",t.dataset.mode==="all"));renderCategories();render();hideSuggestions()});
const theme=$("#themeToggle");if(localStorage.getItem("och-pro-theme")==="dark")document.body.classList.add("dark");theme.textContent=document.body.classList.contains("dark")?"☀":"☾";theme.addEventListener("click",()=>{document.body.classList.toggle("dark");let dark=document.body.classList.contains("dark");localStorage.setItem("och-pro-theme",dark?"dark":"light");theme.textContent=dark?"☀":"☾"});
$("#mobileMenu").addEventListener("click",()=>$(".nav").classList.toggle("open"));document.querySelectorAll(".nav a").forEach(a=>a.addEventListener("click",()=>$(".nav").classList.remove("open")));
renderCategories();render();
