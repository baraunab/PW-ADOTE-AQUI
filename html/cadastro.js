import { initializeApp } from "https://www.gstatic.com/firebasejs/10.13.2/firebase-app.js";  
import { getAuth, createUserWithEmailAndPassword } from "https://www.gstatic.com/firebasejs/10.13.2/firebase-auth.js";  
import { getFirestore, setDoc, doc } from "https://www.gstatic.com/firebasejs/10.13.2/firebase-firestore.js";

 
 const firebaseConfig = {
    apiKey: "AIzaSyAq1ZDptpCFPILKHNayFLMQ7aB1IInO9Ic",
    authDomain: "adote-aqui-pw.firebaseapp.com",
    projectId: "adote-aqui-pw",
    storageBucket: "adote-aqui-pw.appspot.com",
    messagingSenderId: "118560784216",
    appId: "1:118560784216:web:4c6b71ece60b053637af2d"
  };

 // Initialize Firebase
 const app = initializeApp(firebaseConfig);

const signUp=document.getElementById('registerButton');
signUp.addEventListener('click', (event) => {
    event.preventDefault();
    const nome = document.getElementById("name").value;
    const apelido = document.getElementById("username").value;
    const telefone= document.getElementById("telefone").value;
    const site = document.getElementById("site").value;
    const descricao= document.getElementById("descricao").value;
    const email= document.getElementById("email").value;
    const senha= document.getElementById("senha").value;
    
    const auth=getAuth();
    const db=getFirestore();
    
    createUserWithEmailAndPassword(auth, email, senha)
    .then((userCredential)=>{
        const user = userCredential.user;
        const userData={
            email: email,
            nome: nome,
            apelido: apelido,
            telefone: telefone,
            site: site,
            descricao: descricao,
        };

        localStorage.setItem('userApelido', apelido);
    
        alert('Conta criada com sucesso!!');
        const docRef = doc(db, "users", user.uid);
        setDoc(docRef, userData)
        .then(()=>{
            window.location.href='questionario.html';
        })
        .catch((error)=>{
            console.error("erro no registro", error);
        });
    })
    .catch((error)=>{
        const errorCode=error.code;
        if(errorCode=='auth/email-already-in-use'){
            alert('Email já está em uso!!!');
        }else{
            alert('Não foi possível cadastrar usuário!!!');
        }
    })  
});