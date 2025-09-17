


var CustomCanvasLayer = L.Layer.extend({
	    onAdd: function(map) {
	        this._map = map;

	        this._canvas = L.DomUtil.create('canvas', 'leaflet-layer');
	        this._canvas.width = map.getSize().x;
	        this._canvas.height = map.getSize().y;
	        var ctx = this._canvas.getContext('2d');

	        map.getPanes().overlayPane.appendChild(this._canvas);

	        //事件綁定
	        this._canvas.addEventListener('mousemove', this._onMouseMove.bind(this));

	        map.on('moveend', this._updateCanvas, this);
	        map.on('zoomend', this._updateCanvas, this);
	        map.on('resize', this._resizeCanvas, this);
	        this._updateCanvas();
	    },

	    onRemove: function(map) {
	        L.DomUtil.remove(this._canvas);
	        
	        this._canvas.removeEventListener('mousemove', this._onMouseMove.bind(this));
	        
	        map.off('moveend', this._updateCanvas, this);
	        map.off('zoomend', this._updateCanvas, this);
	        map.off('resize', this._resizeCanvas, this);
	    },

	    _resizeCanvas: function() {
	        var size = this._map.getSize();
	        this._canvas.width = size.x;
	        this._canvas.height = size.y;
	        this._updateCanvas();
	    },
	    _updateCanvas: function() {
	    	
	        var canvas = this._canvas;
	        var ctx = canvas.getContext('2d');
	        var size = this._map.getSize();

	        // 更新Canvas大小和位置
	        canvas.width = size.x;
	        canvas.height = size.y;
	        var canvasPos = this._map.containerPointToLayerPoint([0, 0]);
	        L.DomUtil.setPosition(canvas, canvasPos);

	        ctx.clearRect(0, 0, canvas.width, canvas.height);

	        // 計算每個標記的螢幕
	        var points = VesselData.map(vessel => {
	            var point = this._map.latLngToContainerPoint([vessel.Lat, vessel.Lng]);
	   
	            let TCMColor = "#842B00"; 
	           
	            
	            return {
	                x: point.x,
	                y: point.y,
	                InHdg: parseInt(vessel.Heading),
	                TCMColor : TCMColor,
	                Lat : vessel.Lat,
	                Lng : vessel.Lng,
	                IMO : vessel.IMO,
	                ShipName_EN : vessel.ShipName_EN,
	            };
	        });

	        // 根據y座標排序，避免文字重疊
	        points.sort((a, b) => a.y - b.y);

	        
	        //取得地圖等級
	        var zoomLevel = this._map.getZoom();
	        
	        // 初始化路徑陣列
	        this._shapePaths = [];
	        
	        var displayedLabels = [];
	        points.forEach(point => {
	            var tooClose = displayedLabels.some(label => {
	                var dx = label.x - point.x;
	                var dy = label.y - point.y;
	                return Math.sqrt(dx * dx + dy * dy) < 22; // 距離閥值，可以調整
	            });
	            
	            
	                displayedLabels.push(point);

	                // 设置旋转角度（弧度）
	                var angle = point.InHdg * Math.PI / 180;

	                // 保存現在Canvas狀態
	                ctx.save();
	                
	               

	                if (zoomLevel >= 14) {

						let baseZoom = 14;
						let baseSize = 10;
						let zoomDiff = zoomLevel - baseZoom;
						let size = baseSize * Math.pow(2, zoomDiff);
	                	
	                	// var size = 10;
	                	 
	                	if (point.Sog == 0) {	                		
	                		drawNormalShip0(size, ctx, point, angle);	                		
	                	}else{		                	
							drawNormalShipTwo(size, ctx, point, angle);	                		
	                	}
	                	
	                }else{
	                
	                	var size = 7; // 根據大小調整圖型大小

		                if (point.Sog == 0) {
		                	drawShipIconSog0(size, ctx, point, angle)
		                } else {
							drawShipIcon(size, ctx, point, angle)
		                	
		                }
	                	
	                }
	                
	                
	                
	                

	                // ctx.fillStyle = point.TCMColor;
	                // ctx.fill();
	                ctx.lineWidth = size * 0.2; // 調整邊框寬度
	                ctx.strokeStyle = 'white';
	                ctx.stroke();
	                // Canvas到初始狀態
	                ctx.restore();
	                
	                // 儲存圖型路徑，用於滑鼠事件監聽
	                var path = new Path2D();
	                path.rect(point.x - size, point.y - size, size * 2, size * 2);
	                this._shapePaths.push({ path, point });

	                
	            if (!tooClose) {
	                // 繪製文字
	            	
	            	ctx.lineWidth = 3;  // 描邊寬度
	                ctx.strokeStyle = 'white';  // 描邊顏色
	                ctx.fillStyle = 'blue';  // 填充顏色
	                ctx.font = '14px sans-serif';
	                if (zoomLevel >= 14) {
						// drawShipName(ctx,point);
						drawShipLabel(ctx,point);
	                }else{
	                	ctx.strokeText(point.ShipName_EN, point.x + 12, point.y + 1);
	 	                ctx.fillText(point.ShipName_EN, point.x + 12, point.y + 1);
	                }
	            }
	        });
	        
	    },
	    _onMouseMove: function(e) {
	        var rect = this._canvas.getBoundingClientRect();
	        var x = e.clientX - rect.left;
	        var y = e.clientY - rect.top;
	        
	        var ctx = this._canvas.getContext('2d');
	        //var isOverShape = this._shapePaths.some(path => ctx.isPointInPath(path, x, y));
	        var isOverShape = false;
	        var tooltipContent = '';

	        this._shapePaths.forEach(({ path, point }) => {
	            if (ctx.isPointInPath(path, x, y)) {
	                isOverShape = true;
	                tooltipContent = `${point.ShipName_EN} (${point.IMO})`;
	            }
	        });
	        
	        
	        //確認是否有在圖型上面
	        if (isOverShape) {
	            this._canvas.style.cursor = 'pointer';
	            if (!this._tooltip) {
	                this._tooltip = L.tooltip()
	                    .setLatLng(this._map.containerPointToLatLng([x, y]))
	                    .setContent(tooltipContent)
	                    .addTo(this._map);
	            } else {
	                this._tooltip
	                    .setLatLng(this._map.containerPointToLatLng([x, y]))
	                    .setContent(tooltipContent);
	            }
	        } else {
	            this._canvas.style.cursor = '';
	            if (this._tooltip) {
	                this._map.removeLayer(this._tooltip);
	                this._tooltip = null;
	            }
	        }
	        
	        
	    }
	});


//假渲染資料
var VesselData = [
{
	Lat: 25.033,
	Lng: 121.5654,
	Heading: 90,
	Sog: "10",
	IMO: "1234567",
	ShipName_EN: "Ever Glory"
},
{
	Lat: 25.035,
	Lng: 121.567,
	Heading: 270,
	Sog: "0",
	IMO: "7654321",
	ShipName_EN: "Ocean Peace"
}
];

var vesselLayer = new CustomCanvasLayer(VesselData);
vesselLayer.addTo(map);
vesselLayer._updateCanvas();
