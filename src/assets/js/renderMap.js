// 建立地圖，啟用 Canvas 渲染
const map = L.map("map", {
  preferCanvas: true,
}).setView([25.033, 121.5654], 13);

// window.map = L.map("map").setView([25.0330, 121.5654], 13);

// L.vectorGrid.protobuf("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.pbf", {
//   vectorTileLayerStyles: {
//     // 設定不同圖層樣式
//     roads: { color: 'blue', weight: 1 },
//     water: { fillColor: 'lightblue', fill: true }
//   }
// }).addTo(map);