// ===== PREDICTION PAGE JAVASCRIPT =====

// Switch between tabs
function switchTab(tabName) {
    // Hide all tab contents
    const contents = document.querySelectorAll('.tab-content');
    contents.forEach(content => content.classList.remove('active'));
    
    // Remove active class from all buttons
    const buttons = document.querySelectorAll('.tab-button');
    buttons.forEach(button => button.classList.remove('active'));
    
    // Show selected tab
    const selectedTab = document.getElementById(tabName);
    if (selectedTab) {
        selectedTab.classList.add('active');
    }
    
    // Add active class to clicked button
    if (event && event.target) {
        event.target.closest('.tab-button').classList.add('active');
    }
}

// ===== CLASSIFIER PREDICTION FUNCTION =====
function predictClassifier() {
    const features = [];
    let isValid = true;
    
    // Collect classifier features (11 features)
    for (let i = 0; i < 11; i++) {
        const input = document.getElementById(`clf_feat${i}`);
        let value;
        
        // Handle both input and select elements
        if (input.tagName === 'SELECT') {
            if (!input.value) {
                input.style.borderColor = 'var(--danger-color)';
                isValid = false;
                continue;
            }
            value = parseFloat(input.value);
        } else {
            value = parseFloat(input.value);
        }
        
        if (isNaN(value)) {
            input.style.borderColor = 'var(--danger-color)';
            isValid = false;
        } else {
            input.style.borderColor = '';
            features.push(value);
        }
    }
    
    if (!isValid) {
        showError('clfResult', 'Please enter valid numbers for all features');
        return;
    }
    
    // Show loading
    const loadingEl = document.getElementById('clfLoading');
    const resultEl = document.getElementById('clfResult');
    loadingEl.style.display = 'flex';
    resultEl.style.display = 'none';
    
    // Scroll to result
    setTimeout(() => {
        resultEl.scrollIntoView({ behavior: 'smooth' });
    }, 100);
    
    // Make prediction
    fetch('/predict/objective1', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ features: features })
    })
    .then(response => {
        if (!response.ok) throw new Error('Network error');
        return response.json();
    })
    .then(data => {
        loadingEl.style.display = 'none';
        displayResult('clfResult', data.prediction, 'Classification Prediction');
    })
    .catch(error => {
        loadingEl.style.display = 'none';
        showError('clfResult', 'Prediction failed: ' + error.message);
    });
}

// ===== REGRESSOR PREDICTION FUNCTION =====
function predictRegressor() {
    const features = [];
    let isValid = true;
    
    // Collect regressor features (11 features)
    for (let i = 0; i < 11; i++) {
        const input = document.getElementById(`reg_feat${i}`);
        let value;
        
        // Handle both input and select elements
        if (input.tagName === 'SELECT') {
            if (!input.value) {
                input.style.borderColor = 'var(--danger-color)';
                isValid = false;
                continue;
            }
            value = parseFloat(input.value);
        } else {
            value = parseFloat(input.value);
        }
        
        if (isNaN(value)) {
            input.style.borderColor = 'var(--danger-color)';
            isValid = false;
        } else {
            input.style.borderColor = '';
            features.push(value);
        }
    }
    
    if (!isValid) {
        showError('regResult', 'Please enter valid numbers for all features');
        return;
    }
    
    // Show loading
    const loadingEl = document.getElementById('regLoading');
    const resultEl = document.getElementById('regResult');
    loadingEl.style.display = 'flex';
    resultEl.style.display = 'none';
    
    // Scroll to result
    setTimeout(() => {
        resultEl.scrollIntoView({ behavior: 'smooth' });
    }, 100);
    
    // Make prediction
    fetch('/predict/objective2', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ features: features })
    })
    .then(response => {
        if (!response.ok) throw new Error('Network error');
        return response.json();
    })
    .then(data => {
        loadingEl.style.display = 'none';
        displayResult('regResult', data.prediction, 'Regression Prediction');
    })
    .catch(error => {
        loadingEl.style.display = 'none';
        showError('regResult', 'Prediction failed: ' + error.message);
    });
}

