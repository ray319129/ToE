let score = 0;
let currentElement = null;
let placedElements = new Set(); // 追蹤已放置的元素
let isAutoPlaying = false;
let isCompleted = false;
let isHintEnabled = false;
let currentScale = 1;

// 初始化遊戲
function initGame() {
    const reorderMode = document.getElementById('reorderMode');
    const positionMode = document.getElementById('positionMode');
    const autoPlayButton = document.getElementById('autoPlay');
    const resetButton = document.getElementById('resetGame');
    
    reorderMode.addEventListener('click', () => startReorderMode());
    positionMode.addEventListener('click', () => startPositionMode());
    autoPlayButton.addEventListener('click', startAutoPlay);
    resetButton.addEventListener('click', resetGame);
    
    // 確保所有狀態都被重置
    score = 0;
    currentElement = null;
    placedElements = new Set();
    
    // 確保通知被隱藏
    const notification = document.getElementById('notification');
    if (notification) notification.classList.add('hidden');
    
    // 清空當前元素顯示
    const currentElementDiv = document.getElementById('currentElement');
    if (currentElementDiv) currentElementDiv.innerHTML = '';
    
    // 初始化週期表並開始遊戲
    initializePeriodicTable();
    selectNewElement();
    
    // 添加顯示答案按鈕的事件監聽
    const showAnswerButton = document.getElementById('showAnswer');
    showAnswerButton.addEventListener('click', () => {
        const answerHint = document.querySelector('.answer-hint');
        if (answerHint) {
            answerHint.classList.toggle('hidden');
        }
    });
    
    // 根據當前模式顯示/隱藏相應按鈕
    if (document.getElementById('positionGame').classList.contains('hidden')) {
        showAnswerButton.classList.add('hidden');
    } else {
        document.getElementById('autoPlay').classList.add('hidden');
    }
    
    // 添加提示開關事件監聽
    const hintToggle = document.getElementById('hintToggle');
    hintToggle.addEventListener('change', (e) => {
        isHintEnabled = e.target.checked;
        if (!isHintEnabled) {
            hideElementHint();
        }
    });
    
    // 創建提示框元素
    createHintElement();
    
    // 修改縮放控制功能
    initZoomControl();
}

// 重新排序模式
function startReorderMode() {
    document.getElementById('reorderGame').classList.remove('hidden');
    document.getElementById('positionGame').classList.add('hidden');
    
    // 應用當前縮放比例
    applyZoom(currentScale);
    
    // 重置遊戲狀態
    score = 0;
    placedElements.clear();
    currentElement = null;
    isCompleted = false;
    
    // 更新UI
    document.getElementById('score').textContent = `分數：${score}`;
    
    // 隱藏所有對話框
    document.getElementById('completionDialog').classList.add('hidden');
    document.getElementById('notification').classList.add('hidden');
    
    // 初始化週期表
    initializePeriodicTable();
    
    // 選擇第一個元素
    selectNewElement();
    
    document.getElementById('showAnswer').classList.add('hidden');
    document.getElementById('autoPlay').classList.remove('hidden');
    document.querySelector('.hint-toggle').style.display = 'inline-flex';
}

function initializePeriodicTable() {
    const periodicTable = document.getElementById('periodicTable');
    periodicTable.innerHTML = '';
    
    for (let period = 1; period <= 7; period++) {
        for (let group = 1; group <= 18; group++) {
            const cell = document.createElement('div');
            cell.className = 'element';
            
            // 特殊處理57和89位置
            if ((period === 6 && group === 3) || (period === 7 && group === 3)) {
                const isLanthanide = period === 6;
                cell.innerHTML = `
                    <div class="element-content">
                        <div class="element-number">${isLanthanide ? '57-71' : '89-103'}</div>
                        <div class="element-symbol">${isLanthanide ? 'La-Lu' : 'Ac-Lr'}</div>
                        <div class="element-name">${isLanthanide ? '鑭系金屬' : '錒系金屬'}</div>
                    </div>
                `;
                cell.setAttribute('data-group', group);
                periodicTable.appendChild(cell);
                continue;
            }
            
            const element = elements.find(e => e.period === period && e.group === group);
            
            if (element) {
                cell.setAttribute('data-group', group);
                cell.setAttribute('data-element-number', element.number);
                cell.addEventListener('dragover', handleDragOver);
                cell.addEventListener('drop', handleDrop);
                
                cell.addEventListener('mouseenter', (e) => showElementHint(e, element));
                cell.addEventListener('mouseleave', hideElementHint);
                
                if (placedElements.has(element.number)) {
                    cell.innerHTML = `
                        <div class="element-content">
                            <div class="element-number">${element.number}</div>
                            <div class="element-symbol">${element.symbol}</div>
                            <div class="element-name">${element.name} (${element.symbol})</div>
                        </div>
                    `;
                    cell.classList.add('placed');
                } else {
                    cell.textContent = element.number;
                }
            } else {
                cell.className = 'element empty';
            }
            
            periodicTable.appendChild(cell);
        }
    }
}

