# Bitácora de uso de IA

## Herramientas utilizadas

| Herramienta | Para qué la usé |
|---|---|
| Claude (Anthropic), chat web |escritura de los specs de Playwright, JSON Schema, y borradores de README y de esta bitácora |


## Prompts que me ayudaron
## 1. JSON Schema del contrato (TC-10)

**Contexto que le di:** el cuerpo completo de `GET /products/1`.

**Resultado:** `product.schema.json` con tipos por campo y una validación del tiempo de respuesta contra `MAX_RESPONSE_MS`.

**Decisión mía a partir de lo propuesto:** dejar como obligatorios solo los campos esenciales, para que el contrato detecte cambios graves sin romperse por detalles menores. El mensaje de error de Ajv se muestra en el test para saber qué campo falló.


## Casos en que la IA se equivocó

### 1. Diagnóstico incorrecto de `JAVA_HOME`

- **Qué propuso:** al ver que `echo $env:JAVA_HOME` mostraba `alCode\Proyectos\`, la IA dijo que la variable estaba "mal configurada o truncada" y me indicó fijarla en `C:\Program Files\Eclipse Adoptium\...`.
- **Cómo lo detecté:** esa carpeta no existía. Ejecuté `where.exe java`, que devolvió `E:\visualCode\Proyectos\bin\java.exe`, y `java -XshowSettings:properties -version`, que mostró `java.home = E:\visualCode\Proyectos`. Las tres evidencias coincidían: la variable era válida y el instalador había puesto el JDK en una ruta poco común.
- **Cómo lo corregí:** dejé `JAVA_HOME` apuntando a esa ruta, sin la barra final. La IA reconoció el error.
- **Aprendizaje:** una salida truncada en pantalla no es lo mismo que una variable rota. Comprobé con comandos antes de cambiar.

### 2. Comando `curl` con comillas que PowerShell rompió

- **Qué propuso:** un `curl.exe -d "{\"username\":...}"` para ver el mensaje del login erróneo.
- **Cómo lo detecté:** la respuesta fue `Expected property name or '}' in JSON at position 1`, en lugar de `Invalid credentials`. Deduje que PowerShell había quitado las comillas y que el servidor recibió un JSON malformado.
- **Cómo lo corregí:** guardé el JSON en un archivo (`body.json`, codificación ASCII) y lo envié con `-d "@body.json"`. Así obtuve `400` con `{"message":"Invalid credentials"}`.
- **Consecuencia en el código:** TC-09 valida el mensaje exacto, porque un JSON roto también devuelve 400 y un test más laxo habría pasado por la causa equivocada.

## Mi criterio al usar IA

- No doy nada por bueno hasta ejecutarlo y comparar la salida con lo esperado.
- Los resultados esperados de las pruebas salen de lo que observo, no de lo que la IA supone. Lo que no he visto queda marcado como "por confirmar".
- Compruebo que los tests detectan fallos: cambié a propósito un valor esperado para ver que la prueba fallaba.
- Si la IA se equivoca, lo documento aquí.