// Display result
function displayResult(elementId, prediction, title) {
    const resultEl = document.getElementById(elementId);
    
    // Format prediction value
    let predictionValue;
    if (Array.isArray(prediction)) {
        predictionValue = prediction[0];
    } else {
        predictionValue = prediction;
    }
    
    // Convert numeric prediction to integer for classifier
    const numericPrediction = Math.round(parseFloat(predictionValue));
    
    // Map classifier predictions to meaningful labels
    const classLabels = {
        0: 'Dropout',
        1: 'Enrolled',
        2: 'Graduate'
    };
    
    // Color mapping for different outcomes
    const classColors = {
        0: { text: '#f56565', bg: 'rgba(245, 101, 101, 0.1)' },      // Red for Dropout
        1: { text: '#48bb78', bg: 'rgba(72, 187, 120, 0.1)' },       // Green for Enrolled
        2: { text: '#4299e1', bg: 'rgba(66, 153, 225, 0.1)' }        // Blue for Graduate
    };
    
    // Determine if this is a classifier or regressor result
    const isClassifier = elementId === 'clfResult';
    let displayValue, displayLabel, valueColor, valueBg;
    
    if (isClassifier) {
        // For classifier, show the class label
        displayLabel = classLabels[numericPrediction] || 'Unknown';
        displayValue = displayLabel;
        const colors = classColors[numericPrediction] || { text: '#5850ec', bg: 'rgba(88, 80, 236, 0.1)' };
        valueColor = colors.text;
        valueBg = colors.bg;
    } else {
        // For regressor, show the numeric value
        displayValue = typeof predictionValue === 'number' 
            ? predictionValue.toFixed(4) 
            : predictionValue;
        displayLabel = 'Prediction';
        valueColor = '#5850ec';
        valueBg = 'rgba(88, 80, 236, 0.1)';
    }
    
    if (isClassifier) {
        // Classifier result - text only
        let resultHTML = `
            <div class="result-title">
                <i class="fas fa-check-circle"></i>
                ${title}
            </div>
            <div class="result-value" style="color: ${valueColor}; background: linear-gradient(135deg, ${valueBg} 0%, ${valueBg.replace('0.1', '0.05')} 100%);">
                ${displayValue}
            </div>
            <div class="result-details">
                <div class="result-detail">
                    <div class="result-detail-label">Classification</div>
                    <div class="result-detail-value">${displayValue}</div>
                </div>
                <div class="result-detail">
                    <div class="result-detail-label">Status</div>
                    <div class="result-detail-value">Prediction Complete</div>
                </div>
                <div class="result-detail">
                    <div class="result-detail-label">Timestamp</div>
                    <div class="result-detail-value">${new Date().toLocaleTimeString()}</div>
                </div>
            </div>
        `;
        resultEl.innerHTML = resultHTML;
    } else {
        // Regressor result - with chart
        const predictionNum = parseFloat(displayValue);
        
        // Determine status based on prediction value
        let status, statusColor;
        if (predictionNum < 0.5) {
            status = 'Low Value';
            statusColor = '#f56565'; // Red
        } else if (predictionNum < 1.0) {
            status = 'Moderate Value';
            statusColor = '#ed8936'; // Orange
        } else if (predictionNum < 1.5) {
            status = 'Medium Value';
            statusColor = '#ecc94b'; // Yellow
        } else if (predictionNum < 2.0) {
            status = 'High Value';
            statusColor = '#48bb78'; // Green
        } else {
            status = 'Very High Value';
            statusColor = '#4299e1'; // Blue
        }
        
        const textHTML = `
            <div class="result-title">
                <i class="fas fa-check-circle"></i>
                ${title}
            </div>
            <div class="result-value" style="color: ${valueColor}; background: linear-gradient(135deg, ${valueBg} 0%, ${valueBg.replace('0.1', '0.05')} 100%);">
                ${displayValue}
            </div>
            <div class="result-details">
                <div class="result-detail">
                    <div class="result-detail-label">Predicted Value</div>
                    <div class="result-detail-value">${displayValue}</div>
                </div>
                <div class="result-detail">
                    <div class="result-detail-label">Status</div>
                    <div class="result-detail-value" style="color: ${statusColor}; font-weight: 700;">${status}</div>
                </div>
                <div class="result-detail">
                    <div class="result-detail-label">Timestamp</div>
                    <div class="result-detail-value">${new Date().toLocaleTimeString()}</div>
                </div>
            </div>
        `;
        
        // Update text part
        resultEl.querySelector('.result-text-part').innerHTML = textHTML;
        
        // Create chart
        setTimeout(() => {
            createRegressionChart(predictionNum);
        }, 100);
    }
    
    resultEl.classList.remove('error');
    resultEl.classList.add('show');
}

