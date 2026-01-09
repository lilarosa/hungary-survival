// 显示大富翁详情
function showLeisureDetail(type) {
    const modal = document.getElementById('healthModal');
    const content = document.getElementById('healthContent');
    const data = leisureGuides[type];

    if (!data) return;

    // 针对大富翁风格设计的弹窗内容
    let html = `
        <div style="padding: 20px;">
            <div style="background: #2c3e50; color: white; padding: 15px; border-radius: 10px; text-align: center; margin-bottom: 20px;">
                <h2 style="margin:0;">${data.title}</h2>
            </div>
            
            <div class="info-card" style="border-left: 5px solid #f1c40f; background: #fff9e6; padding: 15px; margin-bottom: 15px; border-radius: 8px;">
                <h4 style="margin-top:0;">🎲 玩家行动步骤</h4>
                <ol style="padding-left: 20px; font-size: 14px;">
                    ${data.steps.map(s => `<li>${s}</li>`).join('')}
                </ol>
            </div>

            <div class="info-card" style="border-left: 5px solid #3498db; background: #ebf5ff; padding: 15px; margin-bottom: 15px; border-radius: 8px;">
                <h4>🎒 随身装备卡</h4>
                <div style="display: flex; flex-wrap: wrap; gap: 5px;">
                    ${data.docs.map(d => `<span style="background:white; padding: 5px 10px; border-radius: 5px; font-size: 12px; border: 1px solid #3498db;">${d}</span>`).join('')}
                </div>
            </div>

            <div class="info-card" style="border-left: 5px solid #e74c3c; background: #fff5f5; padding: 15px; margin-bottom: 15px; border-radius: 8px;">
                <h4>💡 隐藏关卡秘籍 (须知)</h4>
                <p style="font-size: 13px; line-height: 1.5;">${data.notes}</p>
            </div>

            <h3 style="margin-top: 30px; color: #2c3e50; border-left: 4px solid #2c3e50; padding-left: 10px;">💬 必备社交金币 (双语)</h3>
            ${data.phrases.map(p => `
                <div style="background: #f8f9fa; padding: 12px; border-radius: 8px; margin-bottom: 10px;">
                    <div style="color: #e67e22; font-weight: bold;">${p.h}</div>
                    <div style="color: #666; font-size: 13px;">${p.c}</div>
                </div>
            `).join('')}
        </div>
    `;

    content.innerHTML = html;
    modal.classList.add('active');
}

function closeHealthModal() {
    document.getElementById('healthModal').classList.remove('active');
}

// 点击遮罩层关闭
window.onclick = function(e) {
    const modal = document.getElementById('healthModal');
    if (e.target == modal) closeHealthModal();
}