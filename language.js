// 打开宝藏气泡
function openTreasure(title, text) {
    const bubble = document.getElementById('treasureBubble');
    document.getElementById('bubbleTitle').innerText = title;
    document.getElementById('bubbleText').innerHTML = text; // 使用 innerHTML 渲染加粗
    bubble.style.display = 'block';

    // 4秒后自动消失
    setTimeout(() => {
        bubble.style.display = 'none';
    }, 4000);
}

// 显示建筑场景
function showScene(key) {
    // 关闭锦囊气泡
    document.getElementById('treasureBubble').style.display = 'none';
    
    const data = sceneData[key];
    if (!data) return;

    // 播放音效
    const sound = document.getElementById('clickSound');
    if(sound) { sound.currentTime = 0; sound.play().catch(()=>{}); }

    const container = document.getElementById('modalContent');
    let html = `<h2 style="text-align:center; color:#2c3e50;">${data.title}</h2>`;

    data.categories.forEach(cat => {
        html += `<h3 style="color:#7f8c8d; font-size:14px; border-left:4px solid #e74c3c; padding-left:10px; margin:20px 0 10px;">${cat.name}</h3>`;
        cat.list.forEach(item => {
            html += `
                <div class="phrase-row">
                    <div class="hun">${item.h}</div>
                    <div class="chi">${item.c}</div>
                </div>`;
        });
    });

    container.innerHTML = html;
    document.getElementById('studyModal').style.display = 'block';
}

function closeModal() {
    document.getElementById('studyModal').style.display = 'none';
}

// 点击阴影处关闭
window.onclick = function(e) {
    const modal = document.getElementById('studyModal');
    const bubble = document.getElementById('treasureBubble');
    if (e.target == modal) closeModal();
    if (e.target == bubble) bubble.style.display = 'none';
}