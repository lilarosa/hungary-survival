function openHealthDetail(key) {
    const data = healthData[key];
    if (!data) return;

    const container = document.getElementById('healthModalContent');
    let html = `
        <h2 style="margin-bottom:15px; color:#1e293b;">${data.title}</h2>
        <div style="background:#e0f2fe; padding:15px; border-radius:12px; margin-bottom:15px; font-size:14px; color:#0369a1;">
            ${data.process}
        </div>
        <div style="background:#f0fdf4; padding:12px; border-radius:12px; margin-bottom:20px; font-size:14px; color:#15803d; border: 1px dashed #15803d;">
            📂 必备材料：${data.docs}
        </div>
    `;

    data.list.forEach(item => {
        html += `
            <div class="phrase-card">
                <div class="hun">${item.h}</div>
                <div class="chi">${item.c}</div>
            </div>`;
    });

    container.innerHTML = html;
    document.getElementById('healthModal').classList.add('active');
    container.scrollTop = 0;
}

function closeHealthModal() {
    document.getElementById('healthModal').classList.remove('active');
}

// 确保页面加载后，SVG 连线能显示（有些浏览器渲染问题）
window.onload = function() {
    console.log("医疗助手已加载");
};