Entrega 1 - Desarrollo Backend

Servidor hecho con Node.js y Express que corre en el puerto 8080. El objetivo es gestionar una lista de productos y carritos de compra guardando todo en archivos JSON.

Estructura
- El servidor esta en src/app.js.
- Las rutas estan separadas en la carpeta routes.
- La logica para leer y escribir los archivos json esta en la carpeta managers.

Para utilizarlo:
1) Abrir la carpeta en la terminal.
2) Ejecutar "npm install" para bajar la carpeta node_modules (no la subi al repo porque pesa mucho).
3) Ejecutar "node src/app.js" para que el servidor empiece a funcionar.

Rutas de Productos (/api/products)
- GET /: Muestra todos los productos que hay en el json.
- GET /:pid: Busca un producto por el id que le pases.
- POST /: Agrega un producto nuevo. Hay que mandarle title, description, code, price, status, stock, category y thumbnails. El id se genera solo.
- PUT /:pid: Para editar un producto que ya existe. El id no se cambia.
- DELETE /:pid: Para borrar un producto por su id.

Rutas de Carritos (/api/carts)
- POST /: Crea un carrito nuevo vacio con un id.
- GET /:cid: Muestra los productos que tiene adentro un carrito especifico.
- POST /:cid/product/:pid: Agrega un producto a un carrito. Si el producto ya estaba, le suma 1 a la cantidad.

Lo probé utilizando la extension de Postman para verificar que los archivos json se actualicen correctamente.