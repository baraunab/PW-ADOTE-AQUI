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

  
const form = {
    email: () => document.getElementById("email"),
    emailRecover: () => document.getElementById("emailRecover"),
    loginButton: () => document.getElementById("login-button"),
    password: () => document.getElementById("password")
} 