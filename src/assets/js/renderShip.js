// 自訂 Canvas Layer
const CustomPatternLayer = L.Layer.extend({
    initialize: function (data) {
        this.data = data; // 你要渲染的座標、角度、型態資料
    },

    onAdd: function (map) {
        this._map = map;
        this._canvas = L.DomUtil.create('canvas', 'leaflet-canvas-layer');
        this._ctx = this._canvas.getContext('2d');

        // 將 Canvas 加到地圖 overlayPane
        const pane = map.getPane('overlayPane');
        pane.appendChild(this._canvas);

        map.on('move', this._reset, this);
        this._reset();
    },

    onRemove: function (map) {
        map.getPane('overlayPane').removeChild(this._canvas);
        map.off('move', this._reset, this);
    },

    _reset: function () {
        const size = this._map.getSize();

        this._canvas.width = size.x;
        this._canvas.height = size.y;

        this._ctx.clearRect(0, 0, size.x, size.y);

        this._drawPattern();
    },

    _drawPattern: function () {
        this.data.forEach(item => {
            // item = {lat, lng, angle, type}
            const point = this._map.latLngToLayerPoint([item.lat, item.lng]);
            const x = Math.round(point.x);
            const y = Math.round(point.y);

            this._ctx.save();
            this._ctx.translate(x, y);
            this._ctx.rotate((item.angle || 0) * Math.PI / 180);


            // 依照 type 畫 pattern
            if (item.type === 'triangle') {
                this._ctx.fillStyle = 'red';
                this._ctx.beginPath();
                this._ctx.moveTo(0, -10);
                this._ctx.lineTo(10, 10);
                this._ctx.lineTo(-10, 10);
                this._ctx.closePath();
                this._ctx.fill();
            } else if (item.type === 'circle') {
                this._ctx.fillStyle = 'blue';
                this._ctx.beginPath();
                this._ctx.arc(0, 0, 8, 0, Math.PI * 2);
                this._ctx.fill();
            } else if (item.type === 'shipOnMove') {
                this._ctx.beginPath();
                this._ctx.moveTo(0, -40);
                this._ctx.lineTo(20, -20);
                this._ctx.lineTo(20, 40);
                this._ctx.lineTo(0, 20);
                this._ctx.lineTo(-20, 40);
                this._ctx.lineTo(-20, -20);
                this._ctx.lineTo(0, -40);
                this._ctx.closePath();
                this._ctx.fill();
            } else if (item.type === 'shipStop') {
                this._ctx.beginPath();
                this._ctx.lineTo(20, -20);
                this._ctx.lineTo(20, 40);
                this._ctx.lineTo(0, 20);
                this._ctx.lineTo(-20, 40);
                this._ctx.lineTo(-20, -20);
                this._ctx.bezierCurveTo(-20, -50, 20, -50, 20, -20);
                this._ctx.closePath();
                this._ctx.fill();
            }

            this._ctx.restore();
        });
    }

});
// 綁定事件

// 使用
const patternData = [
    { lat: 20.033, lng: 121.5654, angle: 0, type: 'shipOnMove' },
    { lat: 25.034, lng: 121.566, angle: 45, type: 'shipStop' },
];

const patternLayer = new CustomPatternLayer(patternData);
patternLayer.addTo(map);
map.on('move zoom', patternLayer._reset, patternLayer);

// 在 Canvas 上畫 Circle

const circle = L.circle([25.033, 121.5654], {
    radius: 500, // 半徑：500 公尺
    color: "red",
    fillColor: "#f03",
    fillOpacity: 0.3,
})

// 在 Canvas 上畫 CircleMarker
const circleMarker = L.circleMarker([25.033, 121.5654], {
    radius: 12,
    fillColor: "red",
    color: "black",
    weight: 2,
    opacity: 1,
    fillOpacity: 0.8,
})

// 地圖 14 以上顯示Circle，14 以下顯示 CircleMarker
function updateCircle() {
    if (map.getZoom() >= 14) {
        circleMarker.remove();
        circle.addTo(map);
    } else {
        circle.remove();
        circleMarker.addTo(map);
    }
}

map.on("zoomend", updateCircle);
updateCircle();