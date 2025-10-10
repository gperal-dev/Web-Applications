// Calculadora de Inversión Pro - JavaScript
class InvestmentCalculator {
    constructor() {
        this.charts = {};
        this.currentData = null;
        this.initializeEventListeners();
        this.updateCurrencyLabels(); // Inicializar etiquetas de moneda
    }

    initializeEventListeners() {
        const form = document.getElementById('investment-form');
        const resetBtn = document.getElementById('reset-btn');
        const exportBtn = document.getElementById('export-btn');

        // Verificar que los elementos principales existan
        if (!form) {
            console.error('Formulario de inversión no encontrado');
            return;
        }

        form.addEventListener('submit', (e) => {
            e.preventDefault();
            this.calculateInvestment();
        });

        if (resetBtn) {
            resetBtn.addEventListener('click', () => {
                this.resetForm();
            });
        }

        if (exportBtn) {
            exportBtn.addEventListener('click', () => {
                this.exportData();
            });
        }

        // Validación en tiempo real
        const inputs = form.querySelectorAll('input, select');
        inputs.forEach(input => {
            input.addEventListener('input', () => {
                this.validateInput(input);
            });
        });

        // Event listener para cambio de moneda
        const currencySelect = document.getElementById('currency');
        if (currencySelect) {
            currencySelect.addEventListener('change', () => {
                this.updateCurrencyLabels();
            });
        }
    }

    validateInput(input) {
        const value = parseFloat(input.value);
        const min = parseFloat(input.min) || 0;
        const max = parseFloat(input.max) || Infinity;

        input.style.borderColor = '';
        
        if (isNaN(value) || value < min || value > max) {
            input.style.borderColor = '#f44336';
            return false;
        }
        
        input.style.borderColor = '#4CAF50';
        return true;
    }

    getFormData() {
        return {
            initialAmount: parseFloat(document.getElementById('initial-amount').value) || 0,
            monthlyAmount: parseFloat(document.getElementById('monthly-amount').value) || 0,
            annualReturn: parseFloat(document.getElementById('annual-return').value) || 0,
            inflationRate: parseFloat(document.getElementById('inflation-rate').value) || 0,
            investmentYears: parseInt(document.getElementById('investment-years').value) || 0,
            isCompound: document.getElementById('compound-interest').value === 'true',
            currency: document.getElementById('currency').value || 'USD'
        };
    }

    calculateInvestment() {
        const data = this.getFormData();
        
        // Validar datos
        if (!this.validateFormData(data)) return;

        // Mostrar loading
        this.showLoading();

        // Calcular después de un pequeño delay para mostrar la animación
        setTimeout(() => {
            try {
                const results = this.performCalculations(data);
                
                // Debug: mostrar información de cálculos
                console.log('Datos de entrada:', data);
                console.log('Resultados calculados:', results);
                console.log('Ejemplo año 1:', results.yearlyData[0]);
                
                this.currentData = { ...data, results };
                this.showResultsSection(); // Mostrar sección antes de actualizar elementos
                this.displayResults(results);
                this.createCharts(results);
                this.createTable(results.yearlyData);
                this.calculateScenarios(data);
            } catch (error) {
                console.error('Error en los cálculos:', error);
                alert('Error en los cálculos. Por favor verifica los datos ingresados.');
            } finally {
                this.hideLoading();
            }
        }, 500);
    }

    validateFormData(data) {
        if (data.initialAmount < 0 || data.monthlyAmount < 0) {
            alert('Los montos no pueden ser negativos');
            return false;
        }
        if (data.annualReturn < 0 || data.annualReturn > 50) {
            alert('La rentabilidad anual debe estar entre 0% y 50%');
            return false;
        }
        if (data.inflationRate < 0 || data.inflationRate > 20) {
            alert('La inflación debe estar entre 0% y 20%');
            return false;
        }
        if (data.investmentYears < 1 || data.investmentYears > 50) {
            alert('Los años de inversión deben estar entre 1 y 50');
            return false;
        }
        return true;
    }

