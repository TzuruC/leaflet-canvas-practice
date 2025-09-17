function drawShipIconSog0(size, ctx, point, angle) {
    ctx.translate(point.x, point.y);
    // 旋轉圖型
    ctx.rotate(angle);
    // 繪製自定義圖案（箭頭形狀）
    ctx.beginPath();
    ctx.moveTo(-size / 2, -size * 1.2); // 左上角
    ctx.arc(0, -size * 1.2, size / 2, Math.PI, 0, false); // 橢圓形頂端
    ctx.lineTo(size / 2, -size * 1.2); // 右上角
    ctx.lineTo(size / 2, size * 0.6); // 右側拉長
    ctx.lineTo(0, size * 0.2); // 底部尖角向内
    ctx.lineTo(-size / 2, size * 0.6); // 左側拉長
    ctx.closePath(); // 關閉路徑

    ctx.fillStyle = point.TCMColor;
	ctx.fill();
}
function drawShipIcon(size, ctx, point, angle) {
    ctx.translate(point.x, point.y);
    // 旋轉圖型
    ctx.rotate(angle);
    // 繪製自定義圖案（箭頭形狀）
    ctx.beginPath();
    ctx.moveTo(0, -size * 1.5); // 頂點
    ctx.lineTo(size / 2, -size * 0.5); // 右上角
    ctx.lineTo(size / 2, size * 1.2); // 右側拉長
    ctx.lineTo(0, size * 0.6); // 底部尖角向内
    ctx.lineTo(-size / 2, size * 1.2); // 左側拉長
    ctx.lineTo(-size / 2, -size * 0.5); // 左上角
    ctx.closePath(); // 關閉路徑

    ctx.fillStyle = point.TCMColor;
	ctx.fill();
}


//
//  🚢 SOG >= 14 
// 
function drawNormalShip(size, ctx, point, angle) {
    // 移動原點到圖型中心
    ctx.translate(point.x, point.y);
    // 旋轉圖型
    ctx.rotate(angle);

    // 繪製自定義圖案（箭頭形狀）
    ctx.beginPath();
    ctx.moveTo(0, -size * 2);  // 尖端 (0, -size * 2)
    ctx.lineTo(-size * 0.5, -size * 1.25);  // 左上角，侧边更长
    ctx.lineTo(-size * 0.5, size * 2);   // 左侧边，侧边更长
    ctx.lineTo(-size * 0.25, size * 2.5);    // 左下角1
    ctx.lineTo(0, size * 2.5);               // 左下角2
    ctx.lineTo(size * 0.25, size * 2.5);     // 右下角2
    ctx.lineTo(size * 0.5, size * 2);   // 右下角1，稍有倾斜
    ctx.lineTo(size * 0.5, -size * 1.25);   // 右侧边，侧边更长
    ctx.closePath(); // 關閉路徑
    
    ctx.fillStyle = point.TCMColor;
	ctx.fill();
}

//
//  🚢 SOG 14 船
// 
function drawNormalShipSog0(size, ctx, point, angle) {
    // 移動原點到圖型中心
    ctx.translate(point.x, point.y);
    // 旋轉圖型
    ctx.rotate(angle);
    ctx.beginPath();
    // 绘制相对于中心点的图形
    ctx.arc(0, -size * 1.25, size * 0.5, Math.PI, 0, false);  // 半圆形尖端
    ctx.lineTo(size * 0.5, -size * 1.25);  // 连接到右上角
    ctx.lineTo(size * 0.5, size * 2);   // 右侧边，侧边更长
    ctx.lineTo(size * 0.25, size * 2.5);    // 右下角1
    ctx.lineTo(0, size * 2.5);               // 右下角2
    ctx.lineTo(-size * 0.25, size * 2.5);    // 左下角1
    ctx.lineTo(-size * 0.5, size * 2);   // 左侧边，侧边更长
    ctx.lineTo(-size * 0.5, -size * 1.25);   // 左上角，与半圆尖端连接
    ctx.closePath();

    
    ctx.fillStyle = point.TCMColor;
	ctx.fill();
}


