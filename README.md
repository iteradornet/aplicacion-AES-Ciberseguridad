# Aplicación de Cifrado y Descifrado AES-GCM

Aplicación web interactiva que implementa cifrado simétrico utilizando el algoritmo **AES-GCM** (Advanced Encryption Standard - Galois/Counter Mode) mediante la Web Crypto API del navegador.

## Descripción

Esta aplicación permite cifrar y descifrar texto de forma segura utilizando criptografía moderna directamente en el navegador, sin necesidad de enviar datos a un servidor. Está diseñada con fines educativos para demostrar el funcionamiento de la criptografía simétrica.

## Características

- **Cifrado AES-GCM de 256 bits**: Utiliza uno de los algoritmos de cifrado más seguros disponibles
- **Generación automática de claves**: Crea claves criptográficas aleatorias para cada operación de cifrado
- **Vector de inicialización (IV) único**: Genera un IV aleatorio de 12 bytes para cada cifrado
- **Interfaz intuitiva**: UI simple y fácil de usar construida con React
- **100% en el navegador**: Toda la criptografía se ejecuta localmente usando Web Crypto API

## Tecnologías Utilizadas

- **React 19.2.0**: Framework JavaScript para construir la interfaz de usuario
- **Vite 7.2.2**: Build tool y servidor de desarrollo ultrarrápido
- **Web Crypto API**: API nativa del navegador para operaciones criptográficas
- **Material-UI**: Librería de componentes UI (instalada pero no utilizada en la versión actual)

## Cómo Funciona

### 1. Generación de Clave e IV

Cuando el usuario hace clic en "Cifrar", la aplicación:

```javascript
// Genera una clave AES-GCM de 256 bits
const clave = await crypto.subtle.generateKey(
  { name: 'AES-GCM', length: 256 },
  true,
  ['encrypt', 'decrypt']
)

// Genera un vector de inicialización aleatorio de 12 bytes
const iv = crypto.getRandomValues(new Uint8Array(12))
```

### 2. Proceso de Cifrado

El cifrado sigue estos pasos:

1. **Conversión de texto a bytes**: El texto se convierte a formato `Uint8Array` usando `TextEncoder`
2. **Cifrado AES-GCM**: Se aplica el algoritmo de cifrado usando la clave e IV generados
3. **Codificación Base64**: El resultado se convierte a Base64 para visualización
4. **Almacenamiento en estado**: Se guarda el texto cifrado, la clave y el IV en el estado de React

```javascript
const encoder = new TextEncoder()
const textoBytes = encoder.encode(textoEntrada)

const textoCifradoBytes = await crypto.subtle.encrypt(
  { name: 'AES-GCM', iv: nuevoIv },
  nuevaClave,
  textoBytes
)
```

### 3. Proceso de Descifrado

El descifrado utiliza la misma clave e IV que se generaron durante el cifrado:

1. **Recuperación de credenciales**: Se utilizan la clave e IV almacenados en el estado
2. **Descifrado AES-GCM**: Se descifra usando `crypto.subtle.decrypt()`
3. **Conversión a texto**: Los bytes se convierten de vuelta a texto usando `TextDecoder`

```javascript
const textoDescifradoBytes = await crypto.subtle.decrypt(
  { name: 'AES-GCM', iv: iv },
  clave,
  textoCifrado
)

const decoder = new TextDecoder()
const textoDescifrado = decoder.decode(textoDescifradoBytes)
```

## Estructura del Proyecto

```
iefi/
├── src/
│   ├── App.jsx          # Componente principal con lógica de cifrado
│   ├── App.css          # Estilos del componente principal
│   ├── main.jsx         # Punto de entrada de React
│   └── index.css        # Estilos globales
├── index.html           # HTML base
├── package.json         # Dependencias y scripts
├── vite.config.js       # Configuración de Vite
└── README.md            # Este archivo
```

## Instalación y Uso

### Requisitos Previos

- Node.js (versión 18 o superior recomendada)
- npm o yarn

### Instalación

```bash
# Clonar el repositorio (si aplica)
# cd iefi

# Instalar dependencias
npm install
```

### Ejecutar en Modo Desarrollo

```bash
npm run dev
```

La aplicación estará disponible en `http://localhost:5173`

### Compilar para Producción

