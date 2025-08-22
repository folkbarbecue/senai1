// Variáveis globais
let codeReader = null;
let requestCode = null;
let stockCode = null;
let isScanning = false;
let isStockScanning = false;
let history = [];

// Elementos DOM
const elements = {
    // Scanner de solicitação
    startScanner: document.getElementById('start-scanner'),
    stopScanner: document.getElementById('stop-scanner'),
    manualInput: document.getElementById('manual-input'),
    scannerVideo: document.getElementById('scanner-video'),
    scannedCode: document.getElementById('scanned-code'),
    
    // Scanner de estoque
    startStockScanner: document.getElementById('start-stock-scanner'),
    stopStockScanner: document.getElementById('stop-stock-scanner'),
    manualStockInput: document.getElementById('manual-stock-input'),
    stockVideo: document.getElementById('stock-video'),
    stockCode: document.getElementById('stock-code'),
    
    // Verificação
    verificationResult: document.getElementById('verification-result'),
    requestCodeDisplay: document.getElementById('request-code-display'),
    stockCodeDisplay: document.getElementById('stock-code-display'),
    
    // Histórico
    historyList: document.getElementById('history-list'),
    clearHistory: document.getElementById('clear-history'),
    
    // Modal
    modal: document.getElementById('manual-modal'),
    manualCodeInput: document.getElementById('manual-code-input'),
    confirmManual: document.getElementById('confirm-manual'),
    cancelManual: document.getElementById('cancel-manual'),
    closeModal: document.querySelector('.close')
};

// Inicialização
document.addEventListener('DOMContentLoaded', function() {
    initializeApp();
    loadHistory();
});

function initializeApp() {
    // Inicializar ZXing
    codeReader = new ZXing.BrowserMultiFormatReader();
    
    // Event listeners para scanner de solicitação
    elements.startScanner.addEventListener('click', startRequestScanner);
    elements.stopScanner.addEventListener('click', stopRequestScanner);
    elements.manualInput.addEventListener('click', () => showManualModal('request'));
    
    // Event listeners para scanner de estoque
    elements.startStockScanner.addEventListener('click', startStockScanner);
    elements.stopStockScanner.addEventListener('click', stopStockScanner);
    elements.manualStockInput.addEventListener('click', () => showManualModal('stock'));
    
    // Event listeners para histórico
    elements.clearHistory.addEventListener('click', clearHistory);
    
    // Event listeners para modal
    elements.confirmManual.addEventListener('click', confirmManualInput);
    elements.cancelManual.addEventListener('click', hideManualModal);
    elements.closeModal.addEventListener('click', hideManualModal);
    elements.modal.addEventListener('click', function(e) {
        if (e.target === elements.modal) {
            hideManualModal();
        }
    });
    
    // Event listener para tecla Enter no input manual
    elements.manualCodeInput.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            confirmManualInput();
        }
    });
}

// Funções do Scanner de Solicitação
async function startRequestScanner() {
    if (isScanning) return;
    
    try {
        await codeReader.decodeFromVideoDevice(null, elements.scannerVideo, (result, err) => {
            if (result) {
                handleRequestCodeScanned(result.text);
            }
            if (err && !(err instanceof ZXing.NotFoundException)) {
                console.error('Erro no scanner:', err);
            }
        });
        
        isScanning = true;
        elements.startScanner.disabled = true;
        elements.stopScanner.disabled = false;
        showNotification('Scanner de solicitação iniciado', 'success');
        
    } catch (error) {
        console.error('Erro ao iniciar scanner:', error);
        showNotification('Erro ao acessar câmera. Verifique as permissões.', 'error');
    }
}

function stopRequestScanner() {
    if (!isScanning) return;
    
    codeReader.reset();
    isScanning = false;
    elements.startScanner.disabled = false;
    elements.stopScanner.disabled = true;
    showNotification('Scanner de solicitação parado', 'info');
}

function handleRequestCodeScanned(code) {
    requestCode = code;
    elements.scannedCode.textContent = code;
    elements.requestCodeDisplay.textContent = code;
    
    showNotification(`Código de solicitação lido: ${code}`, 'success');
    checkVerification();
}

