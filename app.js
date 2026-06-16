const API_URL="https://galeria-mascotas-backend.onrender.com/mascotas";
async function guardar(){
const mascota={
nombre: document.getElementById("nombre").value,

tipo: document.getElementById("tipo").value,

edad: Number(document.getElementById("edad").value),

dueno: document.getElementById("dueno").value

};

try{
await fetch(API_URL,{
method:"POST",
headers:{
"Content-Type":"application/json"
},

body:JSON.stringify(mascota)
});

alert("🐾 Mascota registrada");

mostrar()

}catch(error){

console.log(error);

alert("❌ Error al guardar");

}

}

async function mostrar(){

try{

const res=await fetch(API_URL);

const datos=await res.json();


const tabla=document.getElementById("tabla");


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


}catch(error){

console.log(error);

}


}



mostrar();