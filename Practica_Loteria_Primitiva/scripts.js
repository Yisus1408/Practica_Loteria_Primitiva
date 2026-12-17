let dom_contenedor = document.getElementById("contenedor");
let dom_ordenado = document.getElementById("ordenado");
let dom_btnResultado = document.getElementById("btnResultado");
let dom_cabeza = document.getElementById("cabeza");

function f_generarNumb(pos1, pos2)
{
let numero;
let boleto = [];

let posiGrabar = 0;
let posiBuscar;

do 
{
    numero = Math.floor(Math.random() * (pos2 - pos1 + 1)) + pos1;

    posiBuscar = 0;
    encontrado = false;

    while(!encontrado && posiBuscar < posiGrabar)
    {
        if (boleto[posiBuscar] === numero) 
        {
         encontrado = true;   
        }
       
         posiBuscar++;
    }

    if (!encontrado) 
    {
        boleto[posiGrabar] = numero;
        posiGrabar++;
    }
    
} while (posiGrabar < 6);

return boleto;

}

let arrayNumb = f_generarNumb(1,49);

function f_resultados()
{
    let resultado = arrayNumb;
    
    dom_ordenado.innerText = `         Ver de menor a mayor`;
    dom_contenedor.innerHTML = "";
    
   for (let i = 0; i < resultado.length; i++) 
    {
     dom_contenedor.innerHTML += `<span class="circulo">${resultado[i]}</span> `;
    
   }
   
   dom_btnResultado.style.display = "none";

   dom_contenedor.innerHTML += `<button id="btnRecargar" class="btnRecargar" onclick="location.reload()">Reiniciar</button>`;

}


   function f_resultadosOrdn()
   {
        let resultado = [...arrayNumb].sort((a, b) => a - b);
        
     dom_ordenado.innerText = "         Ver por orden de aparición";
     dom_contenedor.innerHTML = "";
    
   for (let i = 0; i < resultado.length; i++) 
    {
     dom_contenedor.innerHTML += `<span class="circulo">${resultado[i]}</span> `;
    
   }


   }

   let fecha = new Date();

   dom_cabeza.innerText = `LA PRIMITIVA     Sorteo del  ${fecha.toLocaleDateString("es-ES")}`;

