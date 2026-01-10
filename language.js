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
    if (!scene) {
        console.error("未找到场景数据:", sceneKey);
        return;
    }

    const container = document.getElementById('modalContent');
    let html = `<div class="scene-header"><h2>${scene.title}</h2></div>`;
    
    scene.categories.forEach(cat => {
        html += `<h3 class="cat-title" style="color:#4a90e2; margin-top:15px; border-bottom:1px solid #eee;">📌 ${cat.name}</h3>`;
        cat.list.forEach(item => {
            html += `
                <div class="dialog-item" onclick="showBigAlert('${item.h}', '${item.c}')" style="padding:12px 0; border-bottom:1px solid #f5f5f5; cursor:pointer;">
                    <p style="font-weight:bold; margin:0; font-size:1.1rem;">${item.h}</p>
                    <p style="color:#666; margin:4px 0 0 0;">${item.c}</p>
                </div>`;
        });
    });
    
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
    let html = `<h3>📖 核心生存 500 词</h3>`;
    let count = 0;
    vocab500Data.forEach(section => {
        html += `<h4 style="color:#4a90e2">${section.cat}</h4>`;
        section.list.forEach(item => {
            count++;
            const locked = !isProUnlocked && count > 15;
            html += `<div style="padding:8px 0; border-bottom:1px dotted #ccc; ${locked ? 'filter:blur(3px); opacity:0.5;' : ''}">
                        <b>${locked ? '••••' : item.h}</b> : ${locked ? '🔒解锁可见' : item.z}
                     </div>`;
        });
    });
    if (!isProUnlocked) {
        html += `<button onclick="showPayWall('500词')" style="width:100%; margin-top:20px; padding:15px; background:#4a90e2; color:white; border:none; border-radius:10px;">解锁完整词库</button>`;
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
    document.getElementById('modalContent').innerHTML = `
        <div style="text-align:center; padding:20px;">
            <h3>💎 解锁《${name}》</h3>
            <p>需暗号解锁高级功能</p>
            <button onclick="tryUnlock()" style="width:100%; padding:15px; background:#4a90e2; color:white; border:none; border-radius:12px;">输入暗号解锁</button>
        </div>`;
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