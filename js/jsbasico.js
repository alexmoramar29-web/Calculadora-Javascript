function operaciones(num1, num2, operacion) {
    operacion.toLowerCase()
    switch (operacion) {
            case "suma":
            console.log("La suma de estos números es: " + (num1 + num2));
            break;
        case "resta":
            console.log("La resta de estos números es: " + (num1 - num2));
            break;
        case "multiplicacion":
            console.log("La multiplicación de estos números es: " + (num1 * num2));
            break;
        case "division":
            if(num2 == 0)
                console.log("La división de estos números es: " + (num1 / num2));
            else{
                console.log("tienes error mi pa, no puedes dividir entre 0")
            }
            break;
        default:
                console.log("Datos incorrectos, vuelve a intentar")
        break;
        }  
    }

    function calcularArea(figura, val1, val2) {
    switch (figura) {
        case "circulo":
    
            let areaCirculo = Math.PI * Math.pow(val1, 2);
            console.log("El área del círculo es: " + areaCirculo.toFixed(2));
            break;

        case "cuadrado":
    
            console.log("El área del cuadrado es: " + (val1 * val1));
            break;

        case "triangulo":
        
            console.log("El área del triángulo es: " + (val1 * val2 / 2));
            break;

        default:
            console.log("Figura no válida. Intenta con: circulo, cuadrado o triangulo.");
            break;
    }
}