const { dir } = require("console");
const {app, BrowserWindow, ipcMain} = require("electron");

const path = require("path");
const fs = require("fs").promises;

const CreateWindow = ()=>{
    const win = new BrowserWindow({
        width:600,
        height:800,
        webPreferences:{
            devTools:true,
            preload: path.join(__dirname, "preload.js"),
            nodeIntegration: false,
        }
    });

    win.loadFile("index.html");
};

app.whenReady().then(()=>{
    CreateWindow();

   ipcMain.handle("save-time", async (event, date)=>{
        try {
            const dekstop = app.getPath("desktop");

            let text = `Дата:${date.getDate().toString().padStart(2,'0')}.${(date.getMonth()+1).toString().padStart(2,'0')}.${date.getFullYear()}\nВремя:${date.getHours().toString().padStart(2,'0')}:${date.getMinutes().toString().padStart(2,'0')}:${date.getSeconds().toString().padStart(2,'0')}`;
            const folderName = "CuteFolder";
            const folderPath = path.join(dekstop,folderName);

            await fs.mkdir(folderPath,{recursive:true});

            const fileName = "time.txt";
            const filePath = path.join(folderPath,fileName);

            await fs.writeFile(filePath,text);

            return {
                success: true,
                path: filePath,
                folder: folderPath
            }

        } catch (error) {
            console.error("Ошибка ",error);
            return{
                success:false,
                error: error.message,
            }
        }
    });
});

app.on("window-all-closed",()=>{
    if(process.platform !== "darwin"){
        app.quit();
    }
});