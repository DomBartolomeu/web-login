function ValidarLogin(event) {
    // evitar o envio padrão do formulário
    event.preventDefault()

    // definir login e senha de entrada do formulário
    const usuarioValido = "admin"
    const senhaValida = "@corret7007"
    
    // constantes que iram receber o login e senha que será verificado
    const usuarioInput = document.getElementById("usuario").value
    const senhaInput = document.getElementById("password").value
    const mensagemErro = document.getElementById("mensagem-erro")
    mensagemErro.textContent = ""

    // verificação de login
    if (usuarioInput === usuarioValido && senhaInput === senhaValida){
        alert("Login realizado com sucesso! Redirecionando...")
        window.location.href = "cadastro.html"
    }else{
        mensagemErro.textContent = "credenciais Inválidas"
        usuarioInput.focus()
        usuarioInput.value = ""
        senhaInput.value = ""
    }

}

function SalvarCadastro(event) {
    // evitar o envio padrão do formulário
    event.preventDefault()

    //coletar os dados do formulário
    const nome = document.getElementById("nome").value
    const email = document.getElementById("email").value
    const datanasc = document.getElementById("datanasc").value
    const nivel = document.getElementById("nivel").value
    const genero = document.querySelector("input[name='genero']:checked")?.value
    const habilidadeselect = document.querySelectorAll("input[name='skill']:checked")

    const habilidade = Array.from(habilidadeselect).map(i => i.value)

    //criar objeto
    const usuario = {
        nome,
        email,
        datanasc,
        nivel,
        genero,
        habilidade
    }

    //Armazenar no LocalStorage os dados do Cadastro
    localStorage.setItem("usuariocadastrado", JSON.stringify(usuario))
    alert("Cadastro Efetuado com Sucesso!")
    console.log(usuario);
    

}