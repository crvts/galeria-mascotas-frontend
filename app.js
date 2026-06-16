const API_URL="https://galeria-mascotas-backend.onrender.com/multimedia";
async function guardar(){
const mascota={

nombre:
document.getElementById("nombre").value,
tipo:
document.getElementById("tipo").value,
edad:
Number(document.getElementById("edad").value),
dueno:
document.getElementById("dueno").value

};

await fetch(API,{
method:"POST",
headers:{
"Content-Type":"application/json"
},
body:JSON.stringify(mascota)

});
alert("🐾 Mascota registrada");
mostrar();

}

async function mostrar(){
const res=await fetch(API);
const datos=await res.json();
tabla.innerHTML="";
datos.forEach(m=>{

tabla.innerHTML+=`
<tr>
<td>${m.nombre}</td>
<td>${m.tipo}</td>
<td>${m.edad}</td>
<td>${m.dueno}</td>
</tr>
`;
});

}



mostrar();
