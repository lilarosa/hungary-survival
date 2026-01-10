// --- 1. 状态管理 ---
let isProUnlocked = localStorage.getItem('lilarosa_pro_unlocked') === 'true';

// --- 2. 初始化 ---
document.addEventListener('DOMContentLoaded', () => {
    updateVipUI();
    // 如果你想让新加的场景（如 housing, conflict）自动出现在列表里
    // 可以调用一个自动生成函数，或者手动在 HTML 加对应 div
});

// --- 3. 核心功能：显示场景内容 ---
function showScene(sceneKey) {
    const scene = sceneData[sceneKey];
    if (!scene) return;

    const container = document.getElementById('modalContent');
    
    // 解决溢出问题：给容器增加一个滚动包装层
    let html = `
        <div class="scene-header" style="position:sticky; top:0; background:white; z-index:10; padding-bottom:10px; border-bottom:2px solid #f0f2f5;">
            <h2 style="margin:0;">${scene.title}</h2>
        </div>
        <div class="scene-scroll-body" style="overflow-y:auto; max-height:65vh; padding-top:15px;">
    `;
    
    scene.categories.forEach(cat => {
        html += `<h3 class="cat-title" style="color:#4a90e2; margin-top:15px;">📌 ${cat.name}</h3>`;
        cat.list.forEach(item => {
            html += `
                <div class="dialog-item" onclick="showBigAlert('${item.h}', '${item.c}')" style="padding:12px; background:#f8fafc; border-radius:12px; margin-bottom:10px; border-left:4px solid #4a90e2;">
                    <p style="font-weight:bold; margin:0;">${item.h}</p>
                    <p style="color:#64748b; margin:5px 0 0 0; font-size:14px;">${item.c}</p>
                </div>`;
        });
    });
    
    html += `</div>`; // 闭合滚动层
    container.innerHTML = html;
    document.getElementById('studyModal').style.display = 'flex';
}

// --- 4. 核心分发：处理 Pro 点击 ---
function handleProClick(type) {
    if (type === '500词') {
        renderVocab500();
    } else if (!isProUnlocked) {
        showPayWall(type);
    } else {
        if (type === '语序公式') renderProFormulas();
        if (type === '情绪表达') renderEmotions();
    }
}

// --- 5. 子模块渲染函数 ---

function renderProFormulas() {
    const container = document.getElementById('modalContent');
    let html = `
        <div class="pro-header">
            <span class="pro-tag">🧱 积木逻辑</span>
            <h3>20个万能积木公式</h3>
            <p>记住 [模块A] + [核心B] 的拼装逻辑</p>
        </div>
        <div class="formula-scroll-container">
    `;
    
    proFormulas.forEach((f, i) => {
        html += `
            <div class="formula-card">
                <span class="formula-number">#${i + 1}</span>
                <div class="brick-row">
                    <span class="brick brick-a">${f.a}</span>
                    <span class="brick-plus">+</span>
                    <span class="brick brick-b">${f.b}</span>
                </div>
                <div class="formula-info">
                    <strong>${f.desc}</strong>
                    <p>💡 例子：${f.note}</p>
                </div>
            </div>`;
    });
    
    html += `</div>`;
    container.innerHTML = html;
    document.getElementById('studyModal').style.display = 'flex';
}

function renderEmotions() {
    const container = document.getElementById('modalContent');
    let html = `<h3>🎭 情绪/地道表达</h3>`;
    emotionData.forEach(item => {
        html += `<p style="font-weight:bold; color:${item.color}; margin-top:15px;">${item.level} ${item.title}</p>`;
        item.list.forEach(phrase => {
            html += `<div class="card" style="margin-bottom:8px; padding:10px; border:1px solid #eee;"><b>${phrase.h}</b><br>${phrase.c}</div>`;
        });
    });
    container.innerHTML = html;
    document.getElementById('studyModal').style.display = 'flex';
}

