function login() {
    firebase.auth().signInWithEmailAndPassword(
        form.email().value, form.password().value
    ).then(response => {
        window.location.href = "usuario.html";
    }).catch(error => {
        alert('Erro de Login! Tente Novamente.');
    });
}

function getErrorMessage(error) {
    if (error.code == "auth/user-not-found") {
        return "Usuário nao encontrado";
    }
    return error.message;
}

function recoverPassword() {
    firebase.auth().sendPasswordResetEmail(form.emailRecover().value).then(() => {
        alert('Email enviado com sucesso');
    }).catch(error => {
        alert('Email inválido!!');
    });
}

function register() {
    const email = form.email().value;
    const password = form.password().value;
    firebase.auth().createUserWithEmailAndPassword(
        email, password
    ).then(() => {
        hideLoading();
        window.location.href = "../../pages/home/home.html";
    }).catch(error => {
        hideLoading();
        alert(getErrorMessage(error));
    })
}

/*function registrarUsuario(nomeCompleto, nomeUsuario, email, telefone, senha, siteURL = null) {
    // Verificar se os campos obrigatórios estão preenchidos
    if (!nomeCompleto || !nomeUsuario || !email || !telefone || !senha) {
      console.log("Todos os campos obrigatórios devem ser preenchidos!");
      return;
    }
  
    // Criar o usuário com email e senha no Firebase Authentication
    auth.createUserWithEmailAndPassword(email, senha)
      .then((userCredential) => {
        // Usuário criado com sucesso
        const user = userCredential.user;
  
        // Salvar os outros dados do usuário no Firestore
        return db.collection('usuarios').doc(user.uid).set({
          nomeCompleto: nomeCompleto,
          nomeUsuario: nomeUsuario,
          email: email,
          telefone: telefone,
          siteURL: siteURL ? siteURL : null, // O site é opcional
          criadoEm: firebase.firestore.FieldValue.serverTimestamp()
        });
      })
      .then(() => {
        console.log("Usuário registrado com sucesso e dados salvos no Firestore!");
      })
      .catch((error) => {
        console.error("Erro ao registrar o usuário: ", error);
      });
  }*/
  

const form = {
    email: () => document.getElementById("email"),
    emailRecover: () => document.getElementById("emailRecover"),
    loginButton: () => document.getElementById("login-button"),
    password: () => document.getElementById("password")
} 