// CALCULAR IDADE DO CLIENTEPARA CÁLCULO POSTERIOR
function calcularIdadeExata(dataNascimentoStr) {
    const [ano, mes, dia] = dataNascimentoStr.split("-").map(Number);
    const hoje = new Date();

    let idade = hoje.getFullYear() - ano;
    const mesAtual = hoje.getMonth() + 1;
    const diaAtual = hoje.getDate();

    // Ainda não fez aniversário neste ano
    if (mesAtual < mes || (mesAtual === mes && diaAtual < dia)) {
        idade--;
    }

    return idade;
}
// FIM

// MENSAGEM DE ERRO AO NÃO PREENCHER CAMPOS NO FORMLUÁRIO
function verificarFormulario() {

    // Variável de controle (Assume que tudo está certo inicialmente)
    var tudoValido = true

    // VALIDAÇÃO 1: NOME
    var input_nome = document.getElementById("nome_cliente"); 

    // Pega o que está escrito dentro dele e limpa espaços extras
    // .trim(): remove espaços no começo e fim.
    // Se o usuário digitar apenas espaços, o computador vai entender como vazio.
    var valor_nome = input_nome.value.trim();

    // Se o tamanho for zero (c)
    if (valor_nome.length === 0) {
        
        // Erro visual
        input_nome.style.border = "2px solid yellow";
        input_nome.style.boxShadow = "0 0 5px yellow";
        
        // Avisa para o usuário escrevendo no span vazio
        document.getElementById("erro_nome-cliente").textContent = "Preencha corretamente o campo 'Nome'";
        
        // Marca que deu erro
        tudoValido = false;
    } else {
        // Se estiver tudo certo, limpa o erro visual
        input_nome.style.border = "";
        input_nome.style.boxShadow = "";
        document.getElementById("erro_nome-cliente").textContent = "";
    }
    // FIM VALIDAÇÃO NOME


    // VALIDAÇÃO 2: PERFIL DO INSTAGRAM
    var input_perfil = document.getElementById("insta_cliente"); 
    
    // .trim(): remove espaços no começo e fim.
    var valor_perfil = input_perfil.value.trim();

    // 
    if (valor_perfil.length === 0) {
        // Erro visual
        input_perfil.style.border = "2px solid yellow";
        input_perfil.style.boxShadow = "0 0 5px yellow";
        
        // Avisa para o usuário escrevendo no span vazio
        document.getElementById("erro_perfil").textContent = "Preencha corretamente o campo 'Perfil'";
        
        // Marca que deu erro
        tudoValido = false;
    } else {
        // Se estiver tudo certo, limpa o erro visual
        input_perfil.style.border = "";
        input_perfil.style.boxShadow = "";
        document.getElementById("erro_perfil").textContent = "";
    }
    // FIM VALIDAÇÃO PERFIL


    // VALIDAÇÃO 3: DATA DE NASCIMENTO
    var input_data_nasc = document.getElementById("data_nascimento_cliente");
    var valor_data_nasc = input_data_nasc.value;

    // Verifica se é válido
    if (!valor_data_nasc) {
        // Erro visual
        input_data_nasc.style.border = "2px solid yellow";
        input_data_nasc.style.boxShadow = "0 0 5px yellow";
        
        // Avisa para o usuário escrevendo no span vazio
        document.getElementById("erro_data_nascimento").textContent = "Preencha corretamente a sua data de nascimento";
        
        // Marca que deu erro
        tudoValido = false;
    } else {
        var idadeCalculada = calcularIdadeExata(valor_data_nasc);

        if (isNaN(idadeCalculada) || idadeCalculada < 0) {
            // Erro visual
            input_data_nasc.style.border = "2px solid yellow";
            input_data_nasc.style.boxShadow = "0 0 5px yellow";
            document.getElementById("erro_data_nascimento").textContent = "Data de nascimento inválida";
            tudoValido = false;

        } else if (idadeCalculada < 18) {
            input_data_nasc.style.border = "2px solid yellow";
            input_data_nasc.style.boxShadow = "0 0 5px yellow";
            document.getElementById("erro_data_nascimento").textContent = "Não tatuamos menores de 18 anos";
            tudoValido = false;
            
        } else {
            // Se estiver tudo certo, limpa o erro visual
            input_data_nasc.style.border = "";
            input_data_nasc.style.boxShadow = "";
            document.getElementById("erro_data_nascimento").textContent = "";
        }
    }
    // FIM VALIDAÇÃO DATA DE NASCIMENTO

    // VALIDAÇÃO 4: PRIMEIRA VEZ (RADIO)
    var input_primeira_tattoo = document.querySelector('input[name="primeira_vez"]:checked');

    if (input_primeira_tattoo == null) {
        document.getElementById("erro_primeira-tattoo").textContent = "Por favor, selecione uma opção";

        tudoValido = false;
    } else {
        document.getElementById("erro_primeira-tattoo").textContent = "";
    }
    // FIM VALIDAÇÃO PRIMEIRA VEZ

    // VALIDAÇÃO 5: ARQUIVO DO PROJETO
    var input_arquivo = document.getElementById("img_projeto");

    // Verifica se o usuário anexou um arquivo
    if (input_arquivo.files.length === 0) {

        // Erro visual
        input_arquivo.style.border = "";
        input_arquivo.style.boxShadow = "";

        document.getElementById("erro_envio-arquivo").textContent = "";
    } else { // Se tiver algum arquivo anexado...

        // Cria uma variável para verificar os arquivos selecionados
        var arquivo = input_arquivo.files[0];
        
        // Validação de Tamanho Máximo (5MB)
        var limite_tamanho = 5 * 1024 * 1024; // == 5MB JS mede os arquivos em bytes

        // Se o arquivo for maior que o limite
        if (arquivo.size > limite_tamanho) {

            // Erro Visual
            input_arquivo.style.border = "2px solid yellow";
            input_arquivo.style.boxShadow = "0 0 5px yellow";

            document.getElementById("erro_envio-arquivo").textContent = "Arquivo muito grande! Selecione outro";

            tudoValido = false;

        // Se o arquivo não ser do tipo image
        } else if (!arquivo.type.includes("image/")) {
            // Validação de tipo de arquivo selecionado
            // O tipo 'image/' cobre png, jpg, jpeg, webp, etc
            // O sinal '!' no começo significa "NÃO"
            // Tradução: "Se o tipo do arquivo NÃO incluir a palavra 'image'..."

            // Erro Visual
            input_arquivo.style.border = "2px solid yellow";
            input_arquivo.style.boxShadow = "0 0 5px yellow";

            document.getElementById("erro_envio-arquivo").textContent = "Envie apenas imagens (JPG, PNG, entre outros)";

            tudoValido = false;
        } else {
            input_arquivo.style.border = "";
            input_arquivo.style.boxShadow = "";
            document.getElementById("erro_envio-arquivo").textContent = "";
        }
    }
    // FIM VALIDAÇÃO ARQUIVO DO PROJETO

    // VALIDAÇÃO 6: REGIÃO TATTOO
    var input_regiao_tattoo = document.getElementById("regiao_tattoo");

    var valor_regiao = input_regiao_tattoo.value.trim();

    if (valor_regiao.length === 0) {

        // Erro Visual
        input_regiao_tattoo.style.border = "2px solid yellow";
        input_regiao_tattoo.style.boxShadow = "0 0 5px yellow";

        document.getElementById("erro_regiao-tattoo").textContent = "Preencha corretamente o campo 'Região da Tattoo'";
        
        tudoValido = false;

    } else {
        input_regiao_tattoo.style.border = "";
        input_regiao_tattoo.style.boxShadow = "";
        document.getElementById("erro_regiao-tattoo").textContent = "";
    }

    // VALIDAÇÃO 7: TAMANHO DA TATTOO
    var input_tamanho_tattoo = document.getElementById("tamanho_tattoo");

    var valor_tamanho_tattoo = parseInt(input_tamanho_tattoo.value);

    if (isNaN (valor_tamanho_tattoo)) {
        
        // Erro visual
        input_tamanho_tattoo.style.border = "2px solid yellow"
        input_tamanho_tattoo.style.boxShadow = "0 0 5px yellow";
        document.getElementById("erro_tamanho-tattoo").textContent = "Preencha corretamente o campo 'Tamanho da Tatuagem'";

        tudoValido = false
    } else {
            input_tamanho_tattoo.style.border = "";
            input_tamanho_tattoo.style.boxShadow = "";
            document.getElementById("erro_tamanho-tattoo").textContent = "";
    }

    // VALIDAÇÃO FINAL
    if (tudoValido === false) {
        //  Se encontrou QUALQUER erro, impede o envio
        return false;
     } else {
        //  Se passou por tudo ileso, permite o envio
        return true;
     }
}
// FIM