function createElementCell(element) {
    const cell = document.createElement('div');
    cell.className = 'element';
    cell.setAttribute('data-group', element.group);
    cell.setAttribute('data-element-number', element.number);
    
    if (placedElements.has(element.number)) {
        cell.innerHTML = `
            <div class="element-content">
                <div class="element-number">${element.number}</div>
                <div class="element-symbol">${element.symbol}</div>
                <div class="element-name">${element.name} (${element.symbol})</div>
            </div>
        `;
        cell.classList.add('placed');
    } else {
        cell.textContent = element.number;
    }
    
    cell.addEventListener('dragover', handleDragOver);
    cell.addEventListener('drop', handleDrop);
    cell.addEventListener('mouseenter', (e) => showElementHint(e, element));
    cell.addEventListener('mouseleave', hideElementHint);
    
    return cell;
}

function selectNewElement() {
    // 獲取未放置的元素，並過濾掉鑭系和錒系元素
    const availableElements = elements.filter(element => 
        !placedElements.has(element.number) && 
        !(element.number >= 57 && element.number <= 71) && 
        !(element.number >= 89 && element.number <= 103)
    );
    
    // 如果所有元素都已放置，顯示完成提示
    if (availableElements.length === 0) {
        if (!isCompleted) {
            showNotification('恭喜完成所有元素的排列！', true, 0);
            isCompleted = true;
            currentElement = null;
            // 清空當前元素顯示
            const currentElementDiv = document.getElementById('currentElement');
            if (currentElementDiv) {
                currentElementDiv.innerHTML = '';
            }
        }
        return;
    }
    
    // 如果當前元素已經被放置，則從可用元素中選擇新的
    if (currentElement && placedElements.has(currentElement.number)) {
        currentElement = availableElements[Math.floor(Math.random() * availableElements.length)];
    } 
    // 如果當前沒有元素，則選擇新的
    else if (!currentElement) {
        currentElement = availableElements[Math.floor(Math.random() * availableElements.length)];
    }
    // 如果當前元素存在且未被放置，則保持不變
    
    // 更新顯示
    const currentElementDiv = document.getElementById('currentElement');
    if (currentElementDiv && currentElement) {
        // 創建一個容器來包裝可拖曳元素
        const wrapper = document.createElement('div');
        wrapper.className = 'element-wrapper';
        
        // 創建可拖曳元素
        const draggableElement = document.createElement('div');
        draggableElement.className = 'draggable-element';
        draggableElement.draggable = true;
        
        // 設置元素內容
        draggableElement.innerHTML = `
            <div class="element-symbol">${currentElement.symbol}</div>
            <div class="element-name">${currentElement.name}</div>
        `;
        
        // 添加拖曳事件監聽器
        draggableElement.addEventListener('dragstart', (e) => {
            e.dataTransfer.setData('text/plain', currentElement.number);
            
            const dragIcon = document.createElement('div');
            dragIcon.className = 'drag-icon';
            dragIcon.textContent = currentElement.symbol;
            document.body.appendChild(dragIcon);
            
            e.dataTransfer.setDragImage(dragIcon, 25, 25);
            e.dataTransfer.effectAllowed = 'move';
            
            draggableElement.classList.add('dragging');
            
            setTimeout(() => {
                document.body.removeChild(dragIcon);
            }, 0);
        });
        
        draggableElement.addEventListener('dragend', () => {
            draggableElement.classList.remove('dragging');
        });
        
        wrapper.appendChild(draggableElement);
        currentElementDiv.innerHTML = '';
        currentElementDiv.appendChild(wrapper);
    }
}

function handleDragOver(e) {
    e.preventDefault();
}

function handleDrop(e) {
    e.preventDefault();
    let dropTarget = e.target;
    
    if (!dropTarget.classList.contains('element')) {
        dropTarget = dropTarget.closest('.element');
    }
    
    if (!dropTarget || !dropTarget.hasAttribute('data-element-number')) {
        return;
    }
    
    const targetNumber = parseInt(dropTarget.getAttribute('data-element-number'));
    
    // 檢查目標位置是否已經有元素
    if (placedElements.has(targetNumber)) {
        showNotification('此位置已經有元素了！', false, 0);
        return;
    }
    
    // 獲取拖曳的元素編號（支援自動排序和手動拖曳）
    const draggedNumber = e.dataTransfer ? 
        parseInt(e.dataTransfer.getData('text/plain')) : 
        currentElement.number;
    
    if (currentElement.number === targetNumber) {
        dropTarget.innerHTML = `
            <div class="element-content">
                <div class="element-number">${currentElement.number}</div>
                <div class="element-symbol">${currentElement.symbol}</div>
                <div class="element-name">${currentElement.name}</div>
            </div>
        `;
        dropTarget.classList.add('placed');
        placedElements.add(currentElement.number);
        updateScore(3);
        showNotification('正確！', true, 3);
    } else {
        updateScore(-1);
        showNotification('錯誤！', false, -1);
    }
    
    selectNewElement();
}

