# Puerta · control de acceso

Escáner de boletos con QR para la entrada de eventos. Lee el QR con la cámara del celular y consulta/registra la entrada en el Google Sheet del evento (vía Apps Script).

- Abrir: https://robpedrozariveira07.github.io/puerta-eventos/
- Link directo a un evento: `?evento=<id>` (ej. `?evento=navidad-2026`)
- Para agregar o desactivar eventos, edita la lista `EVENTOS` en `index.html` (campo `activo`).

## Modo sin internet

Funciona en los eventos cuyo Apps Script tiene `api=lista` y `api=sincronizar` (Fiesta Navideña 2026, Danza Aérea 2026).

1. Con internet: abrir la página, entrar con el PIN. El celular guarda la app y la lista de boletos.
2. Sin internet: la app sigue abriendo y valida con la lista guardada; las entradas quedan "por subir".
3. Al volver la señal se suben solas (o ☰ → Subir ahora). Si otra puerta ya había registrado ese boleto, aparece como aviso en ☰.
4. ☰ → "Esta puerta recibe": según el evento, Planta baja / Planta alta (Navidad) o Función I / Función II (Danza Aérea). Avisa si escanean un boleto de otra planta o función.

Al publicar cambios en `index.html`, sube `VERSION` en `sw.js`.
