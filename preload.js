const {contextBridge, ipcRenderer} = require("electron");

contextBridge.exposeInMainWorld("electronAPI",{
    saveTime: (data) => ipcRenderer.invoke('save-time',data),
});