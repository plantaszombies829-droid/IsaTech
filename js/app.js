// ISA TECH - SCRIPT


// VER MAS / VER MENOS PRODUCTOS

const botones = document.querySelectorAll(".ver-mas");


botones.forEach((boton)=>{


    boton.addEventListener("click",()=>{


        const informacion = boton.previousElementSibling;


        informacion.classList.toggle("activo");



        if(informacion.classList.contains("activo")){


            boton.textContent = "Ver menos";


        }else{


            boton.textContent = "Ver más";


        }


    });


});





// ANIMACION DE PRODUCTOS AL BAJAR


const tarjetas = document.querySelectorAll(".card");



const mostrar = new IntersectionObserver((entradas)=>{


    entradas.forEach((entrada)=>{


        if(entrada.isIntersecting){


            entrada.target.style.opacity="1";

            entrada.target.style.transform="translateY(0)";


        }


    });


});





tarjetas.forEach((tarjeta)=>{


    tarjeta.style.opacity="0";

    tarjeta.style.transform="translateY(40px)";

    tarjeta.style.transition="0.6s";


    mostrar.observe(tarjeta);


});





// MENSAJE DE CARGA


window.addEventListener("load",()=>{


    console.log(
    "🔥 IsaTech cargado correctamente\n" +
    "📱 Tecnología • Accesorios • Confianza"
    );


});





// AÑO AUTOMATICO FOOTER


const año = document.querySelector("footer p:last-child");


if(año){


    año.innerHTML =
    "© " + new Date().getFullYear() +
    " IsaTech. Todos los derechos reservados.";


}