const cfg=window.VENUE_CONFIG||{};const $=s=>document.querySelector(s);const digits=v=>String(v||"").replace(/\D/g,"");const phone=cfg.phone||"+917704977477";const whatsapp=digits(cfg.whatsapp||phone);const name=cfg.name||"Golden Fairy";document.querySelectorAll("[data-name]").forEach(e=>e.textContent=name);document.querySelectorAll("[data-address]").forEach(e=>e.textContent=cfg.address||"Porter Ganj, Lucknow Road, Gonda");document.querySelectorAll("[data-phone]").forEach(e=>{e.href=`tel:${phone}`;e.textContent=cfg.phoneDisplay||phone});document.querySelectorAll("[data-email]").forEach(e=>{if(cfg.email){e.href=`mailto:${cfg.email}`;e.textContent=cfg.email}});const wa=`https://wa.me/${whatsapp}`;document.querySelectorAll("[data-wa]").forEach(e=>e.href=`${wa}?text=${encodeURIComponent(`Hello ${name}, I would like to enquire about booking your venue.`)}`);document.querySelectorAll("[data-map]").forEach(e=>{if(cfg.googleMaps)e.href=cfg.googleMaps});if(cfg.mapEmbed)$("[data-map-frame]").src=cfg.mapEmbed;$("#year").textContent=new Date().getFullYear();const form=$("#bookingForm");form.addEventListener("submit",e=>{e.preventDefault();const d=new FormData(form);const msg=[`Hello ${name}, I would like to enquire about booking your venue.`,`Name: ${d.get("name")}`,`Event: ${d.get("event")}`,`Expected guests: ${d.get("guests")}`,`Event date: ${d.get("date")}`,`Contact number: ${d.get("mobile")||"Not provided"}`,`Message: ${d.get("message")||"Please share availability and package details."}`].join("\n");window.open(`${wa}?text=${encodeURIComponent(msg)}`,"_blank","noopener")});$("#hamb").addEventListener("click",()=>$("#nav").classList.toggle("open"));document.querySelectorAll("#nav a").forEach(a=>a.addEventListener("click",()=>$("#nav").classList.remove("open")));form.querySelector('[name="date"]').min=new Date().toISOString().slice(0,10);

// Hotel room booking enquiry: open WhatsApp with guest stay details.
const roomForm = $("#roomForm");
if(roomForm){
  const inDate=roomForm.querySelector('[name="checkin"]');
  const outDate=roomForm.querySelector('[name="checkout"]');
  const today=new Date().toISOString().slice(0,10);
  inDate.min=today; outDate.min=today;
  inDate.addEventListener("change",()=>{outDate.min=inDate.value;if(outDate.value && outDate.value<=inDate.value)outDate.value="";});
  roomForm.addEventListener("submit",e=>{
    e.preventDefault();
    const d=new FormData(roomForm);
    if(d.get("checkout")<=d.get("checkin")){alert("Check-out date must be after check-in date.");return;}
    const msg=[
      `Hello ${name}, I would like to enquire about a hotel room booking.`,
      `Guest name: ${d.get("guest")}`,
      `Check-in: ${d.get("checkin")}`,
      `Check-out: ${d.get("checkout")}`,
      `Room type: ${d.get("room")}`,
      `Guests: ${d.get("roomguests")}`,
      `Mobile: ${d.get("guestmobile")||"Not provided"}`,
      `Special request: ${d.get("request")||"None"}`,
      "Please share room availability and tariff."
    ].join("\\n");
    window.open(`${waBase}?text=${encodeURIComponent(msg)}`,"_blank","noopener");
  });
}
