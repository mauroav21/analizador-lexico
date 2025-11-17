""""
Proyecto 2
Programa que analize lexicamente un archivo y devuelva los resultados
Autor: mauro.av
Date 18/05/2024
"""

import sys
from PyQt5.QtWidgets import QApplication, QMainWindow, QPushButton, QTextEdit, QFileDialog, QVBoxLayout, QWidget
from PyQt5.QtCore import Qt

def analizar_programa(archivo_programa, tabla_tokens):
    resultados = []
    with open(archivo_programa, 'r') as archivo:
        lineas = archivo.readlines()

    for num_linea, linea in enumerate(lineas, start=1):
        i = 0
        while i < len(linea):
            if linea[i].isspace():
                i += 1
                continue
            es_palabra_clave = False
            for palabra_clave in tabla_tokens['palabras_reservadas']:
                if linea[i:i+len(palabra_clave)].lower() == palabra_clave:
                    es_palabra_clave = True
                    numero_token = tabla_tokens['palabras_reservadas'][palabra_clave]
                    resultados.append(f"Palabra reservada: {palabra_clave}, {numero_token}, -1, {num_linea}")
                    i += len(palabra_clave)
                    break
            if not es_palabra_clave:
                simbolo = ""
                while i < len(linea) and not linea[i].isspace():
                    simbolo += linea[i]
                    i += 1
                if simbolo in tabla_tokens['identificadores']:
                    numero_token = tabla_tokens['identificadores'][simbolo]
                    resultados.append(f"Identificador: {simbolo}, {numero_token}, -2, {num_linea}")
                elif simbolo.isdigit():
                    while i < len(linea) and (linea[i].isdigit() or linea[i] == '.'):
                        simbolo += linea[i]
                        i += 1
                    if '.' in simbolo:
                        numero_token = tabla_tokens['constantes']['cte_real']
                        resultados.append(f"Constante real: {simbolo}, {numero_token}, -1, {num_linea}")
                    else:
                        numero_token = tabla_tokens['constantes']['cte_entera']
                        resultados.append(f"Constante entera: {simbolo}, {numero_token}, -1, {num_linea}")
                elif simbolo in tabla_tokens['operadores_aritmeticos']:
                    numero_token = tabla_tokens['operadores_aritmeticos'][simbolo]
                    resultados.append(f"Operador aritmético: {simbolo}, {numero_token}, -1, {num_linea}")
                elif simbolo in tabla_tokens['operadores_relacionales']:
                    numero_token = tabla_tokens['operadores_relacionales'][simbolo]
                    resultados.append(f"Operador relacional: {simbolo}, {numero_token}, -1, {num_linea}")
                elif simbolo in tabla_tokens['operadores_logicos']:
                    numero_token = tabla_tokens['operadores_logicos'][simbolo]
                    resultados.append(f"Operador lógico: {simbolo}, {numero_token}, -1, {num_linea}")
                elif simbolo in tabla_tokens['simbolos_puntuacion']:
                    numero_token = tabla_tokens['simbolos_puntuacion'][simbolo]
                    resultados.append(f"Símbolo de puntuación: {simbolo}, {numero_token}, -1, {num_linea}")
                else:
                    numero_token = tabla_tokens['identificadores']['ID']
                    resultados.append(f"Identificador: {simbolo}, {numero_token}, -2, {num_linea}")
                i += 1
    return resultados

class AnalizadorLexicoApp(QMainWindow):
    def __init__(self):
        super().__init__()
        self.initUI()

    def initUI(self):
        self.setWindowTitle('Analizador Léxico')
        self.setGeometry(100, 100, 800, 600)

        self.textEdit = QTextEdit(self)
        self.textEdit.setReadOnly(True)

        self.btnLoadFile = QPushButton('Cargar Archivo', self)
        self.btnLoadFile.clicked.connect(self.loadFile)

        layout = QVBoxLayout()
        layout.addWidget(self.btnLoadFile)
        layout.addWidget(self.textEdit)

        container = QWidget()
        container.setLayout(layout)
        self.setCentralWidget(container)

    def loadFile(self):
        options = QFileDialog.Options()
        fileName, _ = QFileDialog.getOpenFileName(self, "Seleccionar Archivo de Programa", "", "Text Files (*.txt);;All Files (*)", options=options)
        if fileName:
            self.analyzeFile(fileName)

    def analyzeFile(self, fileName):
        tabla_tokens = {
            'palabras_reservadas': {'if': 1, 'else': 2, 'read': 3, 'readIn': 4, 'for': 5, 'then': 6},
            'identificadores': {'ID': 21, 'ID_ent': 22, 'ID_real': 23, 'ID_string': 24, 'ID_rutina': 25},
            'constantes': {'cte_entera': 41, 'cte_real': 42, 'cte_string': 43},
            'operadores_aritmeticos': {'+': 51, '-': 52, '*': 53, '/': 54},
            'operadores_relacionales': {'>': 61, '<': 62, '>=': 63, '<=': 64, '=': 65},
            'simbolos_puntuacion': {'(': 71, ')': 72, '[': 73, ']': 74},
            'operadores_logicos': {'and': 81, 'or': 82, 'not': 83}
        }
        resultados = analizar_programa(fileName, tabla_tokens)
        self.textEdit.clear()
        for resultado in resultados:
            self.textEdit.append(resultado)

if __name__ == '__main__':
    app = QApplication(sys.argv)
    ex = AnalizadorLexicoApp()
    ex.show()
    sys.exit(app.exec_())
