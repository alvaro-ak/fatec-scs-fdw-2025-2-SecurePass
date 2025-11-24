// Elementos do DOM
const passwordInput = document.getElementById('passwordInput');
const togglePassword = document.getElementById('togglePassword');
const strengthProgress = document.getElementById('strengthProgress');
const strengthText = document.getElementById('strengthText');
const feedbackList = document.getElementById('feedbackList');
const securityAlert = document.getElementById('securityAlert');

// Estado da aplicação
let isPasswordVisible = false;

// Event Listeners
passwordInput.addEventListener('input', evaluatePassword);
togglePassword.addEventListener('click', togglePasswordVisibility);

// Função para alternar visibilidade da senha
function togglePasswordVisibility() {
    isPasswordVisible = !isPasswordVisible;
    passwordInput.type = isPasswordVisible ? 'text' : 'password';
    togglePassword.textContent = isPasswordVisible ? '🙈' : '👁️';
}

// Função principal de avaliação da senha
function evaluatePassword() {
    const password = passwordInput.value;
    
    if (password.length === 0) {
        resetEvaluation();
        return;
    }
    
    const evaluation = calculatePasswordStrength(password);
    updateUI(evaluation);
}

// Função para calcular a força da senha
function calculatePasswordStrength(password) {
    let score = 0;
    let feedback = [];
    let strength = 'weak';
    
    // Critério: Comprimento
    if (password.length >= 8) {
        score += 20;
    } else {
        feedback.push('Adicione mais caracteres (mínimo 8)');
    }
    
    if (password.length >= 12) {
        score += 10;
    } else if (password.length >= 8) {
        feedback.push('Recomendado: pelo menos 12 caracteres');
    }
    
    // Critério: Letras minúsculas
    if (/[a-z]/.test(password)) {
        score += 15;
    } else {
        feedback.push('Inclua letras minúsculas (a-z)');
    }
    
    // Critério: Letras maiúsculas
    if (/[A-Z]/.test(password)) {
        score += 15;
    } else {
        feedback.push('Inclua letras maiúsculas (A-Z)');
    }
    
    // Critério: Números
    if (/[0-9]/.test(password)) {
        score += 15;
    } else {
        feedback.push('Inclua números (0-9)');
    }
    
    // Critério: Caracteres especiais
    if (/[^a-zA-Z0-9]/.test(password)) {
        score += 15;
    } else {
        feedback.push('Inclua símbolos especiais (!@#$%^&*)');
    }
    
    // Critério: Sequências comuns
    if (hasCommonSequences(password)) {
        score -= 10;
        feedback.push('Evite sequências óbvias (123, abc, qwerty)');
    }
    
    // Critério: Repetições
    if (hasRepeatedCharacters(password)) {
        score -= 5;
        feedback.push('Evite repetições excessivas de caracteres');
    }
    
    // Determinar força
    if (score >= 80) {
        strength = 'strong';
    } else if (score >= 60) {
        strength = 'good';
    } else if (score >= 40) {
        strength = 'fair';
    }
    
    return {
        score: Math.max(0, Math.min(100, score)),
        strength: strength,
        feedback: feedback
    };
}

// Função para detectar sequências comuns
function hasCommonSequences(password) {
    const commonSequences = [
        '123', '234', '345', '456', '567', '678', '789',
        'abc', 'bcd', 'cde', 'def', 'efg', 'fgh', 'ghi',
        'qwerty', 'asdf', 'zxcv', '1234', 'abcd'
    ];
    
    const lowerPassword = password.toLowerCase();
    return commonSequences.some(seq => lowerPassword.includes(seq));
}

// Função para detectar repetições excessivas
function hasRepeatedCharacters(password) {
    return /(.)\1{2,}/.test(password);
}

// Função para atualizar a interface
function updateUI(evaluation) {
    // Atualizar barra de progresso
    strengthProgress.className = `strength-progress ${evaluation.strength}`;
    
    // Atualizar texto de força
    const strengthLabels = {
        weak: 'Fraca',
        fair: 'Razoável', 
        good: 'Boa',
        strong: 'Forte'
    };
    
    strengthText.textContent = `Força: ${strengthLabels[evaluation.strength]} - ${evaluation.score}/100`;
    strengthText.className = `strength-text ${evaluation.strength}`;
    
    // Atualizar feedback
    updateFeedback(evaluation.feedback);
    
    // Simular verificação de vazamento (placeholder)
    checkForDataBreach(passwordInput.value);
}

// Função para atualizar o feedback
function updateFeedback(feedback) {
    feedbackList.innerHTML = '';
    
    if (feedback.length === 0) {
        const li = document.createElement('li');
        li.textContent = 'Excelente! Sua senha atende a todos os critérios de segurança.';
        li.className = 'completed';
        feedbackList.appendChild(li);
    } else {
        feedback.forEach(item => {
            const li = document.createElement('li');
            li.textContent = item;
            feedbackList.appendChild(li);
        });
    }
}

// Função placeholder para verificação de vazamento
function checkForDataBreach(password) {
    // Esta é uma implementação placeholder
    // Em um ambiente real, isso seria feito via API segura
    const commonWeakPasswords = [
        '123456', 'password', '123456789', '12345678', '12345',
        '1234567', '1234567890', 'qwerty', 'abc123', 'password123'
    ];
    
    if (commonWeakPasswords.includes(password.toLowerCase())) {
        securityAlert.classList.remove('hidden');
    } else {
        securityAlert.classList.add('hidden');
    }
}

// Função para resetar a avaliação
function resetEvaluation() {
    strengthProgress.className = 'strength-progress';
    strengthProgress.style.width = '0%';
    strengthText.textContent = 'Digite uma senha para avaliar sua força';
    strengthText.className = 'strength-text';
    feedbackList.innerHTML = '';
    securityAlert.classList.add('hidden');
}
