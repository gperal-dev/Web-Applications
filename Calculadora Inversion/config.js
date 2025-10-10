// Configuración Avanzada de la Calculadora de Inversión
const CalculatorConfig = {
    // Configuración de límites
    limits: {
        minInitialAmount: 0,
        maxInitialAmount: 10000000,
        minMonthlyAmount: 0,
        maxMonthlyAmount: 100000,
        minAnnualReturn: 0,
        maxAnnualReturn: 50,
        minInflationRate: 0,
        maxInflationRate: 20,
        minInvestmentYears: 1,
        maxInvestmentYears: 50
    },

    // Configuración de colores para gráficos
    chartColors: {
        primary: '#667eea',
        secondary: '#764ba2',
        accent: '#f093fb',
        success: '#4CAF50',
        warning: '#ff9800',
        error: '#f44336',
        nominalValue: '#667eea',
        realValue: '#f093fb',
        invested: '#4CAF50',
        gains: '#667eea',
        contributions: '#4CAF50'
    },

    // Configuración de monedas
    currency: {
        code: 'USD',
        symbol: '$',
        locale: 'es-ES'
    },

    // Configuración de validación
    validation: {
        realTimeValidation: true,
        showValidationMessages: true,
        highlightErrors: true
    },

    // Configuración de animaciones
    animations: {
        duration: 2000,
        easing: 'easeInOutQuart',
        enableChartAnimations: true,
        enableNumberAnimations: true,
        enablePageTransitions: true
    },

    // Configuración de exportación
    export: {
        includeCharts: true,
        dateFormat: 'YYYY-MM-DD',
        filename: 'proyeccion_inversion'
    },

    // Valores por defecto del formulario
    defaults: {
        initialAmount: 10000,
        monthlyAmount: 500,
        annualReturn: 7,
        inflationRate: 3,
        investmentYears: 20,
        compoundInterest: true
    },

    // Configuración de escenarios
    scenarios: {
        conservative: { rate: 4, label: 'Conservador' },
        moderate: { rate: 7, label: 'Moderado' },
        aggressive: { rate: 12, label: 'Agresivo' }
    },

    // Configuración de formato de números
    formatting: {
        minimumFractionDigits: 0,
        maximumFractionDigits: 0,
        showThousandsSeparator: true,
        percentageDecimals: 2
    },

    // Configuración de tabla
    table: {
        maxVisibleRows: 50,
        showPagination: true,
        alternateRowColors: true,
        highlightBestYear: true
    },

    // Mensajes del sistema
    messages: {
        calculating: 'Calculando su inversión...',
        noData: 'Primero debe realizar un cálculo para exportar datos',
        exportSuccess: 'Datos exportados exitosamente',
        validationError: 'Por favor verifica los datos ingresados',
        networkError: 'Error de conexión. Verifique su internet.'
    },

    // Configuración de rendimiento
    performance: {
        enableLazyLoading: true,
        debounceValidation: 300,
        maxDataPoints: 1000,
        enableWorkers: false
    }
};

// Utilidad para aplicar configuración personalizada
function applyCustomConfig(customConfig) {
    return Object.assign({}, CalculatorConfig, customConfig);
}

// Exportar configuración si está disponible
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { CalculatorConfig, applyCustomConfig };
}