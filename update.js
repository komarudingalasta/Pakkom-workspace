let updateRegistration, checking=false, applying=false, lastCheck=0;
const updateBanner=el('aside',undefined,'update-banner');updateBanner.hidden=true;updateBanner.setAttribute('role','status');document.body.append(updateBanner);
function offerUpdate(){if(applying)return;updateBanner.replaceChildren(el('strong','Pembaruan aplikasi tersedia'),el('p','Simpan pekerjaan, lalu perbarui saat siap.'),btn('Perbarui sekarang',applyUpdate,'primary'),btn('Nanti',()=>{updateBanner.hidden=true}));updateBanner.hidden=false;}
async function checkUpdate(manual=false){
 if(!('serviceWorker'in navigator)){if(manual)alert('Service Worker tidak didukung.');return;}
 if(checking||applying)return;if(!manual&&Date.now()-lastCheck<60000)return;
 checking=true;lastCheck=Date.now();try{
 updateRegistration=updateRegistration||await navigator.serviceWorker.getRegistration();if(!updateRegistration)throw Error();
 const response=await fetch('./version.json?fresh='+Date.now(),{cache:'no-store'});if(!response.ok)throw Error();const remote=await response.json();await updateRegistration.update();if(updateRegistration.waiting&&navigator.serviceWorker.controller)offerUpdate();else if(manual)alert(updateRegistration.installing?'Pembaruan sedang diperiksa atau diunduh. Notifikasi akan muncul saat siap.':(remote.version==='1.4.4'?'Versi server dan aplikasi sama: 1.4.4.':'Versi server: '+remote.version+'. Belum siap dipasang. Gunakan Pemulihan update jika tetap gagal.'));
 }catch{if(manual)alert('Tidak dapat memeriksa pembaruan. Pastikan koneksi internet aktif.');}finally{checking=false;}
}
async function applyUpdate(){
 if(applying||busy||document.querySelector('dialog[open]'))return alert('Selesaikan dialog atau proses penyimpanan dahulu.');
 if(!confirm('Perbarui aplikasi sekarang? Vault mungkin perlu dibuka kembali.'))return;
 applying=true;const nodes=[document.querySelector('header'),main,$('nav'),updateBanner];nodes.forEach(n=>n.inert=true);
 await queue;if(failed){applying=false;nodes.forEach(n=>n.inert=false);return alert('Penyimpanan gagal. Buat cadangan dahulu.');}
 if(!updateRegistration?.waiting){applying=false;nodes.forEach(n=>n.inert=false);return location.reload();}
 updateBanner.replaceChildren(el('p','Memasang pembaruan…'));updateRegistration.waiting.postMessage('ACTIVATE');
 setTimeout(()=>{if(applying){applying=false;nodes.forEach(n=>n.inert=false);offerUpdate();}},15000);
}
if('serviceWorker'in navigator){
 navigator.serviceWorker.addEventListener('controllerchange',()=>{if(applying)location.reload();else if(updateRegistration)offerUpdate();});
 navigator.serviceWorker.register('./sw.js',{updateViaCache:'none'}).then(r=>{
 updateRegistration=r;const watch=w=>{if(!w)return;const ready=()=>{if(w.state==='installed'&&navigator.serviceWorker.controller)offerUpdate();};w.addEventListener('statechange',ready);ready();};
 r.addEventListener('updatefound',()=>watch(r.installing));watch(r.installing);if(r.waiting&&navigator.serviceWorker.controller)offerUpdate();checkUpdate();
 }).catch(()=>{});
 document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='visible')checkUpdate();});window.addEventListener('pageshow',()=>checkUpdate());window.addEventListener('online',()=>checkUpdate());
}
