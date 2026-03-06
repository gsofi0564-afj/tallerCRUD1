import { initializeApp } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-app.js"; //inicializador firebase
import { getFirestore, collection, addDoc, getDocs, updateDoc, deleteDoc, doc }
    from "https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js";

// configuracion firebase
const firebaseConfig = {
    apiKey: "AIzaSyDiC7aIxx9nZlcy57gbO0VRilH1A_sj4O0",
    authDomain: "nuvoradb.firebaseapp.com",
    projectId: "nuvoradb",
    storageBucket: "nuvoradb.firebasestorage.app",
    messagingSenderId: "346640793489",
    appId: "1:346640793489:web:c0ac1ce433f7fa138d2430"
};

const app = initializeApp(firebaseConfig); // conexion a firebase
const db = getFirestore(app);// acceso a la base de datos

window.guardarMeta = async function () { // funcion guardarMeta asincronica y window. para llamar mediante el boton del html 

    const nombre = document.getElementById("nombre").value; //busca el valor del input nombre y se guarda lo que escribio
    const monto = parseFloat(document.getElementById("monto").value);//busca el valor del input monto , se cambia a numeor decimal y se guarda lo que escribio
    const tiempo = parseInt(document.getElementById("tiempo").value);//busca el valor del input tiempo, se cambia a valor entero y se guarda lo que escribio
    const id = document.getElementById("docId").value;

    if (!nombre || !monto || !tiempo || tiempo <= 0) { // validacion que los campos esten completos
        alert("Completa todos los campos correctamente");
        return;
    }

    const ahorro_mensual = monto / tiempo; // calculo del tiempo y dinero entre meses se guarda en variable ahorro_mensual

    //guardar en firebase
    if (id === "") {

        // crea
        await addDoc(collection(db, "metas"), {
            nombre,
            monto,
            tiempo,
            ahorro_mensual
        });

    } else {

        // actualiza
        const metaRef = doc(db, "metas", id);

        await updateDoc(metaRef, {
            nombre,
            monto,
            tiempo,
            ahorro_mensual
        });

        document.getElementById("docId").value = "";
    }

    //mensaje de confirmacion
    alert("Meta guardada Correctamente");

    document.getElementById("nombre").value = ""; // limpia el campo luego de guardarse
    document.getElementById("monto").value = "";
    document.getElementById("tiempo").value = "";

    mostrarMetas();
};

async function mostrarMetas() {

    const tabla = document.getElementById("tablaMetas");
    tabla.innerHTML = "";

    const querySnapshot = await getDocs(collection(db, "metas"));

    querySnapshot.forEach((docSnap) => {

        const data = docSnap.data();
        const id = docSnap.id;

        tabla.innerHTML += `
      <tr>
        <td>${data.nombre}</td>
        <td>${data.monto}</td>
        <td>${data.tiempo}</td>
        <td>${data.ahorro_mensual}</td>
        <td>
          <button class="btn btn-warning btn-sm"
            onclick="cargarMeta('${id}', '${data.nombre}', ${data.monto}, ${data.tiempo})">
            Editar Meta
          </button>
           
          <button class="btn btn-warning btn-sm"
            onclick="eliminarMeta('${id}')">
            Meta Completada
          </button>
          
        </td>
      </tr>
    `;
    });

}

window.cargarMeta = function (id, nombre, monto, tiempo) {

    document.getElementById("nombre").value = nombre;
    document.getElementById("monto").value = monto;
    document.getElementById("tiempo").value = tiempo;
    document.getElementById("docId").value = id;
};


window.eliminarMeta = async function (id) {
    const confirmar = window.confirm("¿Seguro de Eliminar su Meta de Ahorro?");

    if(!confirmar) return;

    await deleteDoc(doc(db, "metas", id));
    alert("Meta eliminada de manera correcta");

    await mostrarMetas();
}