```bash
npm run build
```

Los archivos compilados estarán en la carpeta `dist/`

### Vista Previa de Producción

```bash
npm run preview
```

## Uso de la Aplicación

1. **Ingresar texto**: Escriba o pegue el texto que desea cifrar en el área de texto
2. **Cifrar**: Haga clic en el botón "Cifrar"
   - Se generará automáticamente una nueva clave e IV
   - El texto cifrado se mostrará en formato Base64
3. **Descifrar**: Haga clic en el botón "Descifrar"
   - La aplicación utilizará la clave e IV guardados
   - Se mostrará el texto original descifrado

## Detalles Técnicos de Seguridad

### AES-GCM

- **AES (Advanced Encryption Standard)**: Algoritmo de cifrado simétrico estándar NIST
- **GCM (Galois/Counter Mode)**: Modo de operación que proporciona:
  - **Cifrado**: Protege la confidencialidad de los datos
  - **Autenticación**: Verifica la integridad y autenticidad de los datos
  - **AEAD**: Authenticated Encryption with Associated Data

### Parámetros de Seguridad

| Parámetro | Valor | Descripción |
|-----------|-------|-------------|
| Longitud de clave | 256 bits | Máxima seguridad disponible en AES |
| Tamaño de IV | 12 bytes (96 bits) | Recomendado para AES-GCM |
| Algoritmo | AES-GCM | Cifrado autenticado |
| API | Web Crypto API | Estándar W3C |

### Consideraciones Importantes

- **IV único**: Cada operación de cifrado genera un nuevo IV aleatorio
- **Clave nueva por cifrado**: Se genera una clave diferente cada vez
- **Solo para demostración**: Esta implementación es educativa. En producción:
  - Las claves deberían derivarse de contraseñas usando PBKDF2 o argon2
  - Se debería implementar almacenamiento seguro de claves
  - El IV debería transmitirse junto con el texto cifrado para descifrado posterior

## Flujo de Datos

```
Usuario ingresa texto
        |
        v
[Botón Cifrar]
        |
        v
Genera Clave AES-256 ──┐
        |              |
        v              v
Genera IV aleatorio    Almacena en estado
        |              |
        v              |
Codifica texto → bytes |
        |              |
        v              |
Cifra con AES-GCM ←────┘
        |
        v
Convierte a Base64
        |
        v
Muestra resultado

[Botón Descifrar]
        |
        v
Recupera clave e IV del estado
        |
        v
Descifra bytes cifrados
        |
        v
Decodifica a texto
        |
        v
Muestra texto original
```

## Limitaciones Conocidas

1. **Alcance de clave/IV**: La clave e IV solo existen mientras la aplicación está abierta
2. **Un cifrado a la vez**: Solo se puede descifrar el último texto cifrado
3. **No persistente**: No hay almacenamiento de claves ni textos cifrados
4. **Sin intercambio de claves**: No implementa protocolos de intercambio seguro de claves

## Casos de Uso Educativos

- Aprender sobre criptografía simétrica
- Demostración de Web Crypto API
- Comprender AES-GCM y modos de operación
- Experimentar con cifrado en el navegador
- Base para proyectos más complejos de seguridad

## Mejoras Futuras Posibles

- Exportar/importar claves en formato seguro
- Almacenamiento de múltiples mensajes cifrados
- Derivación de claves desde contraseñas (PBKDF2)
- Compartir mensajes cifrados con formato estándar (IV + ciphertext)
- Cifrado de archivos
- Implementación de cifrado asimétrico (RSA, ECDH)

## Recursos y Referencias

- [Web Crypto API - MDN](https://developer.mozilla.org/en-US/docs/Web/API/Web_Crypto_API)
- [AES-GCM - NIST](https://csrc.nist.gov/publications/detail/sp/800-38d/final)
- [SubtleCrypto - W3C](https://www.w3.org/TR/WebCryptoAPI/)

## Licencia

Este proyecto es de código abierto y está disponible para fines educativos.

## Autor

Proyecto desarrollado como parte del curso de Ciberseguridad (IEFI).

---

**Nota de Seguridad**: Esta implementación es para fines educativos. Para aplicaciones en producción que manejen datos sensibles, consulte con expertos en seguridad y utilice librerías criptográficas bien auditadas.