function renderVocab500() {
    const container = document.getElementById('modalContent');
    // 强制重新读取最新状态，防止变量污染
    const currentStatus = localStorage.getItem('lilarosa_pro_unlocked') === 'true';
    
    let html = `<h3>📖 核心生存 500 词</h3>`;
    let count = 0;
    vocab500Data.forEach(section => {
        html += `<h4 style="color:#4a90e2">${section.cat}</h4>`;
        section.list.forEach(item => {
            count++;
            // 如果没解锁 且 超过15个词，执行模糊
            const locked = !currentStatus && count > 15;
            html += `<div style="padding:8px 0; border-bottom:1px dotted #ccc; ${locked ? 'filter:blur(4px); opacity:0.6;' : ''}">
                        <b>${locked ? '••••••' : item.h}</b> : ${locked ? '🔒 解锁后可见' : item.z}
                     </div>`;
        });
    });
    
    if (!currentStatus) {
        html += `<button onclick="showPayWall('500词')" style="width:100%; margin-top:20px; padding:15px; background:#4a90e2; color:white; border:none; border-radius:10px; font-weight:bold;">解锁完整 500 词库</button>`;
    }
    container.innerHTML = html;
    document.getElementById('studyModal').style.display = 'flex';
}

// --- 6. 辅助功能 ---

function openTreasure(title, text) {
    document.getElementById('bubbleTitle').innerText = title;
    document.getElementById('bubbleText').innerHTML = text;
    document.getElementById('treasureBubble').classList.add('active');
}

function closeTreasure() { document.getElementById('treasureBubble').classList.remove('active'); }
function closeModal() { document.getElementById('studyModal').style.display = 'none'; }

function showPayWall(name) {
    const container = document.getElementById('modalContent');
    container.innerHTML = `
        <div class="paywall-box" style="text-align: center; padding: 10px;">
            <div class="pro-tag" style="background:#fef3c7; color:#d97706; padding:4px 12px; border-radius:8px; font-size:12px; font-weight:bold; display:inline-block; margin-bottom:15px;">💎 PRO 专属内容</div>
            
            <h2 style="margin: 0 0 10px 0; color:#1e293b;">解锁《${name}》</h2>
            
            <p style="color:#64748b; font-size:14px; line-height:1.6; margin-bottom:20px;">
                为了支持该项目的持续更新，<br>
                请支付一份 <b>19.9 元</b> 的咖啡费。
            </p>
            
            <div class="qr-container" style="display: flex; justify-content: center; align-items: center; margin-bottom: 20px;">
                <div style="background:#f1f5f9; padding:15px; border-radius:20px; border:2px dashed #cbd5e1;">
                    <img src="images/pay_code.png" alt="请放入收款码" style="width:180px; height:180px; display:block; border-radius:10px;">
                    <p style="font-size:12px; color:#94a3b8; margin-top:10px; margin-bottom:0;">[ 扫码支付后点击下方按钮 ]</p>
                </div>
            </div>
            
            <button class="unlock-btn" onclick="tryUnlock()" style="width:100%; max-width:280px; padding:15px; background:#4a90e2; color:white; border:none; border-radius:15px; font-weight:bold; font-size:16px; cursor:pointer; box-shadow: 0 4px 12px rgba(74,144,226,0.3);">
                我有暗号，点击解锁
            </button>
            
            <p style="font-size:12px; color:#94a3b8; margin-top:20px;">
                支付时请备注 GitHub ID: <b>lilarosa</b><br>
                支付后若未自动弹出暗号，请联系作者
            </p>
        </div>
    `;
    document.getElementById('studyModal').style.display = 'flex';
}

function tryUnlock() {
    const code = prompt("请输入暗号：");
    if (["LILAROSA", "SZIA2026"].includes(code?.toUpperCase())) {
        localStorage.setItem('lilarosa_pro_unlocked', 'true');
        alert("🎉 解锁成功！");
        location.reload();
    } else {
        alert("❌ 暗号不对哦");
    }
}

function updateVipUI() {
    if(isProUnlocked) {
        document.querySelectorAll('.pro-lock-icon').forEach(el => el.innerText = '🔓');
        document.querySelectorAll('.pro-card').forEach(el => el.classList.remove('lock'));
    }
}

// 点击对话弹出“大字报”或提醒
function showBigAlert(h, c) {
    // 这里如果你的 CSS 没写 overlay，先用简单的 alert 代替，或者后续加个大弹窗
    alert(h + "\n\n" + c);
}

// 点击模态框背景关闭
window.onclick = function(event) {
    if (event.target == document.getElementById('studyModal')) closeModal();
}