// ENVIAR FORMULÁRIO PARA BANCO DE DADOS
document.addEventListener("DOMContentLoaded", function () {
    const formContato = document.getElementById("form_contato");

    if (!formContato) return;

    formContato.addEventListener("submit", async function (event) {
        event.preventDefault();

        const valido = verificarFormulario();
        if (!valido) {
            return;
        }

        // 1) Cadastra o cliente
        const nomeCliente = document.getElementById("nome_cliente").value.trim();
        const instaLimpo = document.getElementById("insta_cliente").value.trim().replace(/^@+/, "");
        const dataNascimento = document.getElementById("data_nascimento_cliente").value;

        try {
            const respostaCliente = await fetch("http://localhost:2000/cliente", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    nome: nomeCliente,
                    instagram: instaLimpo,
                    data_nascimento: dataNascimento
                })
            });

            if (!respostaCliente.ok) {
                throw new Error("Falha ao cadastrar cliente (HTTP " + respostaCliente.status + ")");
            }

            const clienteCriado = await respostaCliente.json();
            const clienteId = clienteCriado.id;

            // 2) Cadastra a solicitação usando o ID do cliente criado
            const radioSelecionado = document.querySelector('input[name="primeira_vez"]:checked');
            const primeiraTattoo = radioSelecionado && radioSelecionado.value === "sim";

            const inputArquivo = document.getElementById("img_projeto");
            const nomeArquivo = (inputArquivo && inputArquivo.files.length > 0)
                ? inputArquivo.files[0].name
                : null;

            const regiaoTattoo = document.getElementById("regiao_tattoo").value.trim();
            const tamanhoTattoo = parseInt(document.getElementById("tamanho_tattoo").value, 10);
            const observacaoTexto = document.getElementById("obs_adici").value.trim();

            const respostaSolicitacao = await fetch("http://localhost:2000/solicitacao", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    cliente_id: clienteId,
                    primeira_tattoo: primeiraTattoo,
                    regiao_tattoo: regiaoTattoo,
                    tamanho_cm: tamanhoTattoo,
                    arte_referencia: nomeArquivo,
                    observacao: observacaoTexto || null
                })
            });

            if (!respostaSolicitacao.ok) {
                throw new Error("Falha ao cadastrar solicitação (HTTP " + respostaSolicitacao.status + ")");
            }

            window.location.href = "obrigado.html";
        } catch (erro) {
            console.error("Erro na integração:", erro);
            alert("Não foi possível enviar a solicitação. Verifique se a API está rodando na porta 2000.");
        }
    });
});
// FIM

