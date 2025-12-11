**Analizador Léxico**

- **Descripción:**: Proyecto simple de un analizador léxico (tokenizador) para prácticas de Autómatas y Lenguajes Formales. Incluye una versión en JavaScript (`lexer.js`) y en Python (`proyecto2.py`), además de una interfaz web mínima (`index.html`, `styles.css`).

**Archivos**
- **`lexer.js`**: Implementación del analizador léxico en JavaScript. Puede usarse desde Node.js o adaptarse para integrarse en la página web.
- **`index.html`**: Interfaz web para probar el analizador desde el navegador.
- **`styles.css`**: Estilos para la interfaz web.
- **`README.md`**: Esta documentación.

**Requisitos**
- **Node.js**: Para ejecutar `lexer.js` desde la línea de comandos (recomiendo Node 12+).
- **Python 3.x**: Para ejecutar `proyecto2.py` si es necesario.
- **Navegador moderno**: Para usar `index.html` localmente.

**Instalación y uso**
- Clonar o descargar el repositorio en tu máquina.

- Usar la interfaz web (recomendado para pruebas rápidas):

	1. Abrir `index.html` en tu navegador (doble clic o `Archivo -> Abrir`).
	2. Escribir o pegar el texto a analizar y presionar el botón de analizar.

- Ejecutar `lexer.js` desde Node.js (si el archivo está preparado para entrada por línea de comandos):

```
node lexer.js
```

Si `lexer.js` está diseñado para leer un archivo, puedes hacer (ejemplo genérico):

```
node lexer.js input.txt
```


Nota: Ajusta los comandos anteriores según cómo estén implementadas las funciones de lectura de entrada en `lexer.js` y `proyecto2.py`.

**Ejemplos**
- Entrada de ejemplo (colócala en `input.txt` o pégala en la interfaz web):

```
int x = 10;
if (x > 5) x = x + 1;
```

- Resultado típico esperado: lista de tokens como `INT`, `IDENTIFIER(x)`, `ASSIGN`, `NUMBER(10)`, `SEMICOLON`, `IF`, `LPAREN`, `IDENTIFIER(x)`, `GT`, `NUMBER(5)`, `RPAREN`, ...

Si quieres, puedo adaptar estos ejemplos exactamente al formato de salida de tus scripts — comparte una muestra de la salida actual si existe.

**Contribuir**
- Para contribuir, crea un fork y un pull request con cambios claros.
- Añade tests o ejemplos concretos para demostrar el funcionamiento.

**Autor**
- Mauro (repositorio: `mauroav21/analizador-lexico`)




----


