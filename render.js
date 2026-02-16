function updateTime(){
    const now = new Date();
    const date = now.getDate().toString().padStart(2,'0') +"."+ (+now.getMonth()+1).toString().padStart(2,'0') +"."+ now.getFullYear() + "";
    const time = `${now.getHours().toString().padStart(2,'0')}:${now.getMinutes().toString().padStart(2,'0')}:${now.getSeconds().toString().padStart(2,'0')}`;
    document.getElementById("date").innerHTML = date;
    document.getElementById("time").innerHTML = time;
}
const btn = document.getElementById("save");

async function saveFile() {
    const now = new Date();
    try {
        const result = await window.electronAPI.saveTime(now);
        console.log(result.success);
    } catch (error) {
        console.log("Ошибка "+ error.message);
    }
    
}

btn.onclick = saveFile;


updateTime();
setInterval(updateTime,1000);