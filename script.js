       function Acomodo(){
        let test = true;
    

        while (test == true){
                let userInteger1 = parseInt(prompt("Ingrese un numero:", "0"));
                let userInteger2 = parseInt(prompt("Ingrese un numero:", "0"));
                let userInteger3 = parseInt(prompt("Ingrese un numero:", "0"));
                alert("Los números ingresados fueron:" + "  |  " + userInteger1 + "  |   " +  userInteger2 + "  |   " + userInteger3);
                /*Numero mayores a 0*/
                if (isNaN(userInteger1) || isNaN(userInteger2) || isNaN(userInteger3) || userInteger1 <= 0 || userInteger2 <= 0 || userInteger3 <= 0){
                        test == false;
                        alert("Por favor ingrese numeros mayores a 0")
                        break;
                }
                else {
                        test = true;
                        if (userInteger1 == userInteger2 || userInteger1 == userInteger3 || userInteger2 == userInteger3){
                                alert("¡Los números son iguales!");
                                test = true; 
                        }
                        else {
                                 /*userInteger1 is greater than the others.*/
                                if (userInteger1 > userInteger2 && userInteger1 > userInteger3){
                                        if (userInteger2 > userInteger3){
                                                alert("El orden de mayor es: " + userInteger1 + "  El de en medio es: " + userInteger2 + "  El menor es: " + userInteger3);
                                                alert("El orden de menor es: " + userInteger3 + "  El de en medio es: " + userInteger2 + "  El mayor es: " + userInteger1);

                                                test = true;
                                        }
                                        else{
                                                alert("El orden de mayor es: " + userInteger1 + "  El de en medio es: " + userInteger3 + "  El menor es: " + userInteger2);
                                                alert("El orden de menor es: " + userInteger2 + "  El de en medio es: " + userInteger3 + "  El mayor es: " + userInteger1);

                                        }
                                }        
                                /*userInteger2 is greater than the others.*/
                                else if(userInteger2 > userInteger1 && userInteger2 > userInteger3){
                                        test = true;
                                        if (userInteger1 > userInteger3){
                                                alert("El orden de mayor es: " + userInteger2 + "  El de en medio es: " + userInteger1 + "  El menor es: " + userInteger3);
                                                alert("El orden de menor es: " + userInteger3 + "  El de en medio es: " + userInteger1 + "  El mayor es: " + userInteger2);

                                        }
                                        else{
                                                alert("El orden de mayor es: " + userInteger2 + "  El de en medio es: " + userInteger3 + "  El menor es: " + userInteger1);
                                                alert("El orden de menor es: " + userInteger1 + "  El de en medio es: " + userInteger3 + "  El mayor es: " + userInteger2);
                                        }
                                }
                                /*userInteger3 is greater than the others.*/
                                else
                                {
                                        alert("El numero " + userInteger3 +" ,es el mayor");

                                }
                                }
                        

                        }

                }            
                
        }

