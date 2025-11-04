// Lógica del Analizador Léxico (contenido de lexer.js)
// Este archivo contiene toda la lógica necesaria para el análisis léxico.

// 1. DEFINICIÓN DE LA TABLA DE TOKENS
const TABLA_TOKENS = {
    // Palabras Reservadas del lenguaje ficticio
    palabras_reservadas: { 'if': 1, 'else': 2, 'read': 3, 'readIn': 4, 'for': 5, 'then': 6 },
    
    // Identificadores (clasificación interna)
    identificadores: { 'ID': 21, 'ID_ent': 22, 'ID_real': 23, 'ID_string': 24, 'ID_rutina': 25 },
    
    // Constantes
    constantes: { 'cte_entera': 41, 'cte_real': 42, 'cte_string': 43 },
    
    // Operadores Aritméticos
    operadores_aritmeticos: { '+': 51, '-': 52, '*': 53, '/': 54 },
    
    // Operadores Relacionales (incluye asignación '=' si se usa para ambos propósitos)
    operadores_relacionales: { '>': 61, '<': 62, '>=': 63, '<=': 64, '=': 65 }, 
    
    // Símbolos de Puntuación
    simbolos_puntuacion: { '(': 71, ')': 72, '[': 73, ']': 74 },
    
    // Operadores Lógicos
    operadores_logicos: { 'and': 81, 'or': 82, 'not': 83 }
};

// Función auxiliar para formatear la salida en la tabla
function formatResult(tipo, simbolo, numeroToken, valorToken, numLinea) {
    // Determina el valor interno del token (-1: no aplica, -2: ID/Genérico, -3: CTE)
    let valorID = (tipo === 'Identificador' || tipo === 'Constante') ? '-2' : '-1';
    if (tipo.startsWith('Constante')) valorID = '-3'; 

    return `${tipo.padEnd(25)} | ${simbolo.padEnd(15)} | ${String(numeroToken).padEnd(5)} | ${valorID.padEnd(5)} | Línea ${numLinea}`;
}

