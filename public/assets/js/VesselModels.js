// 將所有船的模型預設為 400m (符合最大貨櫃輪長度，之後 scale 只要考慮縮小倍率)
// 在 Leaflet zoom 14 時，100 m ≈ 3.2 px，400m 大約為 13 px 長

// 以下分為 Icon SOG = 0 、 Icon SOG != 0 、 Normal SOG = 0 、 Normal SOG != 0 
// Normal 中又細分 default 、 Bulk 、 Container 、 Gas
// 最後是標籤 label 的 canvas 模型


// Ship Icon
// ＝＝＝＝＝＝＝＝＝＝＝＝＝＝＝＝＝＝＝＝＝＝＝＝＝＝＝＝＝＝＝＝＝＝＝＝＝＝＝＝＝

//
//  🚢 Icon SOG = 0
// 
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

//
//  🚢 Icon SOG != 0
//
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

// Ship 實際大小
// ＝＝＝＝＝＝＝＝＝＝＝＝＝＝＝＝＝＝＝＝＝＝＝＝＝＝＝＝＝＝＝＝＝＝＝＝＝＝＝＝＝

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
//  🚢 預設船模型 Default
// 
function drawNormalShipDefault(size, ctx, point, angle) {
    // 移動原點到圖型中心
    ctx.translate(point.x, point.y);
    // 旋轉圖型
    ctx.rotate(angle);

    ctx.beginPath();
    ctx.moveTo(0 * size, -1.5 * size);
    ctx.quadraticCurveTo(0.1 * size, -1.5 * size, 0.2 * size, -1.2 * size);
    ctx.lineTo(0.2 * size, 1.45 * size);
    ctx.lineTo(0.15 * size, 1.5 * size);
    ctx.lineTo(-0.15 * size, 1.5 * size);
    ctx.lineTo(-0.2 * size, 1.45 * size);
    ctx.lineTo(-0.2 * size, -1.2 * size);
    ctx.quadraticCurveTo(-0.1 * size, -1.5 * size, 0 * size, -1.5 * size); 
    
    // 填色
    ctx.fillStyle = "#ED841E"; 
    ctx.fill();
    ctx.strokeStyle = "white";
    ctx.lineWidth = 0.75;
    ctx.stroke();
    // 畫船機 (x, y, width, height)
    ctx.fillStyle = 'rgba(255, 255, 255, 0.8)';
    ctx.fillRect(-0.15 * size, 1 * size, 0.3 * size, 0.3 * size);

    ctx.fillStyle = '#4E3C2A';
    ctx.fillRect(-0.0625 * size, 1.2 * size, 0.12 * size, 0.1 * size);

}


//
//  🚢 散裝輪 Bulk
// 
function drawNormalShipBulk(size, ctx, point, angle) {
    // 移動原點到圖型中心
    ctx.translate(point.x, point.y);
    // 旋轉圖型
    ctx.rotate(angle);


    ctx.beginPath();
    ctx.moveTo(0 * size, -1.5 * size);
    ctx.quadraticCurveTo(0.1 * size, -1.5 * size, 0.2 * size, -1.2 * size);
    ctx.lineTo(0.2 * size, 1.45 * size);
    ctx.lineTo(0.15 * size, 1.5 * size);
    ctx.lineTo(-0.15 * size, 1.5 * size);
    ctx.lineTo(-0.2 * size, 1.45 * size);
    ctx.lineTo(-0.2 * size, -1.2 * size);
    ctx.quadraticCurveTo(-0.1 * size, -1.5 * size, 0 * size, -1.5 * size); 
    
    // 填色
    ctx.fillStyle = "#AACB15"; 
    ctx.fill();
    ctx.strokeStyle = "white";
    ctx.lineWidth = 0.75;
    ctx.stroke();
    // 畫船機 (x, y, width, height)
    ctx.fillStyle = 'rgba(255, 255, 255, 1)';
    ctx.fillRect(-0.15 * size, 1 * size, 0.3 * size, 0.3 * size);

    ctx.fillStyle = '#4E3C2A';
    ctx.fillRect(-0.0625 * size, 1.2 * size, 0.12 * size, 0.1 * size);

    // 畫散裝 (x, y, width, height)
    ctx.fillStyle = 'rgba(255, 255, 255, 0.8)';
    ctx.fillRect(-0.15 * size, -1 * size, 0.3 * size, 0.2 * size);
    ctx.lineWidth = 0.25;           // 邊框寬度
    ctx.strokeStyle = '#eee';   // 邊框顏色
    ctx.strokeRect(-0.15 * size, -1 * size, 0.3 * size, 0.2 * size);

    ctx.fillStyle = 'rgba(255, 255, 255, 0.8)';
    ctx.fillRect(-0.15 * size, -0.65 * size, 0.3 * size, 1.2 * size);
    ctx.lineWidth = 0.25;           // 邊框寬度
    ctx.strokeStyle = '#eee';   // 邊框顏色
    ctx.strokeRect(-0.15 * size, -0.65 * size, 0.3 * size, 1.2 * size);
    
    ctx.fillStyle = 'rgba(255, 255, 255, 0.8)';
    ctx.fillRect(-0.15 * size, 0.675 * size, 0.3 * size, 0.2 * size);
    ctx.lineWidth = 0.25;           // 邊框寬度
    ctx.strokeStyle = '#eee';   // 邊框顏色
    ctx.strokeRect(-0.15 * size, 0.675 * size, 0.3 * size, 0.2 * size);
}


