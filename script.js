const pageNames={dashboard:"Panel general",quote:"Nueva cotización",routes:"Gestión de rutas",clients:"Gestión de clientes",history:"Historial de cotizaciones",detail:"Detalle de cotización",settings:"Configuración",video:"Video demostrativo"};
const login=document.getElementById("login-screen"),app=document.getElementById("app"),sidebar=document.getElementById("sidebar"),toast=document.getElementById("toast");
function showToast(message){toast.textContent=message;toast.classList.add("show");clearTimeout(showToast.timer);showToast.timer=setTimeout(()=>toast.classList.remove("show"),2600)}
function go(page){
 if(page==="login"){app.classList.add("hidden");login.classList.remove("hidden");sidebar.classList.remove("open");return}
 login.classList.add("hidden");app.classList.remove("hidden");
 document.querySelectorAll(".page").forEach(p=>p.classList.toggle("active",p.id==="page-"+page));
 document.querySelectorAll(".nav-item").forEach(b=>b.classList.toggle("active",b.dataset.page===page));
 document.getElementById("breadcrumb").textContent=pageNames[page]||"Panel general";
 sidebar.classList.remove("open");window.scrollTo({top:0,behavior:"smooth"});
}
document.addEventListener("click",e=>{const b=e.target.closest("[data-page]");if(b){e.preventDefault();go(b.dataset.page)}});
document.getElementById("mobile-menu").addEventListener("click",()=>sidebar.classList.toggle("open"));
document.getElementById("quote-form").addEventListener("submit",e=>{e.preventDefault();go("detail");showToast("Vista de resumen demostrativa. No se guardaron datos.")});
document.getElementById("add-client").addEventListener("click",()=>showToast("La creación de clientes está representada de forma visual."));
function filterTable(inputId,tbodyId){const input=document.getElementById(inputId),body=document.getElementById(tbodyId);if(!input||!body)return;input.addEventListener("input",()=>{const q=input.value.toLowerCase();body.querySelectorAll("tr").forEach(row=>row.style.display=row.textContent.toLowerCase().includes(q)?"":"none")})}
filterTable("route-search","routes-body");filterTable("client-search","clients-body");filterTable("history-search","history-body");
document.getElementById("history-status").addEventListener("change",e=>{const val=e.target.value;document.querySelectorAll("#history-body tr").forEach(row=>row.style.display=!val||row.cells[3].textContent.trim()===val?"":"none")});
document.getElementById("load-video").addEventListener("click",()=>{
 const raw=document.getElementById("video-url").value.trim();let id="";
 try{const u=new URL(raw);if(u.hostname.includes("youtu.be"))id=u.pathname.slice(1);else if(u.hostname.includes("youtube.com"))id=u.searchParams.get("v")||u.pathname.split("/").filter(Boolean).pop()}catch(e){id=raw}
 if(!id){showToast("Ingresa una URL o ID válido de YouTube.");return}
 const frame=document.getElementById("video-frame");frame.innerHTML=`<iframe src="https://www.youtube.com/embed/${encodeURIComponent(id)}" title="Video demostrativo de RateTrack" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>`;frame.classList.remove("hidden");showToast("Video insertado en la vista de demostración.")
});
