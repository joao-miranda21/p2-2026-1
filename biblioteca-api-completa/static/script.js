async function carregarLivros() {

    const resposta = await fetch('/livros');
    const livros = await resposta.json();

    const tabela = document.getElementById('livros');

    if(!tabela) return;

    tabela.innerHTML = '';

    livros.forEach(l => {

        tabela.innerHTML += `
        <tr>
            <td>${l.id}</td>
            <td>${l.titulo}</td>
            <td>${l.autor}</td>
            <td>${l.ano}</td>
            <td>${l.categoria}</td>

            <td>

                <button
                    class="btn btn-warning btn-sm me-2"
                    onclick="editarLivro(${l.id})">

                    Editar

                </button>

                <button
                    class="btn btn-danger btn-sm"
                    onclick="excluirLivro(${l.id})">

                    Excluir

                </button>

            </td>
        </tr>
        `;
    });

}

async function cadastrarLivro(){

    const dados = {
        titulo: document.getElementById("titulo").value,
        autor: document.getElementById("autor").value,
        ano: parseInt(document.getElementById("ano").value),
        categoria: document.getElementById("categoria").value
    };

    const resposta = await fetch('/livros', {
        method:'POST',
        headers:{
            'Content-Type':'application/json'
        },
        body: JSON.stringify(dados)
    });

    const resultado = await resposta.json();

    console.log(resultado);

    alert("Livro cadastrado com sucesso!");
}

async function excluirLivro(id){

    if(!confirm("Deseja excluir este livro?")){
        return;
    }

    await fetch('/livros/' + id,{
        method:'DELETE'
    });

    carregarLivros();
}

async function editarLivro(id){

    const titulo =
        prompt("Novo título:");

    if(!titulo) return;

    await fetch('/livros/' + id,{

        method:'PUT',

        headers:{
            'Content-Type':'application/json'
        },

        body:JSON.stringify({
            titulo: titulo
        })

    });

    carregarLivros();
}

carregarLivros();