// 位置記憶模式
function startPositionMode() {
    document.getElementById('reorderGame').classList.add('hidden');
    document.getElementById('positionGame').classList.remove('hidden');
    document.getElementById('autoPlay').classList.add('hidden');
    
    // 應用當前縮放比例
    applyZoom(currentScale);
    
    score = 0;
    document.getElementById('score').textContent = `分數：${score}`;
    generateQuestion();
    isCompleted = false;
    document.querySelector('.hint-toggle').style.display = 'none';
}

function generateQuestion() {
    const questionElement = document.getElementById('questionElement');
    const optionsContainer = document.getElementById('options');
    
    const targetElement = getRandomElement();
    const options = getRandomOptions(targetElement);
    
    questionElement.innerHTML = `
        <h3>請選出位於 ${getElementPosition(targetElement)} 的元素：</h3>
        <div class="answer-hint hidden">
            正確答案：${targetElement.symbol} (${targetElement.name})
        </div>
    `;
    
    optionsContainer.innerHTML = '';
    options.forEach(element => {
        const button = document.createElement('button');
        button.className = 'option-button';
        button.innerHTML = `
            <span class="option-symbol">${element.symbol}</span>
            <span class="option-name">${element.name}</span>
        `;
        button.addEventListener('click', () => checkAnswer(element, targetElement));
        optionsContainer.appendChild(button);
    });
    
    // 設置顯示答案按鈕的功能
    const showAnswerButton = document.getElementById('showAnswer');
    showAnswerButton.onclick = () => {
        const answerHint = questionElement.querySelector('.answer-hint');
        answerHint.classList.toggle('hidden');
    };
}

function checkAnswer(selectedElement, correctElement) {
    if (selectedElement === correctElement) {
        updateScore(3);
        showNotification('正確！', true, 3);
    } else {
        updateScore(-1);
        showNotification('錯誤！', false, -1);
    }
    generateQuestion();
}

// 更新分數
function updateScore(points) {
    score = Math.max(0, score + points);
    document.getElementById('score').textContent = `分數：${score}`;
}

// 添加顯示提示的函數
function showNotification(message, isSuccess, points) {
    const notification = document.getElementById('notification');
    const notificationText = document.getElementById('notification-text');
    const scoreChange = points > 0 ? `+${points}` : points;
    
    notification.className = `notification ${isSuccess ? 'success' : 'error'}`;
    notificationText.textContent = message;
    
    // 添加分數變化顯示
    const scoreElement = notification.querySelector('.notification-score');
    scoreElement.textContent = scoreChange;
    
    notification.classList.remove('hidden');
    
    // 2秒後自動隱藏提示
    setTimeout(() => {
        notification.classList.add('hidden');
    }, 2000);
}

function resetGame() {
    score = 0;
    placedElements.clear();
    currentElement = null;
    isCompleted = false;
    
    document.getElementById('score').textContent = `分數：${score}`;
    
    // 重新啟用所有按鈕
    document.querySelectorAll('.game-modes button').forEach(button => {
        button.disabled = false;
    });
    
    initializePeriodicTable();
    selectNewElement();
    
    // 顯示重置提示
    showNotification('遊戲已重新開始！', true, 0);
}

// 添加自動排序功能
function startAutoPlay() {
    if (isAutoPlaying) {
        // 如果正在自動排序，則暫停
        isAutoPlaying = false;
        document.getElementById('autoPlay').textContent = '開始自動排序';
        // 重新啟用其他按鈕
        document.querySelectorAll('.game-modes button').forEach(button => {
            if (button.id !== 'autoPlay') {
                button.disabled = false;
            }
        });
        showNotification('自動排序已暫停', true);
    } else {
        // 開始自動排序
        isAutoPlaying = true;
        document.getElementById('autoPlay').textContent = '暫停自動排序';
        // 禁用其他按鈕
        document.querySelectorAll('.game-modes button').forEach(button => {
            if (button.id !== 'autoPlay') {
                button.disabled = true;
            }
        });
        showNotification('自動排序開始', true);
        autoPlayNext();
    }
}