// Create regression prediction chart
function createRegressionChart(predictionValue) {
    const chartCanvas = document.getElementById('regressionChart');
    
    // Destroy existing chart if it exists
    if (window.regressionChart && typeof window.regressionChart.destroy === 'function') {
        window.regressionChart.destroy();
    }
    
    // Create chart context
    const ctx = chartCanvas.getContext('2d');
    
    // Calculate chart data
    const minValue = Math.max(0, predictionValue - 2);
    const maxValue = predictionValue + 2;
    
    window.regressionChart = new Chart(ctx, {
        type: 'bar',
        data: {
            labels: ['Prediction Result'],
            datasets: [
                {
                    label: 'Predicted Value',
                    data: [predictionValue],
                    backgroundColor: 'rgba(88, 80, 236, 0.8)',
                    borderColor: '#5850ec',
                    borderWidth: 2,
                    borderRadius: 8,
                    barThickness: 60
                }
            ]
        },
        options: {
            indexAxis: 'y',
            responsive: true,
            maintainAspectRatio: true,
            plugins: {
                legend: {
                    display: true,
                    position: 'top',
                    labels: {
                        font: { size: 14, weight: 600 },
                        color: '#333',
                        padding: 15
                    }
                },
                title: {
                    display: true,
                    text: 'Regression Model Prediction',
                    font: { size: 16, weight: 700 },
                    color: '#333',
                    padding: 20
                }
            },
            scales: {
                x: {
                    beginAtZero: true,
                    min: minValue,
                    max: maxValue,
                    ticks: {
                        font: { size: 12 },
                        color: '#666'
                    },
                    grid: {
                        color: 'rgba(0, 0, 0, 0.05)',
                        drawBorder: true
                    }
                },
                y: {
                    ticks: {
                        font: { size: 13, weight: 600 },
                        color: '#333'
                    },
                    grid: {
                        display: false
                    }
                }
            }
        }
    });
}

// Show error
function showError(elementId, message) {
    const resultEl = document.getElementById(elementId);
    
    const errorHTML = `
        <div class="result-title">
            <i class="fas fa-exclamation-circle"></i>
            Prediction Error
        </div>
        <div class="error-message">${message}</div>
    `;
    
    resultEl.innerHTML = errorHTML;
    resultEl.classList.add('error');
    resultEl.classList.add('show');
}

// Tab button event listeners
document.addEventListener('DOMContentLoaded', function() {
    // Tab button setup
    const tabButtons = document.querySelectorAll('.tab-btn');
    const tabContents = document.querySelectorAll('.tab-content');
    
    if (tabButtons.length > 0) {
        tabButtons[0].classList.add('active');
        tabContents[0].classList.add('active');
        
        tabButtons.forEach((btn, index) => {
            btn.addEventListener('click', () => {
                tabButtons.forEach(b => b.classList.remove('active'));
                tabContents.forEach(c => c.classList.remove('active'));
                
                btn.classList.add('active');
                tabContents[index].classList.add('active');
            });
        });
    }
});