// Funções do Scanner de Estoque
async function startStockScanner() {
    if (isStockScanning) return;
    
    try {
        await codeReader.decodeFromVideoDevice(null, elements.stockVideo, (result, err) => {
            if (result) {
                handleStockCodeScanned(result.text);
            }
            if (err && !(err instanceof ZXing.NotFoundException)) {
                console.error('Erro no scanner de estoque:', err);
            }
        });
        
        isStockScanning = true;
        elements.startStockScanner.disabled = true;
        elements.stopStockScanner.disabled = false;
        showNotification('Scanner de estoque iniciado', 'success');
        
    } catch (error) {
        console.error('Erro ao iniciar scanner de estoque:', error);
        showNotification('Erro ao acessar câmera. Verifique as permissões.', 'error');
    }
}

function stopStockScanner() {
    if (!isStockScanning) return;
    
    codeReader.reset();
    isStockScanning = false;
    elements.startStockScanner.disabled = false;
    elements.stopStockScanner.disabled = true;
    showNotification('Scanner de estoque parado', 'info');
}

function handleStockCodeScanned(code) {
    stockCode = code;
    elements.stockCode.textContent = code;
    elements.stockCodeDisplay.textContent = code;
    
    showNotification(`Código de estoque lido: ${code}`, 'success');
    checkVerification();
}

// Funções de Verificação
function checkVerification() {
    if (!requestCode || !stockCode) {
        updateVerificationStatus('Aguardando verificação...', 'waiting');
        return;
    }
    
    const isCorrect = requestCode === stockCode;
    const status = isCorrect ? 'CORRETO' : 'INCORRETO';
    const statusClass = isCorrect ? 'correct' : 'incorrect';
    
    updateVerificationStatus(status, statusClass);
    
    // Adicionar ao histórico
    addToHistory(requestCode, stockCode, isCorrect);
    
    // Resetar códigos após verificação
    setTimeout(() => {
        resetCodes();
    }, 3000);
}

function updateVerificationStatus(status, className) {
    const statusIndicator = elements.verificationResult.querySelector('.status-indicator');
    const statusText = statusIndicator.querySelector('.status-text');
    
    statusIndicator.className = `status-indicator ${className}`;
    statusText.textContent = status;
    
    // Tocar som de notificação
    playNotificationSound(className);
}

function resetCodes() {
    requestCode = null;
    stockCode = null;
    elements.scannedCode.textContent = 'Nenhum código lido';
    elements.stockCode.textContent = 'Nenhum código lido';
    elements.requestCodeDisplay.textContent = '-';
    elements.stockCodeDisplay.textContent = '-';
    updateVerificationStatus('Aguardando verificação...', 'waiting');
}

// Funções do Modal
let currentModalType = null;

function showManualModal(type) {
    currentModalType = type;
    elements.modal.style.display = 'block';
    elements.manualCodeInput.value = '';
    elements.manualCodeInput.focus();
    
    const title = type === 'request' ? 'Código de Solicitação' : 'Código de Estoque';
    elements.modal.querySelector('h3').textContent = `Entrada Manual - ${title}`;
}

function hideManualModal() {
    elements.modal.style.display = 'none';
    currentModalType = null;
}

function confirmManualInput() {
    const code = elements.manualCodeInput.value.trim();
    
    if (!code) {
        showNotification('Por favor, digite um código válido', 'error');
        return;
    }
    
    if (currentModalType === 'request') {
        handleRequestCodeScanned(code);
    } else if (currentModalType === 'stock') {
        handleStockCodeScanned(code);
    }
    
    hideModal();
}

// Funções de Histórico
function addToHistory(requestCode, stockCode, isCorrect) {
    const historyItem = {
        id: Date.now(),
        timestamp: new Date().toLocaleString('pt-BR'),
        requestCode: requestCode,
        stockCode: stockCode,
        isCorrect: isCorrect
    };
    
    history.unshift(historyItem);
    saveHistory();
    updateHistoryDisplay();
}

