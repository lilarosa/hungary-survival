/**
 * 渲染并显示医疗详情弹窗
 * @param {string} type - 对应 healthcare-data.js 中的 key (emergency, gp, etc.)
 */
function showHealthDetail(type) {
    const modal = document.getElementById('healthModal');
    const content = document.getElementById('healthContent');
    
    // 获取 healthcare-data.js 中的数据
    const data = healthGuides[type];
    if (!data) {
        console.error("未找到对应的医疗数据类型:", type);
        return;
    }

    // 构造 HTML 结构
    let html = `
        <div class="guide-wrapper">
            <h2 class="guide-main-title">${data.title}</h2>
            
            <div class="guide-card steps-card">
                <h4><i class="icon">📝</i> 操作程序</h4>
                <ul>
                    ${data.steps.map(step => `<li>${step}</li>`).join('')}
                </ul>
            </div>

            <div class="guide-card docs-card">
                <h4><i class="icon">📂</i> 所需文件</h4>
                <div class="tags">
                    ${data.docs.map(doc => `<span class="tag-item">${doc}</span>`).join('')}
                </div>
            </div>

            <div class="guide-card notes-card">
                <h4><i class="icon">⚠️</i> 重要须知</h4>
                <p>${data.notes}</p>
            </div>

            <div class="divider"></div>
            <h3 class="phrase-title">🗣️ 场景常用例句</h3>
            <div class="phrase-list">
                ${data.phrases.map(phrase => `
                    <div class="phrase-item">
                        <div class="hun-text">${phrase.h}</div>
                        <div class="chi-text">${phrase.c}</div>
                    </div>
                `).join('')}
            </div>
        </div>
    `;

    content.innerHTML = html;
    
    // 显示弹窗：添加 active 类触发 CSS 动画
    modal.classList.add('active');
    
    // 重置内容滚动条到顶部
    document.querySelector('.modal-inner').scrollTop = 0;
}

/**
 * 关闭详情弹窗
 */
function closeHealthModal() {
    const modal = document.getElementById('healthModal');
    if (modal) {
        modal.classList.remove('active');
    }
}

/**
 * 辅助功能：点击弹窗以外的半透明遮罩层也能关闭
 */
window.addEventListener('click', function(event) {
    const modal = document.getElementById('healthModal');
    // 如果点击的是 modal 本身（即那个半透明背景层），则关闭
    if (event.target === modal) {
        closeHealthModal();
    }
});