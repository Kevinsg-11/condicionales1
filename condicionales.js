/*Suponga que un individuo desea invertir su capital 
en un banco y desea saber cuánto dinero ganará después
 de un mes si el banco paga a razón de 2% mensual.*/

let capital = 1000000; 
let interesMensual = 2; 
let ganaciaIntereses = (capital * interesMensual)/ 100;
let capitalFinal = capital + ganaciaIntereses;

if(capitalFinal >=capital){
    console.log('El capital final es: ' +capitalFinal);
}

//Leer un número e imprimir un mensaje en caso que sea par.

let numero = 4;

if(numero % 2 !== 0) {
    console.log("El numero es impar.");

}else {console.log("El numero es par.");}


/*Elabore un algoritmo que lea un número 
y si este es mayor o igual a 10 devuelva el triple de este.*/

let myNumero = 12;

if(myNumero >= 10) {
    console.log("El triple de " + myNumero + " es: " + (myNumero * 3));
}


/*Un proveedor de computadores ofrece descuento del 10%,
si cuesta $1.000.000 o más. Determinar cuánto pagará,
con IVA incluido (19%), un cliente si la compra cumple
con esta condición.*/

let precioComputador = 1000000;
let descuento = 10;
let iva = 19;

let precioConIva = precioComputador + (precioComputador * iva / 100);

let precioFinal;

if (precioComputador >= 1000000) {
    let precioConDescuento = precioConIva * descuento / 100;
    precioFinal = precioConIva - precioConDescuento;
} else {
    precioFinal = precioConIva;
}

if (precioFinal >= 1500000) {
    console.log('No vale la pena comprarlo');
} else {
    console.log(`El precio final es: ${precioFinal}`);
}

/*Realizar un algoritmo que lea dos números
e imprima la suma de los 2, en caso que el 
primero sea mayor al segundo*/

let num1 = 9;
let num2 = 10;
let totalSuma = num1 + num2;

if(num1 > num2){
    console.log("la suma de los dos numeros es:"+totalSuma);

   
}else {
    console.log("El primer numero no es mayor al segundo");
}

/*En un almacén se hace un 20% de descuento a los clientes 
cuya compra sea superior a $100.000. ¿Cuánto deberá pagar cada cliente?*/

let compraCliente = 101000;
let descuentoAlmacen = 20;
let totalCompra = compraCliente * descuentoAlmacen/100;

if(compraCliente > 100000){
    console.log("El total a pagar es: " + (compraCliente - totalCompra));

}else {
    console.log("No se aplica el descuento, el total a pagar es: "+ compraCliente);
}

/*Calcular el salario de un empleado, teniendo en cuenta 
que si el salario bruto es superior a $2.000.000, 
debe hacerse una retención del 10%.*/

let salarioBruto = 5000000;
let retencion = 10;
let salarioNeto = salarioBruto * retencion/100;

if(salarioBruto > 2000000){
    console.log("El salario total a pagar es: "+ (salarioBruto - salarioNeto));

}else {
    console.log("El salario total a pagar es: "+salarioBruto);

}


/*Leer un número e imprimir un mensaje en caso que sea múltiplo de 5.*/

let numeroMultiplo = 60;

if(numeroMultiplo % 5 === 0) {
    console.log("El numero es multiplo de 5.");

}else {
    console.log("El numero no es multiplo de 5.");

}


/*Leer la edad de una persona e imprimir un mensaje en caso que sea mayor de edad.*/

let edad = 17;

if(edad >= 18) {
    console.log("El sujeto es mayor de edad, "+ edad +" años.");
    
}else {
    console.log("El sujeto es menor de edad, "+ edad + " años.");

}


/*Hacer un algoritmo que imprima el nombre de un artículo, 
clave, precio original y su precio con descuento. 
El descuento lo hace en base a la clave, 
si la clave es 01 el descuento es del 10% 
y si la clave es 02 el descuento es del 20% (solo existen dos claves)*/

let articulo = "Camiseta";
let clave = "02"; // puede ser "01" o "02"
let precioOriginal = 100000;
let precioFinal1;

if (clave === "01") {
  precioFinal1 = Math.floor(precioOriginal - (precioOriginal * 10 / 100));
} else if (clave === "02") {
  precioFinal1 = Math.floor(precioOriginal - (precioOriginal * 20 / 100));
} else {
  precioFinal1 = precioOriginal;
}

console.log("Artículo: " + articulo);
console.log("Clave: " + clave);
console.log("Precio Original: $" + precioOriginal);
console.log("Precio con Descuento: $" + precioFinal1);


/*Hacer un algoritmo que calcule el total a pagar por la compra de camisas. 
Si se compran tres camisas o más se aplica un descuento del 20% sobre el total 
de la compra y si son menos de tres camisas un descuento del 10%*/

let precioCamisa = 50000;  
let cantidad = 4;          

let total = precioCamisa * cantidad;

let deduccion;
if (cantidad >= 3) {
  deduccion = total * 20 / 100; 
} else {
  deduccion = total * 10 / 100;
}

let totalPagar = total - deduccion;


console.log("Cantidad de camisas: " + cantidad);
console.log("Precio por camisa: $" + precioCamisa);
console.log("Total sin descuento: $" + total);
console.log("Deduccion aplicado: $" + deduccion);
console.log("Total a pagar es: "+totalPagar);