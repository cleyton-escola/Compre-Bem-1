// Obtendo os elementos HTML que vamos usar
const formConfig = document.getElementById('form-config');
const formCadastro = document.getElementById('form-cadastro');
const cardConfig = document.querySelector('.card-config');
const cardCadastro = document.querySelector('.card-cadastro');

// Variável para guardar a conexão com o Supabase
let supabase;

// 1. O que acontece quando o botão "Conectar" for clicado?
formConfig.addEventListener('submit', (event) => {
	event.preventDefault(); // Impede que a página seja recarregada

	// Pegamos a URL e a Chave que a gente digitou
	const urlSupabase = document.getElementById('urlSupabase').value;
	const apiKey = document.getElementById('apiKey').value;

	// Criamos a nossa conexão com o Supabase usando o que digitamos
	supabase = window.supabase.createClient(urlSupabase, apiKey);

	// Verificamos se a conexão foi criada com sucesso
	if (supabase) {
		alert('Conectado com sucesso ao Supabase!');
		// Escondemos o cartão de configuração
		cardConfig.classList.add('hidden');
		// E mostramos o cartão de cadastro!
		cardCadastro.classList.remove('hidden');
	} else {
		alert('Ops! Algo deu errado na conexão. Verifique os dados.');
	}
});

// 2. O que acontece quando o botão "Cadastrar Produto" for clicado?
formCadastro.addEventListener('submit', async (event) => {
	event.preventDefault(); // Impede que a página seja recarregada

	// Pegamos os dados que a gente digitou do produto
	const nome = document.getElementById('nomeProduto').value;
	const descricao = document.getElementById('descricaoProduto').value;
	const valor = parseFloat(document.getElementById('valorProduto').value);

	// Verificamos se a conexão existe antes de tentar cadastrar
	if (!supabase) {
		alert('Primeiro, conecte ao Supabase!');
		return;
	}

	try {
		// Enviar os dados para a tabela 'mercadorias' no Supabase
		const { data, error } = await supabase
			.from('mercadorias') // O nome da sua tabela
			.insert([{ nome_mercadoria: nome, descricao: descricao, valor: valor }]); // Os nomes das suas colunas

		if (error) {
			throw error;
		}

		alert('Produto cadastrado com sucesso!');
		// Limpar os campos do formulário para o próximo cadastro
		formCadastro.reset();

	} catch (error) {
		alert('Erro ao cadastrar: ' + error.message);
		console.error('Erro:', error);
	}
});
