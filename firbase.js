// 1.impor module yang diperlukan dari firebase dan firestore
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.8.0/firebase-app.js"
import {
    getFirestore,
    collection,
    getDocs
} from "https://www.gstatic.com/firebasejs/10.8.0/firebase-firestore.js"

// 2. Konfigurasi firebase dengan informasi proyek anda
const firebaseConfig = {
  apiKey: "AIzaSyAk8Sxpz4YgDpQDW_G16syA7MTOUwu9dJM",
  authDomain: "uasgenap2026-4c825.firebaseapp.com",
  projectId: "uasgenap2026-4c825",
  storageBucket: "uasgenap2026-4c825.firebasestorage.app",
  messagingSenderId: "374262431493",
  appId: "1:374262431493:web:7714c207c50c34b2d6016c"
};

// 3. Inisialisasi aplikasi firebase dan firestore
const app = initializeApp(firebaseConfig)
const db= getFirestore(app)
const siswaCollection = collection(db,"NilaiSiswa")

// fungsi untuk mengambil data siswa dari firestore
// data ditampilkan di console
async function getSemuaSiswa() {
  const querySnapshot = await getDocs (siswaCollection)
  querySnapshot.forEach((doc)=> {
    // tampilkan data siswa di console
    console.log(`ID: $ {doc.id} =>`, doc.data())
    })
}

// panggil fungsi untuk mengambil data siswa
getSemuaSiswa()