    performCalculations(data) {
        const { initialAmount, monthlyAmount, annualReturn, inflationRate, investmentYears, isCompound } = data;
        
        const monthlyReturn = annualReturn / 100 / 12;
        const monthlyInflation = inflationRate / 100 / 12;
        
        let yearlyData = [];
        let currentValue = initialAmount;
        let totalInvested = initialAmount;
        let currentRealValue = initialAmount;

        for (let year = 1; year <= investmentYears; year++) {
            let yearStartValue = currentValue;
            let yearStartRealValue = currentRealValue;
            let yearlyContribution = monthlyAmount * 12;

            if (isCompound) {
                // Interés compuesto mensual
                for (let month = 1; month <= 12; month++) {
                    // Aplicar rendimiento mensual
                    currentValue = currentValue * (1 + monthlyReturn);
                    currentRealValue = currentRealValue * (1 + monthlyReturn - monthlyInflation);
                    
                    // Agregar aporte mensual
                    currentValue += monthlyAmount;
                    currentRealValue += monthlyAmount;
                }
            } else {
                // Interés simple anual
                const annualInterest = yearStartValue * (annualReturn / 100);
                currentValue = yearStartValue + annualInterest + yearlyContribution;
                
                const realAnnualReturn = (annualReturn - inflationRate) / 100;
                const realAnnualInterest = yearStartRealValue * realAnnualReturn;
                currentRealValue = yearStartRealValue + realAnnualInterest + yearlyContribution;
            }

            totalInvested += yearlyContribution;
            
            const gain = currentValue - totalInvested;
            const roi = totalInvested > 0 ? (gain / totalInvested) * 100 : 0;

            yearlyData.push({
                year,
                yearlyContribution,
                nominalValue: currentValue,
                realValue: currentRealValue,
                totalInvested,
                initialAmount: year === 1 ? initialAmount : 0,
                gain,
                roi
            });
        }

        const finalValue = currentValue;
        const finalRealValue = currentRealValue;
        const totalGain = finalValue - totalInvested;
        const totalROI = totalInvested > 0 ? (totalGain / totalInvested) * 100 : 0;

        return {
            initialAmount,
            finalValue,
            finalRealValue,
            totalInvested,
            totalGain,
            totalROI,
            yearlyData,
            inflationImpact: finalValue - finalRealValue
        };
    }

    displayResults(results) {
        // Verificar que los elementos existan antes de actualizarlos
        const elements = {
            'initial-amount-display': results.initialAmount,
            'total-invested': results.totalInvested,
            'final-value': results.finalValue,
            'total-gain': results.totalGain,
            'real-value': results.finalRealValue
        };

        for (const [id, value] of Object.entries(elements)) {
            const element = document.getElementById(id);
            if (element) {
                element.textContent = this.formatCurrency(value);
            } else {
                console.warn(`Elemento con ID '${id}' no encontrado`);
            }
        }

        // Animación de números
        this.animateNumbers();
    }

    createCharts(results) {
        this.createLineChart(results.yearlyData);
        this.createPieChart(results);
        this.createBarChart(results.yearlyData);
    }

