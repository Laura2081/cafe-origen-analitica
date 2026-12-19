# Bitácora - Café Origen

---

## Casos borde encontrados

### 1. Ciudad mal escrita
- **Dónde:** id 5 dice `"medellín"` en minúscula; las demás dicen `"Medellín"`.
- **Qué pasa:** para el programa son dos ciudades distintas, así que Medellín saldría partida en dos grupos y su total quedaría mal.
- **Cómo lo resuelvo:** antes de comparar o agrupar, paso el texto a minúsculas y le quito los espacios con `.toLowerCase().trim()`. Los datos originales no se cambian.

### 2. Cantidad 0
- **Dónde:** id 8 tiene `cantidad: 0`.
- **Qué pasa:** `0 × 42.000 = 0`, así que no es una venta real. En el total no hace daño (suma 0), pero si se cuenta en el ticket promedio, el promedio baja.
- **Cómo lo resuelvo:** para el ticket promedio solo cuento las ventas con `cantidad > 0`.

### 3. Clientes repetidos
- **Dónde:** C01 compra 3 veces (id 1, 4 y 11); C02 (id 2 y 7) y C03 (id 3 y 9) compran 2 veces.
- **Qué pasa:** no es un error, es normal que un cliente vuelva a comprar. Pero hay 12 ventas y solo 8 clientes distintos.
- **Cómo lo resuelvo:** para contar clientes no uso `ventas.length`; cuento los códigos sin repetir.

### 4. Valor de la venta
- **Qué pasa:** `precio` es el valor de UNA unidad. Si sumo solo el precio, los totales salen mal. Ejemplo: en el id 10 se venden 4 unidades de $ 42.000, y la venta vale $ 168.000, no $ 42.000.
- **Cómo lo resuelvo:** siempre calculo el valor de cada venta con `cantidad × precio`.

### 5. Sin ventas (arreglo vacío)
- **Qué pasa:** si un día no hay ventas, el ticket promedio devuelve `0`.
  - La venta mayor devuelve `null`, porque no hay ninguna venta que mostrar.
  - Los totales devuelven `0`.