//
//  🚢 散裝輪
// 
function drawNormalShipTwo(size, ctx, point, angle) {
    // 移動原點到圖型中心
    ctx.translate(point.x, point.y);
    // 旋轉圖型
    ctx.rotate(angle);


    let shipParams = {
        start : 7, // 繪製起點
        bl: 8,  // 船長
        width: 1,  // 船寬
        tl: 6.25,   // 船尾長
        tw: 0.7  // 船尾寬 = 0.7 船寬
    };

    ctx.beginPath();

    ctx.moveTo(0, -shipParams.start * size);
    ctx.quadraticCurveTo(1 * size, -shipParams.start * size, shipParams.width * size, -4 * size);
    ctx.lineTo(shipParams.width * size, 6 * size);
    ctx.lineTo(shipParams.width*0.75 * size, shipParams.tl * size);
    ctx.lineTo(-shipParams.width*0.75 * size, shipParams.tl * size);
    ctx.lineTo(-shipParams.width * size, 6 * size);
    ctx.lineTo(-shipParams.width * size, -4 * size);
    ctx.quadraticCurveTo(-1 * size, -shipParams.start * size, 0, -shipParams.start * size);
    ctx.lineTo(0, -shipParams.start * size);
    // Z
    ctx.closePath();    
    
    // 填色
    ctx.fillStyle = "#ED841E"; 
    ctx.fill();

    // 畫船機
    ctx.fillStyle = 'rgba(255, 255, 255, 0.8)';
    ctx.fillRect(-0.75 * size, 4 * size, 1.5 * size, 1 * size);

    ctx.fillStyle = 'rgba(0, 0, 0, 0.9)';
    ctx.fillRect(-0.325 * size, 4.5 * size, 0.625 * size, 0.625 * size);

    // 畫散裝 (x, y, width, height)
    ctx.fillStyle = '#E3A972';
    ctx.fillRect(-0.75 * size,1 * size, 1.5 * size, 1 * size);
    ctx.lineWidth = 1;           // 邊框寬度
    ctx.strokeStyle = '#eee';   // 邊框顏色
    ctx.strokeRect(-0.75 * size, 1 * size, 1.5 * size, 1 * size);

    ctx.fillStyle = '#E3A972';
    ctx.fillRect(-0.75* size, -2.5 * size, 1.5 * size, 3 * size);
    ctx.lineWidth = 1;           // 邊框寬度
    ctx.strokeStyle = '#eee';   // 邊框顏色
    ctx.strokeRect(-0.75 * size, -2.5 * size, 1.5 * size, 3 * size);
    
    ctx.fillStyle = '#E3A972';
    ctx.fillRect(-0.75 * size, -4 * size, 1.5 * size, 1 * size);
    ctx.lineWidth = 1;           // 邊框寬度
    ctx.strokeStyle = '#eee';   // 邊框顏色
    ctx.strokeRect(-0.75 * size, -4 * size, 1.5 * size, 1 * size);
}


function drawShipName(ctx, point) {
    ctx.strokeText(point.ShipName_EN, point.x + 25, point.y + -5);
    ctx.fillText(point.ShipName_EN, point.x + 25, point.y + -5);
}


//
//  🏷️ Zoom >= 14 時顯示文字標籤
// 
function drawShipLabel(ctx, point) {
    const offsetX = 65;      // 船體右側偏移
    const offsetY = -5;      // 船體上方偏移
    const paddingX = 8;      // 左右內距
    const paddingY = 4;      // 上下內距
    const radius = 2;        // 圓角半徑

    const x = point.x + offsetX;
    const y = point.y + offsetY;

    // 文字尺寸
    ctx.font = "16px sans-serif";
    const textWidth = ctx.measureText(point.ShipName_EN).width;
    const textHeight = 16;
    const labelWidth = textWidth + paddingX * 2;
    const labelHeight = textHeight + paddingY * 2;

    // 設定陰影
    ctx.shadowColor = 'rgba(0,0,0,0.3)';
    ctx.shadowBlur = 2;
    ctx.shadowOffsetX = 2;
    ctx.shadowOffsetY = 2;

    // 畫圓角矩形背景
    ctx.fillStyle = 'rgba(255,255,255,0.8)';
    ctx.beginPath();
    ctx.moveTo(x - labelWidth/2 + radius, y - labelHeight/2);
    ctx.lineTo(x + labelWidth/2 - radius, y - labelHeight/2);
    ctx.quadraticCurveTo(x + labelWidth/2, y - labelHeight/2, x + labelWidth/2, y - labelHeight/2 + radius);
    ctx.lineTo(x + labelWidth/2, y + labelHeight/2 - radius);
    ctx.quadraticCurveTo(x + labelWidth/2, y + labelHeight/2, x + labelWidth/2 - radius, y + labelHeight/2);
    ctx.lineTo(x - labelWidth/2 + radius, y + labelHeight/2);
    ctx.quadraticCurveTo(x - labelWidth/2, y + labelHeight/2, x - labelWidth/2, y + labelHeight/2 - radius);
    ctx.lineTo(x - labelWidth/2, y - labelHeight/2 + radius);
    ctx.quadraticCurveTo(x - labelWidth/2, y - labelHeight/2, x - labelWidth/2 + radius, y - labelHeight/2);
    ctx.closePath();
    ctx.fill();

    // 清除陰影設定
    ctx.shadowColor = 'transparent';
    ctx.shadowBlur = 0;
    ctx.shadowOffsetX = 0;
    ctx.shadowOffsetY = 0;

    // 畫文字
    ctx.fillStyle = "black";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.strokeText(point.ShipName_EN, x, y);
    ctx.fillText(point.ShipName_EN, x, y);
}