function autoPlayNext() {
    if (!isAutoPlaying) return;
    
    if (!currentElement || isCompleted) {
        isAutoPlaying = false;
        document.getElementById('autoPlay').textContent = '開始自動排序';
        // 重新啟用其他按鈕
        document.querySelectorAll('.game-modes button').forEach(button => {
            if (button.id !== 'autoPlay') {
                button.disabled = false;
            }
        });
        return;
    }

    const correctPosition = currentElement.number;
    const targetCell = document.querySelector(`[data-element-number="${correctPosition}"]`);
    
    if (!targetCell || placedElements.has(correctPosition)) {
        selectNewElement();
        if (currentElement && isAutoPlaying) {
            setTimeout(autoPlayNext, Math.random() * 300 + 200);
        }
        return;
    }
    
    // 模擬拖放操作
    const fakeEvent = {
        preventDefault: () => {},
        target: targetCell,
        dataTransfer: {
            getData: () => currentElement.number.toString()
        }
    };
    
    handleDrop(fakeEvent);
    
    if (isAutoPlaying) {
        setTimeout(autoPlayNext, Math.random() * 300 + 200);
    }
}

// 創建提示框元素
function createHintElement() {
    const hintElement = document.createElement('div');
    hintElement.className = 'element-hint';
    hintElement.innerHTML = `
        <div class="hint-content">
            <div class="hint-item">
                <span class="hint-label">位置：</span>
                <span class="hint-position"></span>
            </div>
            <div class="hint-item">
                <span class="hint-label">元素特性：</span>
                <span class="hint-type"></span>
            </div>
            <div class="hint-item">
                <span class="hint-label">常見應用：</span>
                <span class="hint-usage"></span>
            </div>
        </div>
    `;
    document.body.appendChild(hintElement);
}

// 顯示元素提示
function showElementHint(event, element) {
    // 只在提示模式開啟時顯示
    if (!isHintEnabled) return;
    
    const hintElement = document.querySelector('.element-hint');
    
    // 更新提示內容
    hintElement.querySelector('.hint-position').textContent = getElementPosition(element);
    hintElement.querySelector('.hint-type').textContent = element.properties || '暫無特性資料';
    hintElement.querySelector('.hint-usage').textContent = element.usage || '暫無應用資料';
    
    // 設置提示框位置
    hintElement.style.display = 'block';
    hintElement.style.left = `${event.clientX + 10}px`;
    hintElement.style.top = `${event.clientY + 10}px`;
    
    // 確保提示框不會超出視窗
    const hintRect = hintElement.getBoundingClientRect();
    if (hintRect.right > window.innerWidth) {
        hintElement.style.left = `${event.clientX - hintRect.width - 10}px`;
    }
    if (hintRect.bottom > window.innerHeight) {
        hintElement.style.top = `${event.clientY - hintRect.height - 10}px`;
    }
}

// 隱藏元素提示
function hideElementHint() {
    const hintElement = document.querySelector('.element-hint');
    if (hintElement) {
        hintElement.style.display = 'none';
    }
}

// 修改縮放控制功能
function initZoomControl() {
    const zoomRange = document.getElementById('zoomRange');
    const zoomValue = document.getElementById('zoomValue');
    
    // 初始化顯示值
    zoomValue.textContent = `${zoomRange.value}%`;
    
    // 監聽滑動條變化
    zoomRange.addEventListener('input', (e) => {
        const scale = e.target.value / 100;
        applyZoom(scale);
    });
    
    // 監聽滾輪事件進行縮放
    document.addEventListener('wheel', (e) => {
        if (e.ctrlKey) {
            e.preventDefault();
            let currentValue = parseInt(zoomRange.value);
            if (e.deltaY < 0) {
                currentValue = Math.min(currentValue + 5, 150);
            } else {
                currentValue = Math.max(currentValue - 5, 50);
            }
            zoomRange.value = currentValue;
            const scale = currentValue / 100;
            applyZoom(scale);
            zoomValue.textContent = `${currentValue}%`;
        }
    }, { passive: false });
}

// 添加新的縮放應用函數
function applyZoom(scale) {
    const reorderGame = document.getElementById('reorderGame');
    const positionGame = document.getElementById('positionGame');
    const zoomValue = document.getElementById('zoomValue');
    
    // 保存當前縮放比例
    currentScale = scale;
    
    // 對重新排序模式應用縮放
    if (reorderGame && !reorderGame.classList.contains('hidden')) {
        const gameLayout = reorderGame.querySelector('.game-layout');
        if (gameLayout) {
            gameLayout.style.transform = `scale(${scale})`;
        }
    }
    
    // 對位置記憶模式應用縮放
    if (positionGame && !positionGame.classList.contains('hidden')) {
        positionGame.style.transform = `scale(${scale})`;
        positionGame.style.transformOrigin = 'top center';
    }
    
    // 更新顯示值和滑動條
    zoomValue.textContent = `${Math.round(scale * 100)}%`;
    document.getElementById('zoomRange').value = Math.round(scale * 100);
}

// 初始化遊戲
document.addEventListener('DOMContentLoaded', initGame); 