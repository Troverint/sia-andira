// Contoh untuk https://sia-andira.tantoon.my.id setelah izin server diterbitkan.
// Impor dari app.js. Jangan jalankan penulisan ke Blob dan Andira sekaligus.
// await masuk('sales'); const {lots,orders}=await baca(); await keluar();
// roles: sales, finance, gudang, manajer, admin, akuntansi, treasury, auditor
const url="https://sia-andira.andira-public-demo.workers.dev/api/v1/";
let token="";
async function api(path,body){
 const headers={"X-Andira-Client":"portal"};
 if(token)headers["X-Andira-Session"]=token;
 if(body)headers["Content-Type"]="application/json";
 const response=await fetch(url+path,{method:body?"POST":"GET",headers,credentials:"omit",cache:"no-store",body:body?JSON.stringify(body):undefined});
 const result=await response.json();
 if(!response.ok)throw Error(result.message||String(response.status));
 return result
}
export async function masuk(demoRole){
 if(token)await keluar();
 token=(await api("auth/login",{demoRole})).session;
 return api("auth/me");
}
export const baca=()=>api("sales");
export const laporan=asOf=>api("sales/reports?asOf="+encodeURIComponent(asOf));
export function simpan(action,data){
 if(!/^[a-z-]+$/.test(action)||!data?.reference||!data?.date)throw Error("Periksa tindakan, reference dan date.");
 return api("sales/"+action,data)
}
export async function keluar(){try{if(token)await api("auth/logout",{})}finally{token=""}}
// Contoh format, gunakan ID dari baca() dan tanggal periode yang terbuka.
// simpan("orders",{reference:"SO-01",date:"2027-01-31",lines:[{contractId:123,qty:"10"}]})
// Peran ditentukan sesi. Jangan memakai ?role= atau /api/v1/action.
// lots[].free adalah saldo bebas setelah reservasi. Jangan kurangi reservasi lagi.
// Hanya lot yang dirilis QC. Jangan memanggil add_stock untuk menduplikasi stok.
// Untuk respons tidak pasti, periksa nomor asal sebelum mencoba kembali.

