class Aluno {
    constructor(nome, nota) {
        this.nome = nome;
        this.nota = nota;
    }
    
}

let alunos = [
    new Aluno('Victor', '7'), 
    new Aluno('Carlos', '3'), 
    new Aluno('Júlia', '4'), 
    new Aluno('Bárbara', '9'),
    new Aluno('Júlio', '6'),
    new Aluno('Emily', '6'),
    new Aluno('Henrique', '5')
]

const alunoComMedia = alunos.filter((item) => {
    return item.nota >= 6
})



console.log(alunoComMedia)