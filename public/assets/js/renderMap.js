// 建立地圖，啟用 Canvas 渲染
const map = L.map("map", {
  preferCanvas: true,
}).setView([22.55006, 120.30742], 18);

// <!-- 加比例尺-->
  L.control
    .scale({
      metric: true, // 顯示公尺
      imperial: false, // 不顯示英制
    })
    .addTo(map);

//// 檢查縮放地圖的實際倍率
// const currentZoom = map.getZoom();  // 目前地圖 zoom
// const baseZoom = 13;                 // 你定義的 base zoom
// const scale = map.getZoomScale(currentZoom, baseZoom);
// console.log(scale);


// window.map = L.map("map").setView([25.0330, 121.5654], 13);

// L.vectorGrid.protobuf("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.pbf", {
//   vectorTileLayerStyles: {
//     // 設定不同圖層樣式
//     roads: { color: 'blue', weight: 1 },
//     water: { fillColor: 'lightblue', fill: true }
//   }
// }).addTo(map);