function updateHistoryDisplay() {
    const historyList = elements.historyList;
    
    if (history.length === 0) {
        historyList.innerHTML = '<p class="empty-history">Nenhuma verificação realizada ainda</p>';
        return;
    }
    
    historyList.innerHTML = history.map(item => `
        <div class="history-item ${item.isCorrect ? 'correct' : 'incorrect'}">
            <div class="history-info">
                <div class="history-code">
                    <strong>Solicitação:</strong> ${item.requestCode}<br>
                    <strong>Estoque:</strong> ${item.stockCode}
                </div>
                <small>${item.timestamp}</small>
            </div>
            <div class="history-status ${item.isCorrect ? 'correct' : 'incorrect'}">
                ${item.isCorrect ? '✅ CORRETO' : '❌ INCORRETO'}
            </div>
        </div>
    `).join('');
}

function clearHistory() {
    if (confirm('Tem certeza que deseja limpar todo o histórico?')) {
        history = [];
        saveHistory();
        updateHistoryDisplay();
        showNotification('Histórico limpo com sucesso', 'success');
    }
}

function saveHistory() {
    localStorage.setItem('barcodeHistory', JSON.stringify(history));
}

function loadHistory() {
    const saved = localStorage.getItem('barcodeHistory');
    if (saved) {
        history = JSON.parse(saved);
        updateHistoryDisplay();
    }
}

// Funções de Notificação
function showNotification(message, type = 'info') {
    // Criar elemento de notificação
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.textContent = message;
    
    // Estilos da notificação
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        padding: 15px 20px;
        border-radius: 8px;
        color: white;
        font-weight: bold;
        z-index: 10000;
        transform: translateX(100%);
        transition: transform 0.3s ease;
        max-width: 300px;
        word-wrap: break-word;
    `;
    
    // Cores baseadas no tipo
    const colors = {
        success: '#48bb78',
        error: '#f56565',
        info: '#4299e1',
        warning: '#ed8936'
    };
    
    notification.style.backgroundColor = colors[type] || colors.info;
    
    document.body.appendChild(notification);
    
    // Animar entrada
    setTimeout(() => {
        notification.style.transform = 'translateX(0)';
    }, 100);
    
    // Remover após 3 segundos
    setTimeout(() => {
        notification.style.transform = 'translateX(100%)';
        setTimeout(() => {
            document.body.removeChild(notification);
        }, 300);
    }, 3000);
}

function playNotificationSound(status) {
    // Criar contexto de áudio
    const audioContext = new (window.AudioContext || window.webkitAudioContext)();
    
    if (status === 'correct') {
        // Som de sucesso (frequência ascendente)
        playTone(audioContext, 523.25, 0.1); // C5
        setTimeout(() => playTone(audioContext, 659.25, 0.1), 100); // E5
        setTimeout(() => playTone(audioContext, 783.99, 0.2), 200); // G5
    } else if (status === 'incorrect') {
        // Som de erro (frequência descendente)
        playTone(audioContext, 523.25, 0.2); // C5
        setTimeout(() => playTone(audioContext, 493.88, 0.2), 200); // B4
        setTimeout(() => playTone(audioContext, 466.16, 0.3), 400); // A#4
    }
}

function playTone(audioContext, frequency, duration) {
    const oscillator = audioContext.createOscillator();
    const gainNode = audioContext.createGain();
    
    oscillator.connect(gainNode);
    gainNode.connect(audioContext.destination);
    
    oscillator.frequency.value = frequency;
    oscillator.type = 'sine';
    
    gainNode.gain.setValueAtTime(0.1, audioContext.currentTime);
    gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + duration);
    
    oscillator.start(audioContext.currentTime);
    oscillator.stop(audioContext.currentTime + duration);
}

// Funções de utilidade
function hideModal() {
    elements.modal.style.display = 'none';
}

// Tratamento de erros
window.addEventListener('error', function(e) {
    console.error('Erro na aplicação:', e.error);
    showNotification('Ocorreu um erro inesperado', 'error');
});

// Verificar suporte à câmera
if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
    showNotification('Seu navegador não suporta acesso à câmera', 'error');
}
