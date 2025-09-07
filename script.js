
/* 
Este arquivo foi reorganizado em múltiplos módulos para melhor organização:
- js/config.js - Configurações da aplicação
- js/supabase.js - Gerenciamento da conexão com Supabase
- js/ui.js - Gerenciamento da interface do usuário
- js/produtos.js - Gerenciamento de produtos
- js/app.js - Coordenação geral da aplicação

Os novos módulos oferecem:
- Melhor separação de responsabilidades
- Código mais reutilizável e testável
- Estrutura mais escalável
- Melhor manutenibilidade

Para usar a versão anterior, renomeie este arquivo e descomente o código abaixo.
*/

console.log('Aplicação reorganizada em módulos. Verifique os novos arquivos na pasta js/');

/*
// Código anterior comentado para referência
// Descomente se precisar voltar à versão anterior

const formConfig = document.getElementById('form-config');
const formCadastro = document.getElementById('form-cadastro');
const cardConfig = document.querySelector('.card-config');
const cardCadastro = document.querySelector('.card-cadastro');

let supabase;

formConfig.addEventListener('submit', (event) => {
	event.preventDefault();
	const urlSupabase = document.getElementById('urlSupabase').value;
	const apiKey = document.getElementById('apiKey').value;
	supabase = window.supabase.createClient(urlSupabase, apiKey);
	if (supabase) {
		alert('Conectado com sucesso ao Supabase!');
		cardConfig.classList.add('hidden');
		cardCadastro.classList.remove('hidden');
	} else {
		alert('Ops! Algo deu errado na conexão. Verifique os dados.');
	}
});

formCadastro.addEventListener('submit', async (event) => {
	event.preventDefault();
	const nome = document.getElementById('nomeProduto').value;
	const descricao = document.getElementById('descricaoProduto').value;
	const valor = parseFloat(document.getElementById('valorProduto').value);

	if (!supabase) {
		alert('Primeiro, conecte ao Supabase!');
		return;
	}

	try {
		const { data, error } = await supabase
			.from('mercadorias')
			.insert([{ nome_mercadoria: nome, descricao: descricao, valor: valor }]);

		if (error) {
			throw error;
		}

		alert('Produto cadastrado com sucesso!');
		formCadastro.reset();

	} catch (error) {
		alert('Erro ao cadastrar: ' + error.message);
		console.error('Erro:', error);
	}
});
*/