// 2. FUNCIÓN PRINCIPAL DE ANÁLISIS LÉXICO
function analizarCodigo(codigoFuente) {
    const resultados = [];
    // Dividir por líneas para rastrear el número de línea
    const lineas = codigoFuente.split('\n');

    // Expresión regular maestra para tokenizar la línea
    const regexSeparador = new RegExp(
        // Captura: comentarios de bloque, de línea, espacios, identificadores, números (enteros/reales),
        // o cualquier símbolo individual (operadores, paréntesis)
        /(\/\*[\s\S]*?\*\/|\/\/.*|\s+|[a-zA-Z_]\w*|[0-9]+(?:\.[0-9]+)?|[><]=?|[+\-*/=()]|\[|\])/g
    );


    lineas.forEach((linea, index) => {
        const numLinea = index + 1;
        let match;
        
        // Reiniciar la búsqueda de RegExp para cada línea
        regexSeparador.lastIndex = 0; 

        // Iterar sobre todos los matches encontrados en la línea
        while ((match = regexSeparador.exec(linea)) !== null) {
            const simbolo = match[0];

            // 1. IGNORAR ESPACIOS Y COMENTARIOS
            if (simbolo.trim() === '' || simbolo.startsWith('//') || simbolo.startsWith('/*')) {
                continue;
            }
            
            let tokenType = '';
            let tokenNumber = -1;
            const simboloLower = simbolo.toLowerCase();

            // 2. CLASIFICACIÓN DEL TOKEN
            
            // Palabras Reservadas y Operadores Lógicos (basados en texto)
            if (TABLA_TOKENS.palabras_reservadas.hasOwnProperty(simboloLower)) {
                tokenType = 'Palabra reservada';
                tokenNumber = TABLA_TOKENS.palabras_reservadas[simboloLower];
            } 
            else if (TABLA_TOKENS.operadores_logicos.hasOwnProperty(simboloLower)) {
                tokenType = 'Operador lógico';
                tokenNumber = TABLA_TOKENS.operadores_logicos[simboloLower];
            }
            // Constantes Numéricas
            else if (!isNaN(simbolo) && simbolo.trim() !== '' && /^\d+(\.\d+)?$/.test(simbolo)) {
                if (simbolo.includes('.')) {
                    tokenType = 'Constante real';
                    tokenNumber = TABLA_TOKENS.constantes.cte_real;
                } else {
                    tokenType = 'Constante entera';
                    tokenNumber = TABLA_TOKENS.constantes.cte_entera;
                }
            } 
            // Operadores y Símbolos (basados en caracteres)
            else if (TABLA_TOKENS.operadores_relacionales.hasOwnProperty(simbolo)) {
                tokenType = 'Operador relacional';
                tokenNumber = TABLA_TOKENS.operadores_relacionales[simbolo];
            } 
            else if (TABLA_TOKENS.operadores_aritmeticos.hasOwnProperty(simbolo)) {
                tokenType = 'Operador aritmético';
                tokenNumber = TABLA_TOKENS.operadores_aritmeticos[simbolo];
            } 
            else if (TABLA_TOKENS.simbolos_puntuacion.hasOwnProperty(simbolo)) {
                tokenType = 'Símbolo de puntuación';
                tokenNumber = TABLA_TOKENS.simbolos_puntuacion[simbolo];
            }
            // Identificadores (debe seguir el patrón ID)
            else if (/^[a-zA-Z_]\w*$/.test(simbolo)) {
                tokenType = 'Identificador';
                tokenNumber = TABLA_TOKENS.identificadores.ID;
            }
            // Error Léxico
            else {
                 tokenType = '*** ERROR LÉXICO ***';
                 tokenNumber = 99; // Token de error
            }

            // Añadir el resultado al arreglo
            if (tokenType) {
                resultados.push(formatResult(tokenType, simbolo, tokenNumber, -1, numLinea));
            }
        }
    });

    return resultados;
}

// 3. EVENT HANDLERS (Inicialización de la Aplicación)
document.addEventListener('DOMContentLoaded', () => {
    // Obtener referencias de elementos de la interfaz (asegurando que el DOM esté cargado)
    const codeInput = document.getElementById('code-input');
    const resultsOutput = document.getElementById('results-output');
    const analyzeButton = document.getElementById('analyze-button');
    const clearButton = document.getElementById('clear-button');

    // Código de ejemplo inicial que se muestra en el editor al cargar
    codeInput.value = `
/* Ejemplo de código para el análisis */
if (contador > 10) then
    resultado = 5 * (valor + 2.5) / a
    read In;
else
    for i = 1 to 10
    and not x <= y
    [ ]
`;
    
    // Evento al hacer click en el botón "Analizar"
    analyzeButton.addEventListener('click', () => {
        const code = codeInput.value;
        if (!code.trim()) {
            resultsOutput.textContent = 'Por favor, introduce código para analizar.';
            return;
        }
        
        // Formato del encabezado de la tabla
        const header = formatResult('TIPO DE TOKEN', 'SÍMBOLO', 'TOKEN #', 'VALOR', 'LÍNEA');
        const separator = '-'.repeat(header.length);
        
        const results = analizarCodigo(code);
        
        // Mostrar resultados
        resultsOutput.textContent = `${header}\n${separator}\n${results.join('\n')}`;

        // Resaltar si hay errores léxicos
        if (results.some(r => r.includes('ERROR LÉXICO'))) {
            resultsOutput.classList.add('text-red-700');
        } else {
            resultsOutput.classList.remove('text-red-700');
        }
    });

    // Evento al hacer click en el botón "Limpiar"
    clearButton.addEventListener('click', () => {
        codeInput.value = '';
        resultsOutput.textContent = 'El resultado aparecerá aquí después de analizar el código.';
        resultsOutput.classList.remove('text-red-700');
    });
});
