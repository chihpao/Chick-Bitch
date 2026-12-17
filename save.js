const key='chick-bitch:tata:1'
const pet={hunger:80,happiness:70,energy:90,fish:0,best:0}
function readPet(){
  try{
    const data=JSON.parse(localStorage.getItem(key)||'{}')
    for(const k of Object.keys(pet)) if(Number.isFinite(data[k])) pet[k]=Math.max(0,data[k])
  }catch{}
}
function savePet(){
  try{localStorage.setItem(key,JSON.stringify(pet))}
  catch{document.getElementById('note')?.replaceChildren('無法儲存，進度只保留至離開本頁。')}
}
readPet()
if('serviceWorker' in navigator) navigator.serviceWorker.register('./service-worker.js')
