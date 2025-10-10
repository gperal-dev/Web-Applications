# 📊 Calculadora de Inversión Pro

Una calculadora de inversión moderna y completa que permite analizar y proyectar el crecimiento de inversiones con precisión matemática y visualizaciones espectaculares.

## 🚀 Características Principales

### 💰 Cálculos Financieros
- **Interés Compuesto y Simple**: Soporte para ambos tipos de cálculo
- **Inflación**: Consideración del impacto inflacionario en el valor real
- **Aportes Mensuales**: Cálculo con contribuciones periódicas
- **Proyecciones a Largo Plazo**: Hasta 50 años de análisis

### 📈 Visualizaciones Interactivas
- **Gráfico de Línea**: Evolución temporal de la inversión
- **Gráfico Circular**: Composición entre capital invertido y ganancias
- **Gráfico de Barras**: Comparación de aportes vs ganancias anuales
- **Animaciones Fluidas**: Transiciones suaves en todos los gráficos

### 📊 Análisis Detallado
- **Tabla Año por Año**: Proyección detallada con métricas clave
- **Comparador de Escenarios**: Análisis conservador, moderado y agresivo
- **Métricas Principales**: ROI, valor real, ganancia total
- **Exportación de Datos**: Descarga en formato CSV

### 🎨 Diseño Moderno
- **Interfaz Oscura**: Diseño elegante y profesional
- **Responsive**: Adaptable a todos los dispositivos
- **Animaciones CSS**: Efectos visuales atractivos
- **UX Optimizada**: Experiencia de usuario intuitiva

## 🛠️ Tecnologías Utilizadas

- **HTML5**: Estructura semántica y accesible
- **CSS3**: Estilos modernos con gradientes y animaciones
- **JavaScript ES6+**: Lógica de cálculos y manipulación del DOM
- **Chart.js**: Biblioteca para gráficos interactivos
- **Font Awesome**: Iconos vectoriales

## 📋 Parámetros de Entrada

| Parámetro | Descripción | Rango |
|-----------|-------------|-------|
| **Monto Inicial** | Capital inicial a invertir | $0 - ∞ |
| **Aporte Mensual** | Contribución mensual | $0 - ∞ |
| **Rentabilidad Anual** | Tasa de retorno esperada | 0% - 50% |
| **Inflación Anual** | Tasa de inflación esperada | 0% - 20% |
| **Años de Inversión** | Período de la inversión | 1 - 50 años |
| **Tipo de Interés** | Simple o Compuesto | Selección |

## 🧮 Fórmulas Utilizadas

### Interés Compuesto
```
VF = VA × (1 + r)^n + PMT × [((1 + r)^n - 1) / r]
```

### Valor Real (Ajustado por Inflación)
```
Valor Real = Valor Nominal / (1 + inflación)^años
```

### ROI (Retorno de Inversión)
```
ROI = (Ganancia / Capital Invertido) × 100
```

## 🎯 Casos de Uso

### 👤 Inversionista Principiante
- Evaluar diferentes estrategias de inversión
- Comprender el impacto del interés compuesto
- Planificar ahorros para objetivos específicos

### 📊 Asesor Financiero
- Mostrar proyecciones a clientes
- Comparar diferentes escenarios
- Generar reportes profesionales

### 🎓 Educación Financiera
- Enseñar conceptos de inversión
- Demostrar el valor del tiempo en las inversiones
- Visualizar el impacto de la inflación

## 🔧 Instalación y Uso

### Requisitos
- Navegador web moderno (Chrome, Firefox, Safari, Edge)
- Conexión a internet (para cargar Chart.js y Font Awesome)

### Pasos
1. **Descargar**: Clona o descarga los archivos del proyecto
2. **Abrir**: Abre `index.html` en tu navegador
3. **Configurar**: Ingresa los parámetros de tu inversión
4. **Calcular**: Haz clic en "Calcular Inversión"
5. **Analizar**: Revisa los gráficos y tabla de resultados

## 📁 Estructura del Proyecto

```
Calculadora-Inversion/
├── index.html          # Estructura principal
├── styles.css          # Estilos y animaciones
├── script.js           # Lógica de cálculos
└── README.md           # Documentación
```

## 🎨 Personalización

### Colores del Tema
```css
:root {
    --primary-color: #667eea;
    --secondary-color: #764ba2;
    --accent-color: #f093fb;
    --success-color: #4CAF50;
}
```

### Configuración de Gráficos
Los gráficos pueden personalizarse modificando las opciones en `script.js`:
```javascript
// Ejemplo: Cambiar colores del gráfico de línea
datasets: [{
    borderColor: '#tu-color-personalizado',
    backgroundColor: 'rgba(tu, color, personalizado, 0.1)'
}]
```

## 🧪 Validaciones Implementadas

- ✅ Montos no negativos
- ✅ Rentabilidad entre 0% y 50%
- ✅ Inflación entre 0% y 20%
- ✅ Años de inversión entre 1 y 50
- ✅ Validación en tiempo real
- ✅ Feedback visual de errores

## 📊 Ejemplos de Resultados

### Escenario Ejemplo
- **Monto Inicial**: $10,000
- **Aporte Mensual**: $500
- **Rentabilidad**: 7% anual
- **Inflación**: 3% anual
- **Período**: 20 años

### Resultados Esperados
- **Total Invertido**: $130,000
- **Valor Final**: ~$345,000
- **Ganancia Total**: ~$215,000
- **ROI**: ~165%

## 🔮 Futuras Mejoras

- [ ] Soporte para múltiples monedas
- [ ] Análisis de riesgo y volatilidad
- [ ] Comparación con índices de mercado
- [ ] Alertas y notificaciones
- [ ] Integración con APIs financieras
- [ ] Modo claro/oscuro
- [ ] Guardado de escenarios

## 🤝 Contribuciones

Las contribuciones son bienvenidas. Para contribuir:

1. Fork el proyecto
2. Crea una rama para tu feature
3. Commit tus cambios
4. Push a la rama
5. Abre un Pull Request

## 📝 Licencia

Este proyecto está bajo la Licencia MIT. Consulta el archivo `LICENSE` para más detalles.

## 🙏 Agradecimientos

- **Chart.js** por la excelente biblioteca de gráficos
- **Font Awesome** por los iconos
- **MDN Web Docs** por la documentación de referencia

## 📞 Soporte

Si encuentras algún problema o tienes sugerencias:
- Abre un issue en GitHub
- Envía un email con tu consulta
- Revisa la documentación

---

**Desarrollado con ❤️ para democratizar la educación financiera**