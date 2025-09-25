let transacciones = [ 
  { id: 1, tipo: "deposito", monto: 1000, fecha: "2024-01-15", categoria: "salario" }, 
  { id: 2, tipo: "retiro", monto: 200, fecha: "2024-01-16", categoria: "compras" }, 
  { id: 3, tipo: "deposito", monto: 500, fecha: "2024-01-17", categoria: "freelance" } 
];

function procesarTransacciones(...nuevasTransacciones) {
  nuevasTransacciones.forEach(tx => {
    if (!tx.id || !tx.tipo || !tx.monto || !tx.fecha || !tx.categoria) {
      console.log("⚠️ Transacción inválida:", tx);
      return;
    }
    transacciones.push(tx);
  });
}

function calcularBalance() {
  return transacciones.reduce((acc, tx) => {
    return tx.tipo === "deposito" ? acc + tx.monto : acc - tx.monto;
  }, 0);
}

function analizarGastos(periodo = "mes") {
  let gastos = transacciones.filter(tx => tx.tipo === "retiro");
  
  if (periodo === "mes") {
    let resumen = {};
    gastos.forEach(tx => {
      let mes = tx.fecha.slice(0,7); 
      resumen[mes] = (resumen[mes] || 0) + tx.monto;
    });
    return resumen;
  }
  
  return gastos;
}

function buscarTransacciones(criterios = {}) {
  return transacciones.filter(tx => {
    let { tipo, categoria, fecha } = criterios;
    return (!tipo || tx.tipo === tipo) &&
           (!categoria || tx.categoria === categoria) &&
           (!fecha || tx.fecha === fecha);
  });
}

procesarTransacciones(
  { id: 4, tipo: "retiro", monto: 150, fecha: "2024-02-01", categoria: "restaurante" }
);

console.log("Balance actual:", calcularBalance());  
console.log("Gastos por mes:", analizarGastos());  
console.log("Buscar retiros:", buscarTransacciones({ tipo: "retiro" }));  
console.log("Buscar por categoria compras:", buscarTransacciones({ categoria: "compras" }));  