//
//  🚢 液態氣體輪 LNG
// 
function drawNormalShipLNG(size, ctx, point, angle) {
    // 移動原點到圖型中心
    ctx.translate(point.x, point.y);
    // 旋轉圖型
    ctx.rotate(angle);

    let shipParams = {
        width:5.3,
        length:33.5,
    }


    ctx.beginPath();
    ctx.moveTo(0 * size, -shipParams.length * 0.05 * size);
    ctx.quadraticCurveTo(0.1 * size, -shipParams.length * 0.05 * size, shipParams.width * 0.05 * size, -1.2 * size);
    ctx.lineTo(shipParams.width * 0.05 * size, shipParams.length * 0.05 * 0.96 * size);
    ctx.lineTo(0.15 * size, shipParams.length * 0.05 * size);
    ctx.lineTo(-0.15 * size, shipParams.length * 0.05 * size);
    ctx.lineTo(-shipParams.width * 0.05 * size, shipParams.length * 0.05 * 0.96 * size);
    ctx.lineTo(-shipParams.width * 0.05 * size, -1.2 * size);
    ctx.quadraticCurveTo(-0.1 * size, -shipParams.length * 0.05 * size, 0 * size, -shipParams.length * 0.05 * size); 
    
    // 填色
    ctx.fillStyle = "#FFBF04"; 
    ctx.fill();
    ctx.strokeStyle = "white";
    ctx.lineWidth = 0.75;
    ctx.stroke();
    // 畫船機 (x, y, width, height)
    ctx.fillStyle = 'rgba(255, 255, 255, 0.8)';
    ctx.fillRect(-0.15 * size, 1 * size, 0.3 * size, 0.3 * size);

    ctx.fillStyle = '#4E3C2A';
    ctx.fillRect(-0.0625 * size, 1.2 * size, 0.12 * size, 0.1 * size);

    // 畫氣球 (x, y, 圓半徑, startAngle, endAngle, anticlockwise);
    
    for (let i = 0; i < 4; i++) {
        let y = -0.9 + i * 0.5;
        // 外圓
        ctx.beginPath();
        ctx.arc(0 * size, y * size, shipParams.width * 0.05 * 0.8 * size, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(255, 255, 255, 0.6)';
        ctx.fill();
        ctx.stroke();
    }
    for (let j = 0; j < 4; j++) {
        
        let y = -0.9 + j * 0.5;
        // 內圓（更小，中心相同）
        ctx.beginPath();
        ctx.arc(0 * size, y * size, shipParams.width * 0.005 * 0.8 * size, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(255, 255, 255, 0.8)'; // 內圓顏色，可自訂
        // ctx.fill();
        ctx.stroke();
    }
}

//
//  🚢 貨櫃輪 Cargo
// 
function drawNormalShipCargo(size, ctx, point, angle) {
    // 移動原點到圖型中心
    ctx.translate(point.x, point.y);
    // 旋轉圖型
    ctx.rotate(angle);


    ctx.beginPath();
    ctx.moveTo(0 * size, -1.5 * size);
    ctx.quadraticCurveTo(0.1 * size, -1.5 * size, 0.2 * size, -1.2 * size);
    ctx.lineTo(0.2 * size, 1.45 * size);
    ctx.lineTo(0.15 * size, 1.5 * size);
    ctx.lineTo(-0.15 * size, 1.5 * size);
    ctx.lineTo(-0.2 * size, 1.45 * size);
    ctx.lineTo(-0.2 * size, -1.2 * size);
    ctx.quadraticCurveTo(-0.1 * size, -1.5 * size, 0 * size, -1.5 * size); 
    
    // 填色
    ctx.fillStyle = "#f25748"; 
    ctx.fill();
    ctx.strokeStyle = "white";
    ctx.lineWidth = 0.75;
    ctx.stroke(); 

    // 畫貨櫃 (x, y, width, height)
    const containerColors = [
    "rgba(227, 169, 114, 0.7)",
    "rgba(255, 255, 255, 0.7)",
    "rgba(255, 0, 110, 0.7)",  
    "rgba(136, 255, 239, 0.7)", 
    "rgba(251, 86, 7, 0.7)",   
    "rgba(255, 214, 10, 0.7)"  
];

let colorIndex = 0;

// 前貨櫃
for (let j = 0; j < 6; j++) {
    let y = -1.15 + j * 0.215;
    for (let i = 0; i < 4; i++) {
        let x = -0.15 + i * 0.08;
        if (colorIndex >= containerColors.length) colorIndex = 0;
        let color = containerColors[colorIndex];        
        colorIndex++;
        ctx.fillStyle = color;
        ctx.fillRect(x * size, y * size, 0.0625 * size, 0.2 * size);
        ctx.lineWidth = 0.25;        
        ctx.strokeStyle = '#eee';
        ctx.strokeRect(x * size, y * size, 0.0625 * size, 0.2 * size);
    } 
}

// 後貨櫃
for (let j = 0; j < 5; j++) {
    let y = 0.17 + j * 0.215;
    for (let i = 0; i < 4; i++) {            
        let x = -0.15 + i * 0.08;
        if (colorIndex >= containerColors.length) colorIndex = 0;
        let color = containerColors[colorIndex];        
        colorIndex++;
        ctx.fillStyle = color;
        ctx.fillRect(x * size, y * size, 0.0625 * size, 0.2 * size);
        ctx.lineWidth = 0.25;        
        ctx.strokeStyle = '#eee';
        ctx.strokeRect(x * size, y * size, 0.0625 * size, 0.2 * size);
    } 
}


    // 畫船機 (x, y, width, height)
    ctx.fillStyle = 'rgba(255, 255, 255, 0.8)';
    ctx.fillRect(-0.16 * size, 1.285 * size, 0.33 * size, 0.15 * size);

    ctx.fillStyle = '#4E3C2A';
    ctx.fillRect(-0.05 * size, 1.35 * size, 0.11 * size, 0.08 * size);
    
}

function drawShipName(ctx, point) {
    ctx.strokeText(point.ShipName_EN, point.x + 25, point.y + -5);
    ctx.fillText(point.ShipName_EN, point.x + 25, point.y + -5);
}



// Label 標籤繪製
// ＝＝＝＝＝＝＝＝＝＝＝＝＝＝＝＝＝＝＝＝＝＝＝＝＝＝＝＝＝＝＝＝＝＝＝＝＝＝＝＝＝

//
//  🏷️ Zoom >= 14 時顯示文字標籤
// 
function drawShipLabel(ctx, point) {
    // 偏移位置
    const offsetX = 65;     
    const offsetY = -10;     

    // 上下左右 padding
    const paddingTop = 8;
    const paddingBottom = 0;
    const paddingLeft = 8;
    const paddingRight = 16;
    const rightShrink = 24;  // 下邊比上邊短的量，形成倒梯形

    const x = point.x + offsetX;
    const y = point.y + offsetY;

    // 文字尺寸
    ctx.font = "16px sans-serif";
    const textWidth = ctx.measureText(point.ShipName_EN).width;
    const textHeight = 16;

    const topWidth = textWidth + paddingLeft + paddingRight;
    const bottomWidth = topWidth - rightShrink;
    const labelHeight = textHeight + paddingTop + paddingBottom;

    // 設定陰影
    ctx.shadowColor = 'rgba(0,0,0,0.3)';
    ctx.shadowBlur = 1;
    ctx.shadowOffsetX = 1;
    ctx.shadowOffsetY = 1;

    // 畫倒梯形（左直角、右斜角）
    ctx.fillStyle = 'rgba(255,255,255,0.8)';
    ctx.beginPath();
    ctx.moveTo(x - topWidth / 2, y - labelHeight / 2);           // 左上
    ctx.lineTo(x + topWidth / 2, y - labelHeight / 2);           // 右上
    ctx.lineTo(x + bottomWidth / 2, y + labelHeight / 2);        // 右下
    ctx.lineTo(x - topWidth / 2, y + labelHeight / 2);           // 左下
    ctx.closePath();
    ctx.fill();

    // 清除陰影
    ctx.shadowColor = 'transparent';
    ctx.shadowBlur = 0;
    ctx.shadowOffsetX = 0;
    ctx.shadowOffsetY = 0;

    // 畫文字
    ctx.fillStyle = "black";
    ctx.font = "bold 14px sans-serif";
    ctx.textAlign = "left";
    ctx.textBaseline = "middle";
    const textX = x - topWidth / 2 + paddingLeft; // 文字起點 = 倒梯形左側 + paddingLeft
    ctx.strokeText(point.ShipName_EN, textX, y);
    ctx.fillText(point.ShipName_EN, textX, y);
}

function drawShipComplexLabel(ctx, point) {
    const offsetX = 65;     
    const offsetY = -10;     

    const paddingTop = 10;
    const paddingBottom = 0;
    const paddingLeft = 28;
    const paddingRight = 16;
    const rightShrink = 24;

    const x = point.x + offsetX;
    const y = point.y + offsetY;

    ctx.font = "16px sans-serif";
    const textWidth = ctx.measureText(point.ShipName_EN).width;
    const textHeight = 14;

    const topWidth = textWidth + paddingLeft + paddingRight;
    const bottomWidth = topWidth - rightShrink;
    const labelHeight = textHeight + paddingTop + paddingBottom;

    // 設定陰影
    ctx.shadowColor = 'rgba(0,0,0,0.3)';
    ctx.shadowBlur = 1;
    ctx.shadowOffsetX = 1;
    ctx.shadowOffsetY = 1;

    // 畫倒梯形
    switch (point.ShipStatus) {
        case '航行中':
            ctx.fillStyle = 'rgba(203, 236, 255, 0.8)';
            break;
        case '異常':
            ctx.fillStyle = 'rgba(255, 237, 178, 0.8)';
            break;
    
        default:
            ctx.fillStyle = 'rgba(255,255,255,0.8)';
            break;
    }
    
    ctx.beginPath();
    ctx.moveTo(x - topWidth / 2, y - labelHeight / 2);
    ctx.lineTo(x + topWidth / 2, y - labelHeight / 2);
    ctx.lineTo(x + bottomWidth / 2, y + labelHeight / 2);
    ctx.lineTo(x - topWidth / 2, y + labelHeight / 2);
    ctx.closePath();
    ctx.fill();

    // 清除陰影
    ctx.shadowColor = 'transparent';
    ctx.shadowBlur = 0;
    ctx.shadowOffsetX = 0;
    ctx.shadowOffsetY = 0;

    // 計算文字起點
    const textX = x - topWidth / 2 + paddingLeft;

    // 畫文字前的小圓圈
    const circleRadius = 10; // 圓半徑
    const circleX = textX - circleRadius - 4; // 往文字左側偏移
    const circleY = y;
    ctx.beginPath();
    ctx.arc(circleX, circleY, circleRadius, 0, 2 * Math.PI);
    ctx.fillStyle = point.iconBg; // 圓圈顏色
    ctx.fill();
    ctx.closePath();

    // 圓圈裡的字
    ctx.fillStyle = point.iconColor; // 圓中文字色
    ctx.font = "bold 14px sans-serif";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(point.iconWord, circleX, circleY+1);

    // 畫文字
    ctx.fillStyle = "black";
    ctx.font = "bold 14px sans-serif";
    ctx.textAlign = "left";
    ctx.textBaseline = "middle";
    ctx.strokeText(point.ShipName_EN, textX, y+1);
    ctx.fillText(point.ShipName_EN, textX, y+1);
}