    createLineChart(yearlyData) {
        const ctx = document.getElementById('lineChart').getContext('2d');
        
        if (this.charts.lineChart) {
            this.charts.lineChart.destroy();
        }

        const labels = yearlyData.map(data => `Año ${data.year}`);
        const nominalValues = yearlyData.map(data => data.nominalValue);
        const realValues = yearlyData.map(data => data.realValue);
        const investedValues = yearlyData.map(data => data.totalInvested);

        this.charts.lineChart = new Chart(ctx, {
            type: 'line',
            data: {
                labels: labels,
                datasets: [
                    {
                        label: 'Valor Nominal',
                        data: nominalValues,
                        borderColor: '#667eea',
                        backgroundColor: 'rgba(102, 126, 234, 0.1)',
                        borderWidth: 3,
                        fill: true,
                        tension: 0.4,
                        pointBackgroundColor: '#667eea',
                        pointBorderColor: '#ffffff',
                        pointBorderWidth: 2,
                        pointRadius: 6
                    },
                    {
                        label: 'Valor Real (Inflación)',
                        data: realValues,
                        borderColor: '#f093fb',
                        backgroundColor: 'rgba(240, 147, 251, 0.1)',
                        borderWidth: 3,
                        fill: true,
                        tension: 0.4,
                        pointBackgroundColor: '#f093fb',
                        pointBorderColor: '#ffffff',
                        pointBorderWidth: 2,
                        pointRadius: 6
                    },
                    {
                        label: 'Total Invertido',
                        data: investedValues,
                        borderColor: '#4CAF50',
                        backgroundColor: 'rgba(76, 175, 80, 0.1)',
                        borderWidth: 2,
                        fill: false,
                        tension: 0.4,
                        pointBackgroundColor: '#4CAF50',
                        pointBorderColor: '#ffffff',
                        pointBorderWidth: 2,
                        pointRadius: 4
                    }
                ]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        position: 'top',
                        labels: {
                            color: '#ffffff',
                            usePointStyle: true,
                            padding: 20
                        }
                    },
                    tooltip: {
                        mode: 'index',
                        intersect: false,
                        backgroundColor: 'rgba(26, 26, 46, 0.9)',
                        titleColor: '#ffffff',
                        bodyColor: '#ffffff',
                        borderColor: '#667eea',
                        borderWidth: 1,
                        callbacks: {
                            label: (context) => {
                                return `${context.dataset.label}: ${this.formatCurrency(context.parsed.y)}`;
                            }
                        }
                    }
                },
                scales: {
                    x: {
                        grid: {
                            color: 'rgba(176, 179, 199, 0.1)',
                            drawBorder: false
                        },
                        ticks: {
                            color: '#b0b3c7'
                        }
                    },
                    y: {
                        grid: {
                            color: 'rgba(176, 179, 199, 0.1)',
                            drawBorder: false
                        },
                        ticks: {
                            color: '#b0b3c7',
                            callback: (value) => {
                                return this.formatCurrency(value);
                            }
                        }
                    }
                },
                interaction: {
                    mode: 'nearest',
                    axis: 'x',
                    intersect: false
                },
                animation: {
                    duration: 2000,
                    easing: 'easeInOutQuart'
                }
            }
        });
    }

    createPieChart(results) {
        const ctx = document.getElementById('pieChart').getContext('2d');
        
        if (this.charts.pieChart) {
            this.charts.pieChart.destroy();
        }

        // Calcular componentes de la inversión
        const monthlyContributions = results.totalInvested - results.initialAmount;
        
        const data = [
            results.initialAmount,
            monthlyContributions,
            results.totalGain
        ];

        this.charts.pieChart = new Chart(ctx, {
            type: 'doughnut',
            data: {
                labels: ['Aporte Inicial', 'Aportes Mensuales', 'Ganancias'],
                datasets: [{
                    data: data,
                    backgroundColor: [
                        '#ff9800',  // Naranja para aporte inicial
                        '#4CAF50',  // Verde para aportes mensuales
                        '#667eea'   // Azul para ganancias
                    ],
                    borderColor: [
                        '#ffffff',
                        '#ffffff',
                        '#ffffff'
                    ],
                    borderWidth: 3,
                    hoverOffset: 10
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        position: 'bottom',
                        labels: {
                            color: '#ffffff',
                            usePointStyle: true,
                            padding: 20,
                            font: {
                                size: 14
                            }
                        }
                    },
                    tooltip: {
                        backgroundColor: 'rgba(26, 26, 46, 0.9)',
                        titleColor: '#ffffff',
                        bodyColor: '#ffffff',
                        borderColor: '#667eea',
                        borderWidth: 1,
                        callbacks: {
                            label: (context) => {
                                const value = context.parsed;
                                const total = context.dataset.data.reduce((a, b) => a + b, 0);
                                const percentage = ((value / total) * 100).toFixed(1);
                                return `${context.label}: ${this.formatCurrency(value)} (${percentage}%)`;
                            }
                        }
                    }
                },
                animation: {
                    animateRotate: true,
                    duration: 2000
                }
            }
        });
    }

    createBarChart(yearlyData) {
        const ctx = document.getElementById('barChart').getContext('2d');
        
        if (this.charts.barChart) {
            this.charts.barChart.destroy();
        }

        // Tomar solo los últimos 10 años para mejor visualización
        const recentData = yearlyData.slice(-10);
        const labels = recentData.map(data => `Año ${data.year}`);
        const contributions = recentData.map(data => data.yearlyContribution);
        const gains = recentData.map(data => data.gain - (data.year > 1 ? yearlyData[data.year - 2].gain : 0));

        this.charts.barChart = new Chart(ctx, {
            type: 'bar',
            data: {
                labels: labels,
                datasets: [
                    {
                        label: 'Aporte Anual',
                        data: contributions,
                        backgroundColor: '#4CAF50',
                        borderColor: '#ffffff',
                        borderWidth: 1,
                        borderRadius: 6,
                        borderSkipped: false
                    },
                    {
                        label: 'Ganancia Anual',
                        data: gains,
                        backgroundColor: '#667eea',
                        borderColor: '#ffffff',
                        borderWidth: 1,
                        borderRadius: 6,
                        borderSkipped: false
                    }
                ]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        position: 'top',
                        labels: {
                            color: '#ffffff',
                            usePointStyle: true,
                            padding: 20
                        }
                    },
                    tooltip: {
                        backgroundColor: 'rgba(26, 26, 46, 0.9)',
                        titleColor: '#ffffff',
                        bodyColor: '#ffffff',
                        borderColor: '#667eea',
                        borderWidth: 1,
                        callbacks: {
                            label: (context) => {
                                return `${context.dataset.label}: ${this.formatCurrency(context.parsed.y)}`;
                            }
                        }
                    }
                },
                scales: {
                    x: {
                        grid: {
                            color: 'rgba(176, 179, 199, 0.1)',
                            drawBorder: false
                        },
                        ticks: {
                            color: '#b0b3c7'
                        }
                    },
                    y: {
                        grid: {
                            color: 'rgba(176, 179, 199, 0.1)',
                            drawBorder: false
                        },
                        ticks: {
                            color: '#b0b3c7',
                            callback: (value) => {
                                return this.formatCurrency(value);
                            }
                        }
                    }
                },
                animation: {
                    duration: 1500,
                    easing: 'easeInOutQuart'
                }
            }
        });
    }

    createTable(yearlyData) {
        const tbody = document.getElementById('results-tbody');
        tbody.innerHTML = '';

        yearlyData.forEach((data, index) => {
            const row = document.createElement('tr');
            const initialAmountForYear = data.initialAmount || 0;
            
            row.innerHTML = `
                <td>${data.year}</td>
                <td>${initialAmountForYear > 0 ? this.formatCurrency(initialAmountForYear) : '-'}</td>
                <td>${this.formatCurrency(data.yearlyContribution)}</td>
                <td>${this.formatCurrency(data.totalInvested)}</td>
                <td>${this.formatCurrency(data.nominalValue)}</td>
                <td>${this.formatCurrency(data.realValue)}</td>
                <td class="${data.gain >= 0 ? 'text-success' : 'text-error'}">${this.formatCurrency(data.gain)}</td>
                <td class="${data.roi >= 0 ? 'text-success' : 'text-error'}">${data.roi.toFixed(2)}%</td>
            `;
            
            // Destacar la fila del primer año que incluye el aporte inicial
            if (initialAmountForYear > 0) {
                row.style.backgroundColor = 'rgba(102, 126, 234, 0.1)';
                row.style.border = '1px solid rgba(102, 126, 234, 0.3)';
            }
            
            // Animación de aparición
            row.style.opacity = '0';
            row.style.transform = 'translateY(20px)';
            tbody.appendChild(row);
            
            setTimeout(() => {
                row.style.transition = 'all 0.3s ease';
                row.style.opacity = '1';
                row.style.transform = 'translateY(0)';
            }, index * 50);
        });
    }

    calculateScenarios(data) {
        const scenarios = [
            { name: 'conservative', rate: 4 },
            { name: 'moderate', rate: 7 },
            { name: 'aggressive', rate: 12 }
        ];

        scenarios.forEach(scenario => {
            const scenarioData = { ...data, annualReturn: scenario.rate };
            const results = this.performCalculations(scenarioData);
            
            const element = document.getElementById(`${scenario.name}-scenario`);
            element.innerHTML = `
                <strong>Rentabilidad: ${scenario.rate}% anual</strong><br>
                <span style="color: #4CAF50;">Valor Final: ${this.formatCurrency(results.finalValue)}</span><br>
                <span style="color: #667eea;">Ganancia: ${this.formatCurrency(results.totalGain)}</span>
            `;
        });
    }

    formatCurrency(amount) {
        const currency = document.getElementById('currency')?.value || 'USD';
        return new Intl.NumberFormat('es-ES', {
            style: 'currency',
            currency: currency,
            minimumFractionDigits: 0,
            maximumFractionDigits: 0
        }).format(amount);
    }

    updateCurrencyLabels() {
        const currency = document.getElementById('currency').value;
        const symbol = currency === 'EUR' ? '€' : '$';
        
        // Actualizar labels
        const initialLabel = document.getElementById('initial-amount-label');
        const monthlyLabel = document.getElementById('monthly-amount-label');
        
        if (initialLabel) {
            initialLabel.textContent = `Monto Inicial (${symbol})`;
        }
        if (monthlyLabel) {
            monthlyLabel.textContent = `Aporte Mensual (${symbol})`;
        }

        // Si hay resultados mostrados, actualizarlos con la nueva moneda
        if (this.currentData) {
            this.displayResults(this.currentData.results);
            this.createTable(this.currentData.results.yearlyData);
        }
    }

    animateNumbers() {
        const elements = document.querySelectorAll('.amount');
        elements.forEach(el => {
            const finalValue = parseInt(el.textContent.replace(/[^0-9-]/g, ''));
            const increment = finalValue / 50;
            let current = 0;
            
            const timer = setInterval(() => {
                current += increment;
                if (current >= finalValue) {
                    current = finalValue;
                    clearInterval(timer);
                }
                el.textContent = this.formatCurrency(current);
            }, 30);
        });
    }

    showLoading() {
        const resultsSection = document.getElementById('results-section');
        if (!resultsSection) return;
        
        resultsSection.style.display = 'block';
        
        // Crear un overlay de loading sin reemplazar el contenido HTML
        let loadingOverlay = document.getElementById('loading-overlay');
        if (!loadingOverlay) {
            loadingOverlay = document.createElement('div');
            loadingOverlay.id = 'loading-overlay';
            loadingOverlay.style.cssText = `
                position: absolute;
                top: 0;
                left: 0;
                right: 0;
                bottom: 0;
                background: rgba(26, 26, 46, 0.95);
                display: flex;
                align-items: center;
                justify-content: center;
                z-index: 1000;
                border-radius: 20px;
            `;
            loadingOverlay.innerHTML = `
                <div class="chart-loading">
                    <div style="text-align: center; color: white;">
                        <h3>Calculando su inversión...</h3>
                        <p>Analizando proyecciones y generando gráficos</p>
                    </div>
                </div>
            `;
            resultsSection.style.position = 'relative';
            resultsSection.appendChild(loadingOverlay);
        } else {
            loadingOverlay.style.display = 'flex';
        }
    }

    hideLoading() {
        const loadingOverlay = document.getElementById('loading-overlay');
        if (loadingOverlay) {
            loadingOverlay.style.display = 'none';
        }
    }

    showResultsSection() {
        const resultsSection = document.getElementById('results-section');
        resultsSection.style.display = 'block';
        resultsSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }

    resetForm() {
        document.getElementById('investment-form').reset();
        document.getElementById('results-section').style.display = 'none';
        
        // Limpiar overlay de loading
        const loadingOverlay = document.getElementById('loading-overlay');
        if (loadingOverlay) {
            loadingOverlay.remove();
        }
        
        // Destruir gráficos existentes
        Object.values(this.charts).forEach(chart => {
            if (chart) chart.destroy();
        });
        this.charts = {};
        this.currentData = null;

        // Restaurar valores por defecto
        document.getElementById('initial-amount').value = '10000';
        document.getElementById('monthly-amount').value = '500';
        document.getElementById('annual-return').value = '7';
        document.getElementById('inflation-rate').value = '3';
        document.getElementById('investment-years').value = '20';
        document.getElementById('compound-interest').value = 'true';
        document.getElementById('currency').value = 'USD';
        
        // Actualizar etiquetas de moneda
        this.updateCurrencyLabels();
    }

    exportData() {
        if (!this.currentData) {
            alert('Primero debe realizar un cálculo para exportar datos');
            return;
        }

        const { results } = this.currentData;
        let csvContent = 'Año,Aporte Anual,Valor Nominal,Valor Real,Ganancia,ROI\n';
        
        results.yearlyData.forEach(data => {
            csvContent += `${data.year},${data.yearlyContribution},${data.nominalValue.toFixed(2)},${data.realValue.toFixed(2)},${data.gain.toFixed(2)},${data.roi.toFixed(2)}%\n`;
        });

        const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
        const link = document.createElement('a');
        const url = URL.createObjectURL(blob);
        link.setAttribute('href', url);
        link.setAttribute('download', `proyeccion_inversion_${new Date().toISOString().split('T')[0]}.csv`);
        link.style.visibility = 'hidden';
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    }
}

// Inicializar la aplicación cuando el DOM esté listo
document.addEventListener('DOMContentLoaded', () => {
    try {
        // Verificar que los elementos principales existan
        const requiredElements = [
            'investment-form',
            'results-section',
            'initial-amount-display',
            'total-invested',
            'final-value',
            'total-gain',
            'real-value',
            'currency',
            'initial-amount-label',
            'monthly-amount-label'
        ];
        
        const missingElements = requiredElements.filter(id => !document.getElementById(id));
        
        if (missingElements.length > 0) {
            console.error('Elementos faltantes en el DOM:', missingElements);
            alert('Error: Algunos elementos no se cargaron correctamente. Por favor recarga la página.');
            return;
        }
        
        new InvestmentCalculator();
    } catch (error) {
        console.error('Error al inicializar la calculadora:', error);
        alert('Error al cargar la aplicación. Por favor recarga la página.');
    }
});

// Agregar estilos CSS adicionales para la tabla
const additionalStyles = `
    .text-success { color: #4CAF50 !important; }
    .text-error { color: #f44336 !important; }
    .results-section { animation: fadeInUp 0.8s ease; }
`;

const styleSheet = document.createElement('style');
styleSheet.textContent = additionalStyles;
document.head.appendChild(styleSheet);