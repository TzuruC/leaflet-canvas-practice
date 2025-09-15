// 建立地圖，啟用 Canvas 渲染
const map = L.map("map", {
    preferCanvas: true,
}).setView([25.033, 121.5654], 13);