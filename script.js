const fallbackRides = [];
const translations = {
  en: {
    navRides:"Rides",navDraw:"Lucky Draw",navCommunity:"Community",navAbout:"About",
    heroEyebrow:"MILES_UNITE PRESENTS",heroTitle:"YOUR NEXT<br><span>ADVENTURE</span><br>STARTS HERE.",
    heroCopy:"Find your ride. Meet your people. Make every mile count.",exploreRides:"EXPLORE RIDES",viewDraw:"VIEW LUCKY DRAW",
    ridesTitle:"UPCOMING RIDES",ridesIntro:"Choose your next escape. New rides will appear here.",hostRide:"HOST A RIDE ↗",
    drawTitle:"THE ROAD TO<br><span>BIG REWARDS.</span>",drawCopy:"Follow official campaign announcements, prize updates and winner news here.",
    communityTitle:"THE COMMUNITY",communityIntro:"A place for riders, explorers and people who live for the open road.",about:"About"
  },
  kn: {
    navRides:"ರೈಡ್‌ಗಳು",navDraw:"ಲಕ್ಕಿ ಡ್ರಾ",navCommunity:"ಸಮುದಾಯ",navAbout:"ನಮ್ಮ ಬಗ್ಗೆ",
    heroEyebrow:"MILES_UNITE ಪ್ರಸ್ತುತಪಡಿಸುತ್ತದೆ",heroTitle:"ನಿಮ್ಮ ಮುಂದಿನ<br><span>ಸಾಹಸ</span><br>ಇಲ್ಲಿಂದ ಶುರು.",
    heroCopy:"ನಿಮ್ಮ ರೈಡ್ ಆಯ್ಕೆಮಾಡಿ. ಹೊಸ ಸ್ನೇಹಿತರನ್ನು ಭೇಟಿ ಮಾಡಿ. ಪ್ರತಿ ಮೈಲನ್ನೂ ನೆನಪಾಗಿಸಿ.",exploreRides:"ರೈಡ್‌ಗಳನ್ನು ನೋಡಿ",viewDraw:"ಲಕ್ಕಿ ಡ್ರಾ ನೋಡಿ",
    ridesTitle:"ಮುಂಬರುವ ರೈಡ್‌ಗಳು",ridesIntro:"ನಿಮ್ಮ ಮುಂದಿನ ಪ್ರಯಾಣವನ್ನು ಆಯ್ಕೆಮಾಡಿ. ಹೊಸ ರೈಡ್‌ಗಳು ಇಲ್ಲಿ ಕಾಣಿಸುತ್ತವೆ.",hostRide:"ರೈಡ್ ಆಯೋಜಿಸಿ ↗",
    drawTitle:"ದೊಡ್ಡ ಬಹುಮಾನಗಳ<br><span>ಕಡೆಗೆ ಪ್ರಯಾಣ.</span>",drawCopy:"ಅಧಿಕೃತ ಅಭಿಯಾನ ಪ್ರಕಟಣೆಗಳು, ಬಹುಮಾನಗಳ ಮಾಹಿತಿ ಮತ್ತು ವಿಜೇತರ ಸುದ್ದಿಗಳನ್ನು ಇಲ್ಲಿ ನೋಡಿ.",
    communityTitle:"ನಮ್ಮ ಸಮುದಾಯ",communityIntro:"ರೈಡರ್‌ಗಳು, ಅನ್ವೇಷಕರು ಮತ್ತು ತೆರೆದ ರಸ್ತೆಯನ್ನು ಪ್ರೀತಿಸುವವರಿಗಾಗಿ ಒಂದು ವೇದಿಕೆ.",about:"ನಮ್ಮ ಬಗ್ಗೆ"
  }
};
let language = "en";
const $ = (s) => document.querySelector(s);
function applyLanguage(){
  document.querySelectorAll("[data-i18n]").forEach(el=>{
    const key=el.dataset.i18n;
    if(translations[language][key]) el.innerHTML=translations[language][key];
  });
  $("#langToggle").textContent = language==="en" ? "ಕನ್ನಡ" : "English";
  document.documentElement.lang = language==="en" ? "en" : "kn";
}
$("#langToggle").addEventListener("click",()=>{language=language==="en"?"kn":"en";applyLanguage();});
$(".menu-toggle").addEventListener("click",()=>{const nav=$("#nav");nav.classList.toggle("open");$(".menu-toggle").setAttribute("aria-expanded",nav.classList.contains("open"));});
document.querySelectorAll("#nav a").forEach(a=>a.addEventListener("click",()=>$("#nav").classList.remove("open")));
async function loadRides(){
  const grid=$("#ridesGrid");
  try{
    const response=await fetch("content/rides/rides.json");
    if(!response.ok) throw new Error("No ride feed");
    const data=await response.json();
    const rides=Array.isArray(data) ? data : (data.items || []);
    const upcoming=rides.filter(r=>r.published!==false);
    if(!upcoming.length){grid.innerHTML='<div class="empty-state">No rides published yet. Check back soon for the next adventure.</div>';return;}
    grid.innerHTML=upcoming.map(r=>`
      <article class="ride-card">
        <img src="${escapeHtml(r.image||'https://images.unsplash.com/photo-1558981806-ec527fa84c39?auto=format&fit=crop&w=900&q=80')}" alt="${escapeHtml(r.title)}">
        <div class="ride-card-body">
          <div class="ride-meta">${escapeHtml(r.date||'Date to be announced')} · ${escapeHtml(r.location||'Destination TBA')}</div>
          <h3>${escapeHtml(r.title)}</h3>
          <p>${escapeHtml(r.description||'More ride details coming soon.')}</p>
          <a class="btn btn-outline" href="${escapeHtml(r.registration_url||'#contact')}" target="_blank" rel="noopener">${escapeHtml(r.button_label||'REGISTER / ENQUIRE')}</a>
        </div>
      </article>`).join("");
  }catch(e){grid.innerHTML='<div class="empty-state">No rides published yet. Add your first ride from the admin content editor.</div>';}
}
function escapeHtml(value){return String(value).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));}
$("#year").textContent=new Date().getFullYear();
loadRides();