// CÓDIGO DE ACESSO PARA O TATUADOR VISUALIZAR AS SOLICITAÇÕES
const codigo_tatuador = "BARTZABEL2026";
const chave_sessao_tatuador = "tatuador_autorizado";

// DESBLOQUEAR TELA "SOLICITAÇÕES" CASO COLOQUE CÓDIGO CORRETO
function liberarTelaSolicitacoes() {
    const painelAcesso = document.getElementById("painel-acesso-tatuador");
    const areaSolicitacoes = document.getElementById("area-solicitacoes-tatuador");

    if (painelAcesso) painelAcesso.classList.add("d-none");
    if (areaSolicitacoes) areaSolicitacoes.classList.remove("d-none");

    carregarSolicitacoesTatuador();
}
// FIM

// BLOQUEAR TELA "SOLICITAÇÕES"
function bloquearTelaSolicitacoes() {
    sessionStorage.removeItem(chave_sessao_tatuador);

    const painelAcesso = document.getElementById("painel-acesso-tatuador");
    const areaSolicitacoes = document.getElementById("area-solicitacoes-tatuador");
    const inputCodigo = document.getElementById("codigo_tatuador");

    if (areaSolicitacoes) areaSolicitacoes.classList.add("d-none");
    if (painelAcesso) painelAcesso.classList.remove("d-none");
    if (inputCodigo) inputCodigo.value = "";
}
// FIM

// CONFIGURAR ACESSO 
function configurarAcessoTatuador() {
    const formAcesso = document.getElementById("form-acesso-tatuador");
    const areaSolicitacoes = document.getElementById("area-solicitacoes-tatuador");

    if (!formAcesso || !areaSolicitacoes) return;

    if (sessionStorage.getItem(chave_sessao_tatuador) === "true") {
        liberarTelaSolicitacoes();
    }

    formAcesso.addEventListener("submit", function (event) {
        event.preventDefault();

        const inputCodigo = document.getElementById("codigo_tatuador");
        const erroEl = document.getElementById("erro-acesso-tatuador");
        const digitado = inputCodigo ? inputCodigo.value.trim() : "";

        if (digitado === codigo_tatuador) {
            sessionStorage.setItem(chave_sessao_tatuador, "true");
            if (erroEl) erroEl.textContent = "";
            liberarTelaSolicitacoes();
        } else {
            if (erroEl) erroEl.textContent = "Código inválido. Tente novamente.";
        }
    });

    // Bloquear tela
    const btnSair = document.getElementById("btn-sair-tatuador");
    if (btnSair) {
        btnSair.addEventListener("click", bloquearTelaSolicitacoes);
    }

    // Excluir solicitação
    const listaSolicitacoes = document.getElementById("lista-solicitacoes");
    if (listaSolicitacoes) {
        listaSolicitacoes.addEventListener("click", function (event) {
            const botaoExcluir = event.target.closest(".btn-excluir-solicitacao");
            if (!botaoExcluir) return;

            const idSolicitacao = botaoExcluir.getAttribute("data-id");
            if (idSolicitacao) {
                excluirSolicitacao(idSolicitacao);
            }
        });
    }
}

