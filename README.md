# AngProbando

Proyecto acumulativo de las prácticas 2 a 5. La práctica 4 sustituye las entradas estáticas de la práctica 2 por los posts de JSONPlaceholder. El componente `Entree`, el enlace de datos con `@Input`, el bucle `@for` y el aviso al pulsar una entrada siguen en el listado.

## Ejecutar

Con Node.js 24.15 o posterior de la rama 24, abre esta carpeta y ejecuta:

```bash
npm ci
npm start -- --open
```

La aplicación se abre en http://localhost:4200. La ruta `/list` necesita conexión a JSONPlaceholder. Para compilar, ejecuta `npm run build`.

Prueba **Mi web**, **Acerca de**, una ruta inexistente como `/PEP` y **ACCESO**. Usa un usuario de prueba y una contraseña inventada de al menos seis caracteres. El acceso simulado vuelve a `/list` y muestra el usuario en el menú. **LOGOUT** borra el nombre y el token del navegador.
