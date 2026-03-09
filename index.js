const express = require('express')
const app = express()

app.use(express.json())

const alunos = [
    {
        id: 1,
        nome: "Lavinia Bispo",
        email: "lavinia@gmail.com"
    },
    {
        id: 2,
        nome: "Livia Abreu",
        email: "livia@gmail.com"
    },
    {
        id: 3,
        nome: "Alexia Caldeirão",
        email: "alexia@gmail.com"
    }
]

// rota padrão
app.get("/", function(req, res){
    res.send("Hello World, você conseguiu!")

})

// rota específica
app.get("/alunos", function(req, res){
    const nome = req.query.nome

    // se não passar query param, etorna todos. O ponto de ! inverte o valor
    // se o nome nao tiver valor ele é falso mas por conto do sinal de ! ele vira verdadeiro e executa oq esta no if
    if(!nome){
        return res.json(alunos)
    }

    const alunosFiltrados = alunos.filter(a =>
        a.nome.toLowerCase().includes(nome.toLowerCase())
    )

    res.json(alunosFiltrados)

})

app.post("/alunos", function(req, res){
    const nomeQueVeioDoCliente = req.body.nome
    const emailQueVeioDoCliente = req.body.email 

    // validação
    if(!nomeQueVeioDoCliente || !emailQueVeioDoCliente){
        return res.status(400).json({erro: "Nome e e-mail são obrigatórios!"})
    }

    // criando um obj novo, com as informações que veio do cliente 
    const novoAluno = {
        id: 4,
        nome: nomeQueVeioDoCliente,
        email: emailQueVeioDoCliente
    }

    // add o novo aluno no final da lista
    alunos.push(novoAluno)
    res.status(201).send()
})

// buscar aluno por id
app.get("/alunos/:id", function(req, res){
    const id = parseInt(req.params.id) // O query parameter volta como um texto

    const aluno = alunos.find(a => a.id == id)

    // se a variavel for nula é igual a falso, se tiver alguma coisa é verdade
    if(aluno){
        return res.json(aluno)
    } else {
        res.status(404).json("Aluno não encontrado")
    }
})

app.put("/alunos/:id", function(req, res){
    const id = parseInt(req.params.id)
   // const nome = req.body.nome
   // const email = req.body.email
   // desestruturação do objeto
    const {nome, email} = req.body

    // validação
    if(!nome || !email){
        return res.status(400).json("Nome e email são obrigatórios")
    }

    // precisa descobrir em qual posição do array/lista o aluno esta pelo id
    const indexDoAluno = alunos.findLastIndex(a => a.id = id)

    if(indexDoAluno === -1){
        return res.status(404).json("Aluno não encontrado")
    }

    // substitui os dados do aluno pelos novos dados da requisição
    alunos[indexDoAluno].email = email
    alunos[indexDoAluno].nome = nome

    return res.json(alunos[indexDoAluno])

})

app.delete("/alunos/:id", function(req, res){
    const id = parseInt(req.params.id)
    const index = alunos.findIndex(a => a.id === id)

    if(index === -1){
        return res.status(404).json("Aluno não encontrado")
    }
    // remove elementos a partir de um index, nesse caso ele remove um elemento a partir do index que foi informado
    // ex: frutas = ["maça", "banana", "uva", "abacaxi"]
    // frutas.splice(1, 2) essa função vai retornar o que foi removido
    // no caso banana e uva ele removeu 2 elementos depois do index 1
    //e a lista de frutas vai fica apenas ["maça", "banana"]
    const alunoRemovido = alunos.splice(index, 1)
    return res.status(204).json("Aluno deletado com sucesso")
})







// Lista de profssores
const professores = [
    {
        id: 1,
        nome: "Carlos",
        disciplina: "Histótia",
        anoCadastrado: 2025
    },
    {
        id: 2,
        nome: "Ana",
        disciplina: "Inglês",
        anoCadastrado: 2015
    },
    {
        id: 3,
        nome: "Kat",
        disciplina: "Biologia",
        anoCadastrado: 2024
    },
]

app.get("/professores", function(req, res){
    const anoCadastrado = parseInt(req.query.anoCadastrado)

    // se não passar query param, etorna todos. O ponto de ! inverte o valor
    // se o nome nao tiver valor ele é falso mas por conto do sinal de ! ele vira verdadeiro e executa oq esta no if
    if(!anoCadastrado){
        return res.json(professores)
    }

    const professoresFiltrados = professores.filter(a =>
        a.anoCadastrado === anoCadastrado
    )

    res.json(professoresFiltrados)

})


app.post("/professores", function(req, res){
    const nomeQueVeioDoCliente = req.body.nome
    const disciplinaQueVeioDoCliente = req.body.disciplina 
    const anoCadastradoQueVeioDoCliente = req.body.anoCadastrado

    // validação
    if(!nomeQueVeioDoCliente || !disciplinaQueVeioDoCliente || !anoCadastradoQueVeioDoCliente){
        return res.status(400).json({erro: "Nome, disciplina e ano de cadastro são obrigatórios!"})
    }

    // criando um obj novo, com as informações que veio do cliente 
    const novoProfessor = {
        id: 4,
        nome: nomeQueVeioDoCliente,
        disciplina: disciplinaQueVeioDoCliente,
        anoCadastrado: anoCadastradoQueVeioDoCliente
    }

    // add o novo aluno no final da lista
    professores.push(novoProfessor)
    res.status(201).send()
})

app.put("/professores/:id", function(req, res){
    const id = parseInt(req.params.id)
   // const nome = req.body.nome
   // const email = req.body.email
   // desestruturação do objeto
    const {nome, disciplina, anoCadastrado} = req.body

    // validação
    if(!nome || !disciplina || !anoCadastrado){
        return res.status(400).json("Nome, disciplina e ano de cadastro são obrigatórios")
    }

    // precisa descobrir em qual posição do array/lista o aluno esta pelo id
    const indexDoProfessor = professores.findLastIndex(a => a.id == id)

    if(indexDoProfessor === -1){
        return res.status(404).json("Professor não encontrado")
    }

    // substitui os dados do aluno pelos novos dados da requisição
    professores[indexDoProfessor].disciplina = disciplina
    professores[indexDoProfessor].nome = nome
    professores[indexDoProfessor].anoCadastrado = anoCadastrado

    return res.json(professores[indexDoProfessor])

})

app.delete("/professores/:id", function(req, res){
    const id = parseInt(req.params.id)
    const index = professores.findIndex(a => a.id === id)

    if(index === -1){
        return res.status(404).json("Professor não encontrado")
    }
    // remove elementos a partir de um index, nesse caso ele remove um elemento a partir do index que foi informado
    // ex: frutas = ["maça", "banana", "uva", "abacaxi"]
    // frutas.splice(1, 2) essa função vai retornar o que foi removido
    // no caso banana e uva ele removeu 2 elementos depois do index 1
    //e a lista de frutas vai fica apenas ["maça", "banana"]
    const ProfessorRemovido = professores.splice(index, 1)
    return res.status(204).json("Professor deletado com sucesso")
})







// Monitora/ escuta a porta 3000
app.listen(3000, function(){
    console.log("Servidor rodando na porta 3000!")
})
