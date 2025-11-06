import { db } from "./firebase.js";
import { 
  collection, addDoc, getDocs, updateDoc, doc 
} from "https://www.gstatic.com/firebasejs/10.12.0/firebase-firestore.js";

const form = document.getElementById("gradeForm");
const idField = document.getElementById("gradeId");

const nim = document.getElementById("nim");
const nama = document.getElementById("nama");
const matkul = document.getElementById("matkul");
const nilai = document.getElementById("nilai");

const table = document.getElementById("data-list");

// SAVE / UPDATE DATA
form.addEventListener("submit", async (e) => {
  e.preventDefault();

  if (idField.value === "") {
    await addDoc(collection(db, "nilai"), {
      nim: nim.value,
      nama: nama.value,
      matkul: matkul.value,
      nilai: nilai.value
    });
    alert("✅ Data berhasil disimpan!");
  } else {
    await updateDoc(doc(db, "nilai", idField.value), {
      nim: nim.value,
      nama: nama.value,
      matkul: matkul.value,
      nilai: nilai.value
    });
    alert("✅ Data berhasil diperbarui!");
  }

  form.reset();
  idField.value = "";
  getData();
});

// LOAD DATA
async function getData() {
  table.innerHTML = "";
  const querySnapshot = await getDocs(collection(db, "nilai"));
  querySnapshot.forEach((d) => {
    const data = d.data();

    table.innerHTML += `
      <tr>
        <td>${data.nim}</td>
        <td>${data.nama}</td>
        <td>${data.matkul}</td>
        <td>${data.nilai}</td>
        <td>
          <button onclick="edit('${d.id}','${data.nim}','${data.nama}','${data.matkul}','${data.nilai}')">Edit</button>
        </td>
      </tr>`;
  });
}

window.edit = (id, nimx, namax, matkulx, nilaix) => {
  idField.value = id;
  nim.value = nimx;
  nama.value = namax;
  matkul.value = matkulx;
  nilai.value = nilaix;
};

getData();
