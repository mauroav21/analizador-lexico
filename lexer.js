const TABLA_TOKENS = {
    palabras_reservadas: { 'if': 1, 'else': 2, 'read': 3, 'readIn': 4, 'for': 5, 'then': 6 },
    identificadores: { 'ID': 21, 'ID_ent': 22, 'ID_real': 23, 'ID_string': 24, 'ID_rutina': 25 },
    constantes: { 'cte_entera': 41, 'cte_real': 42, 'cte_string': 43 },
    operadores_aritmeticos: { '+': 51, '-': 52, '*': 53, '/': 54 },
    operadores_relacionales: { '>': 61, '<': 62, '>=': 63, '<=': 64, '=': 65 },
    simbolos_puntuacion: { '(': 71, ')': 72, '[': 73, ']': 74 },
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

function formatResult(tipo, simbolo, numeroToken, valorToken, numLinea) {
    let valorID = (tipo === 'Identificador') ? '-2' : '-1';
    return `${tipo.padEnd(25)} | ${simbolo.padEnd(15)} | ${String(numeroToken).padEnd(5)} | ${valorID.padEnd(5)} | Línea ${numLinea}`;
}

function analizarCodigo(codigoFuente) {
    const resultados = [];
    const lineas = codigoFuente.split('\n');


    const regexSeparador = new RegExp(
        /(\/\*[\s\S]*?\*\/|\/\/.*|\s+|[a-zA-Z_]\w*|[0-9]+(?:\.[0-9]+)?|[><]=?|[+\-*/=()]|\[|\])/g
    );


    lineas.forEach((linea, index) => {
        const numLinea = index + 1;
        let match;
        
        regexSeparador.lastIndex = 0; 

        while ((match = regexSeparador.exec(linea)) !== null) {
            const simbolo = match[0];

            if (simbolo.trim() === '' || simbolo.startsWith('//') || simbolo.startsWith('/*')) {
                continue;
            }
            
            let tokenType = '';
            let tokenNumber = -1;
            const simboloLower = simbolo.toLowerCase();

            if (TABLA_TOKENS.palabras_reservadas.hasOwnProperty(simboloLower)) {
                tokenType = 'Palabra reservada';
                tokenNumber = TABLA_TOKENS.palabras_reservadas[simboloLower];
            } 
            else if (TABLA_TOKENS.operadores_logicos.hasOwnProperty(simboloLower)) {
                tokenType = 'Operador lógico';
                tokenNumber = TABLA_TOKENS.operadores_logicos[simboloLower];
            }
            
            else if (!isNaN(simbolo) && simbolo.trim() !== '' && /^\d+(\.\d+)?$/.test(simbolo)) {
                if (simbolo.includes('.')) {
                    tokenType = 'Constante real';
                    tokenNumber = TABLA_TOKENS.constantes.cte_real;
                } else {
                    tokenType = 'Constante entera';
                    tokenNumber = TABLA_TOKENS.constantes.cte_entera;
                }
            } 
            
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
            
            else if (/^[a-zA-Z_]\w*$/.test(simbolo)) {
                tokenType = 'Identificador';
                tokenNumber = TABLA_TOKENS.identificadores.ID;
            }
            
            else {
                 tokenType = '*** ERROR LÉXICO ***';
                 tokenNumber = 99; // Token de error
            }

            
            if (tokenType) {
                resultados.push(formatResult(tokenType, simbolo, tokenNumber, -1, numLinea));
            }
        }
    });

    return resultados;
}


document.addEventListener('DOMContentLoaded', () => {
    // Obtener referencias de elementos de la interfaz (asegurando que el DOM esté cargado)
    const codeInput = document.getElementById('code-input');
    const resultsOutput = document.getElementById('results-output');
    const analyzeButton = document.getElementById('analyze-button');
    const clearButton = document.getElementById('clear-button');

    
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
