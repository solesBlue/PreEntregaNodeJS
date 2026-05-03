console.log("Proyecto de Pre-entrega Node JS!");

const url_api = 'https://fakestoreapi.com';
const argumentos = process.argv.slice(2);
const metodo = argumentos[0];
const endpoint = argumentos[1] || '';
const datos = argumentos.slice(2);

async function consumirAPI(metodo, endpoint, body = null) {
    try { 
          const opciones = {
            method: metodo,
            headers: {      
                'Content-Type': 'application/json'
            }
          };
          if (body !== null) {
            opciones.body = JSON.stringify(body);
        }
        const response = await fetch(`${url_api}/${endpoint}`, opciones);

        if (!response.ok) {
            throw new Error(`Error en la solicitud: ${response.status} ${response.statusText}`);
        } // esto por que ejecute un codigo que no estaba en la API.

        const text = await response.text(); // Leemos como texto primero
        if (!text) {
            console.log("Operación exitosa (sin contenido de retorno).");
            return null;
        }

        //Si hay texto, lo convertimos a JSON
        const data = JSON.parse(text);
        // const data = await response.json();
        console.log(data);
        return data;

    } catch (error) {           
        console.log('Error:', error);
        return null;
    }      
}    

async function productos() {

    switch (metodo.toUpperCase()) {  //toUpperCase() para que no importe si el usuario ingresa el método en mayúscula o minúscula
        case 'GET':
            if (!endpoint) {
                console.log("Metodo GET. Complete el campo: endpoint (ejemplo: products).");
                return;
            }
            await consumirAPI('GET', endpoint);
            console.log("Consultando la API con método GET.");
            break;
        case 'POST':
            const [ titulo, precio, categoria] = datos;
            if (!titulo || !precio || !categoria) {
                console.log("Metodo POST. Complete los campos: título, precio y categoría.");
                return;
            }

            const nuevoProducto = {
                title: titulo,
                price: parseFloat(precio), //lo parseo, ya que en FakeStore se espera un número para el precio
                category: categoria
            };
            await consumirAPI('POST', endpoint, nuevoProducto);
            console.log("Consultando la API con método POST.");
            break;
        case 'DELETE':
            if (!endpoint) {
                console.log("Metodo DELETE. Complete el campo: ID del producto a eliminar.");
                return;
            }
            const resultado = await consumirAPI('DELETE', endpoint);
            if (resultado) {
                console.log(`Producto con ID ${endpoint} fue eliminado correctamente.`);
            }
            break;
        default:
            console.log("Método no reconocido. Por favor, use GET, POST o DELETE.");
    }
}

productos();

