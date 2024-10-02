import {getAuth, createUserWithEmailAndPassword} from "https://www.gstatic.com/firebasejs/10.14.0/firebase-auth-compat.js";
import {getFirestore, setDoc, doc} from "https://www.gstatic.com/firebasejs/10.14.0/firebase-firestore.js";

const signUp=document.getElementById('registerButton');
signUp.addEventListener('click', (event) => {
    const nome = document.getElementById("name").value;
    const apelido = document.getElementById("username").value;
    const telefone= document.getElementById("telefone").value;
    const site = document.getElementById("site").value;
    const descricao= document.getElementById("descricao").value;
    const email= document.getElementById("email").value;
    const senha= document.getElementById("senha").value;
    
    
    event.preventDefault();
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
            descricao: descricao
        };
    
        alert('Conta criada com sucesso!!');
        const docRef = doc(db, "users", user.uid);
        setDoc(docRef, userData)
        .then(()=>{
            window.location.href='usuario.html';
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