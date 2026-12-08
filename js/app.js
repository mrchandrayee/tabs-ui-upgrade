const basicContent = {
  overview: {title:"Dashboard Overview",description:"View reports, monitor activity and manage settings from a single place."},
  reports: {title:"Reports Center",description:"Access monthly reports, exports and performance summaries."},
  settings: {title:"Account Settings",description:"Manage preferences, notifications and account security."}
};
const premiumContent = {
  dashboard: {title:"AI Analytics Dashboard",description:"Track performance with real-time insights, advanced reports and smart recommendations.",revenue:"$24K",growth:"+18%",users:"2.4K"},
  analytics: {title:"Advanced Analytics",description:"Visualize growth trends, engagement metrics and predictive forecasts.",revenue:"$31K",growth:"+27%",users:"3.8K"},
  insights: {title:"Smart Insights",description:"Get AI-powered suggestions and actionable business intelligence.",revenue:"$42K",growth:"+34%",users:"5.1K"}
};
const basicButtons=[...document.querySelectorAll("[data-basic]")];
const premiumButtons=[...document.querySelectorAll("[data-premium]")];
function activateBasic(key){
  const data=basicContent[key]; if(!data)return;
  basicButtons.forEach(btn=>{const active=btn.dataset.basic===key;btn.classList.toggle("active",active);btn.setAttribute("aria-selected",String(active));});
  document.querySelector("#basic-title").textContent=data.title;
  document.querySelector("#basic-description").textContent=data.description;
}
function activatePremium(key){
  const data=premiumContent[key]; if(!data)return;
  const index=Object.keys(premiumContent).indexOf(key);
  premiumButtons.forEach(btn=>{const active=btn.dataset.premium===key;btn.classList.toggle("active",active);btn.setAttribute("aria-selected",String(active));});
  document.querySelector(".indicator").style.transform=`translateX(${index*100}%)`;
  document.querySelector("#premium-title").textContent=data.title;
  document.querySelector("#premium-description").textContent=data.description;
  document.querySelector("#metric-revenue").textContent=data.revenue;
  document.querySelector("#metric-growth").textContent=data.growth;
  document.querySelector("#metric-users").textContent=data.users;
}
basicButtons.forEach(btn=>btn.addEventListener("click",()=>activateBasic(btn.dataset.basic)));
premiumButtons.forEach(btn=>btn.addEventListener("click",()=>activatePremium(btn.dataset.premium)));