document.addEventListener("DOMContentLoaded", configurarAcessoTatuador);
// FIM

// CARREGAR SOLICITAÇÕES PARA TATUADOR VISUALIZAR
async function carregarSolicitacoesTatuador() {
    const container = document.getElementById("lista-solicitacoes");
    const statusEl = document.getElementById("status-solicitacoes");

    if (!container) return;

    try {
        const [respSolicitacoes, respClientes] = await Promise.all([
            fetch("http://localhost:2000/solicitacao"),
            fetch("http://localhost:2000/cliente")
        ]);

        if (!respSolicitacoes.ok || !respClientes.ok) {
            throw new Error("Erro ao consultar dados da API");
        }

        const solicitacoes = await respSolicitacoes.json();
        const clientes = await respClientes.json();

        const mapaClientes = {};
        clientes.forEach((cli) => {
            mapaClientes[cli.id] = cli;
        });

        if (solicitacoes.length === 0) {
            if (statusEl) statusEl.textContent = "Nenhuma solicitação cadastrada até o momento.";
            container.innerHTML = "";
            return;
        }

        if (statusEl) statusEl.textContent = `Total de solicitações: ${solicitacoes.length}`;

        container.innerHTML = solicitacoes.map((sol) => {
            const cliente = mapaClientes[sol.cliente_id] || {};
            const nomeCliente = cliente.nome || `Cliente #${sol.cliente_id}`;
            const instaCliente = cliente.instagram ? `@${cliente.instagram.replace(/^@+/, "")}` : "Não informado";
            const primeiraVezTexto = sol.primeira_tattoo ? "Sim" : "Não";
            const referenciaTexto = sol.arte_referencia || "Nenhuma enviada";
            const observacaoTexto = sol.observacao || "Sem observações";

            return `
                <div class="col-12 col-md-6 col-lg-4">
                    <div class="card h-100 border-secondary bg-dark text-light">
                        <div class="card-body">
                            <h5 class="card-title mb-1">${nomeCliente}</h5>
                            <p class="text-white-50 small mb-3">Instagram: ${instaCliente}</p>
                            <p class="mb-1"><strong>Região:</strong> ${sol.regiao_tattoo}</p>
                            <p class="mb-1"><strong>Tamanho:</strong> ${sol.tamanho_cm} cm</p>
                            <p class="mb-1"><strong>Primeira tatuagem:</strong> ${primeiraVezTexto}</p>
                            <p class="mb-1"><strong>Referência:</strong> ${referenciaTexto}</p>
                            <p class="mb-0"><strong>Observação:</strong> ${observacaoTexto}</p>
                            <button
                                type="button"
                                class="btn btn-sm btn-outline-danger mt-3 btn-excluir-solicitacao"
                                data-id="${sol.id}"
                            >Excluir solicitação</button>
                        </div>
                    </div>
                </div>
            `;
        }).join("");
    } catch (erro) {
        console.error("Erro ao carregar solicitações:", erro);
        if (statusEl) {
            statusEl.textContent = "Não foi possível carregar as solicitações. Verifique se o servidor está rodando na porta 2000.";
        }
    }
}
// FIM

// DELETAR SOLICITAÇÕES
async function excluirSolicitacao(id) {
    const confirmou = confirm("Tem certeza que deseja excluir esta solicitação?");
    if (!confirmou) return;

    try {
        const resposta = await fetch(`http://localhost:2000/solicitacao/${id}`, {
            method: "DELETE"
        });

        if (!resposta.ok) {
            throw new Error("Erro HTTP ao excluir: " + resposta.status);
        }

        // Recarrega a lista para atualizar contador e cards
        carregarSolicitacoesTatuador();
    } catch (erro) {
        console.error("Erro ao excluir solicitação:", erro);
        alert("Não foi possível excluir a solicitação. Verifique se o servidor está rodando na porta 2000.");
    }
}
// FIM