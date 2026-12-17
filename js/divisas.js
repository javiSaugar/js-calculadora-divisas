const paises = ["Euros", "Dolares", "Libras", "Yenes"];
const dolares = [0.85, 0.74, 147.72];
const libras = [1.14, 1.34, 193.82];
const euros = [1.17, 0.87, 173.08];
const yens = [0.9057, 0.0067, 0.0067];

/*
dolar : 1 = 0,85€ / 1 =  0.74 L / 1 = 147.72
Libra : 1 = 1,14€/1 = 1,34$ / 1 = 193.82Y
Euro = 1= 1.17$/ 1= 0.87 L / 1 = 173.08Y 
yen = 1 = 0.9057€/ 1 = 0.0067$ / 1 = 0.0057L
*/
function convertir() {
    let pais1 = document.getElementById("pais1").selectedIndex;
    let pais2 = document.getElementById("pais2").selectedIndex;
    //console.log(pais2);
    let cantidades = Number(document.getElementById("cantidad").value);
    console.log(cantidades);
    if (pais1 == pais2 || pais1 == 0 || pais2 == 0) {
        document.getElementById("resultado").innerText = "No es posible calcular ";
    } else {
        switch (pais1) {
            case 1:
                //Euros
                //console.log(pais2 - 2);
                let dineros = euros[pais2 - 2] * cantidades;
                console.log(dineros);
                document.getElementById("resultado").innerText = cantidades + " de " + paises[pais1 - 1] + " es " + dineros + " de " + paises[pais2 - 1];
                break;
            case 2:
                //Dolares
                if (pais2 == 1) {
                    //Euros pos -1
                    let dineros = dolares[pais2 - 1] * cantidades;
                    document.getElementById("resultado").innerText = cantidades + " de " + paises[pais1 - 1] + " es " + dineros + " de " + paises[pais2 - 1];
                } else {
                    // pos -2 
                    let dineros = dolares[pais2 - 2] * cantidades;
                    document.getElementById("resultado").innerText = cantidades + " de " + paises[pais1 - 1] + " es " + dineros + " de " + paises[pais2 - 1];
                }
                break;
            case 3:
                //libras

                if (pais2 == 1) {
                    //Euros pos -1
                    let dineros = libras[pais2 - 1] * cantidades;
                    document.getElementById("resultado").innerText = cantidades + " de " + paises[pais1 - 1] + " es " + dineros + " de " + paises[pais2 - 1];
                } else {
                    // pos -2 
                    let dineros = libras[pais2 - 2] * cantidades;
                    document.getElementById("resultado").innerText = cantidades + " de " + paises[pais1 - 1] + " es " + dineros + " de " + paises[pais2 - 1];
                }
                break;

            case 4:
                if (pais2 == 1) {
                    //Euros pos -1
                    let dineros = yens[pais2 - 1] * cantidades;
                    document.getElementById("resultado").innerText = cantidades + " de " + paises[pais1 - 1] + " es " + dineros + " de " + paises[pais2 - 1];
                } else {
                    // pos -2 
                    let dineros = yenes[pais2 - 2] * cantidades;
                    document.getElementById("resultado").innerText = cantidades + " de " + paises[pais1 - 1] + " es " + dineros + " de " + paises[pais2 - 1];
                }
                break;
        }
    }

}

function invertir() {
    let posicionP1 = document.getElementById("pais1").selectedIndex;
    let posicionP2 = document.getElementById("pais2").selectedIndex;

    document.getElementById("pais1").selectedIndex = posicionP2;
    document.getElementById("pais2").selectedIndex = posicionP1;

    convertir();
}