import {
	LegalDocument,
	TranslationNotice,
} from "@/components/legal/legal-document";

export default function PrivacyPt() {
	return (
		<LegalDocument
			eyebrow="Jurídico"
			title="Política de Privacidade"
			updated="Última atualização: 28 de dezembro de 2026"
		>
			<TranslationNotice>
				Esta é uma tradução da versão original em inglês, fornecida apenas para
				sua conveniência. Em caso de divergência, prevalece a versão em inglês,
				que você pode consultar mudando o idioma do site para English.
			</TranslationNotice>
			<p>
				Esta Política de Privacidade descreve as Nossas políticas e
				procedimentos sobre a coleta, o uso e a divulgação das Suas informações
				quando Você usa o Serviço, e informa Você sobre os Seus direitos de
				privacidade e sobre como a lei protege Você.
			</p>
			<p>
				Usamos os Seus Dados Pessoais para fornecer e melhorar o Serviço. Ao
				usar o Serviço, Você concorda com a coleta e o uso de informações de
				acordo com esta Política de Privacidade.
			</p>
			<p>
				Usa a extensão de navegador do NestFeed? As práticas de dados dela estão
				resumidas em{" "}
				<a href="#browser-extension">Extensão de navegador do NestFeed</a>,
				abaixo.
			</p>
			<h2 id="browser-extension">Extensão de navegador do NestFeed</h2>
			<p>
				Esta seção se aplica à extensão de navegador do NestFeed em todos os
				navegadores em que ela está disponível. Ela descreve quais dados a
				extensão coleta, como esses dados são tratados, onde e por quanto tempo
				são armazenados e com quem são compartilhados. O restante desta Política
				de Privacidade também se aplica à extensão.
			</p>
			<h3>Dados que a extensão coleta</h3>
			<p>
				A extensão envia os seguintes dados aos servidores do NestFeed
				(api.nestfeed.app), e somente depois que Você faz login:
			</p>
			<ul>
				<li>
					<strong>Dados de conta e autenticação.</strong> Seu endereço de e-mail
					e senha quando Você faz login com e-mail, ou um token de login quando
					Você faz login com Google ou Discord. Após o login, a extensão usa um
					token de sessão emitido pelos Nossos servidores para fazer requisições
					em Seu nome.
				</li>
				<li>
					<strong>Sua biblioteca.</strong> Os grupos que Você cria e os canais
					do YouTube e páginas da web que Você salva neles: seus nomes, URLs de
					avatar ou ícone e URLs das páginas, obtidos da página do YouTube ou da
					página da web que Você escolheu salvar.
				</li>
			</ul>
			<p>
				A extensão não coleta o Seu histórico de navegação, os vídeos que Você
				assiste, as Suas pesquisas, a Sua localização, o conteúdo das Suas
				comunicações nem informações financeiras ou de saúde. Ela não lê páginas
				além do YouTube e do nestfeed.app, exceto a página que Você escolhe
				ativamente salvar em um grupo.
			</p>
			<h3>Dados que ficam no Seu dispositivo</h3>
			<p>
				Os dados a seguir são armazenados apenas no armazenamento local de
				extensões do Seu navegador e nunca são enviados a Nós nem a mais
				ninguém: progresso de exibição e marcadores de "assistido", marcadores
				de "novo desde a sua última visita", filtros e preferências do feed,
				quais grupos estão expandidos na barra lateral, itens recentes da paleta
				de comandos e uma cópia em cache dos Seus grupos e ícones de canais para
				que a barra lateral carregue rapidamente. Remover a extensão apaga esses
				dados.
			</p>
			<h3>Como tratamos esses dados</h3>
			<p>Usamos os dados enviados pela extensão apenas para:</p>
			<ul>
				<li>fazer o Seu login e manter Você conectado;</li>
				<li>
					exibir, criar, editar e sincronizar os Seus grupos, canais e páginas
					salvas entre a extensão, o site e os Seus outros dispositivos;
				</li>
				<li>
					manter o Serviço seguro, por exemplo, para detectar uso abusivo da Sua
					conta.
				</li>
			</ul>
			<p>
				Para montar o feed de vídeos de cada grupo, a extensão lê os feeds
				públicos de canais do YouTube diretamente do youtube.com e carrega as
				miniaturas a partir dos servidores de imagens do YouTube. Os ícones dos
				grupos são carregados do serviço de ícones Iconify (api.iconify.design).
				Essas requisições não incluem os dados da Sua conta do NestFeed. A
				extensão não contém anúncios, código de análise ou de rastreamento, e
				não pode se inscrever em canais, curtir, comentar ou publicar no YouTube
				em Seu nome.
			</p>
			<h3>Como e onde os dados são armazenados, e por quanto tempo</h3>
			<ul>
				<li>
					Os dados enviados a Nós são transmitidos por HTTPS e armazenados no
					Nosso banco de dados, em servidores operados pela OVHcloud na França
					(União Europeia). As senhas são armazenadas apenas como hashes com
					salt (Argon2).
				</li>
				<li>
					A Sua conta e a Sua biblioteca são mantidas enquanto a Sua conta
					existir. As sessões de login expiram automaticamente.
				</li>
				<li>
					Quando Você exclui a Sua conta (nestfeed.app → Configurações → Conta),
					excluímos imediatamente do Nosso banco de dados a Sua conta, grupos,
					canais e páginas salvos, links de compartilhamento, registros do plano
					de assinatura e sessões.
				</li>
			</ul>
			<h3>Com quem compartilhamos esses dados</h3>
			<p>
				Não vendemos, alugamos nem trocamos os dados que a extensão coleta, e
				não os compartilhamos com anunciantes ou corretores de dados. Eles são
				compartilhados apenas:
			</p>
			<ul>
				<li>
					com a OVHcloud, que hospeda os Nossos servidores e banco de dados e
					trata os dados apenas conforme as Nossas instruções;
				</li>
				<li>
					com o Google ou o Discord, somente quando Você escolhe fazer login com
					eles, para confirmar a Sua identidade;
				</li>
				<li>
					com outras pessoas, somente quando Você cria um link de
					compartilhamento para um grupo; nesse caso, qualquer pessoa com o link
					pode ver o nome e os canais desse grupo;
				</li>
				<li>
					quando exigido por lei, conforme descrito em "Divulgação dos Seus
					Dados Pessoais", abaixo.
				</li>
			</ul>
			<h3>Permissões que a extensão solicita</h3>
			<ul>
				<li>
					<strong>storage:</strong> para manter os dados no dispositivo listados
					acima.
				</li>
				<li>
					<strong>activeTab e scripting:</strong> para ler o título e a URL da
					página atual quando Você escolhe salvá-la em um grupo.
				</li>
				<li>
					<strong>sidePanel:</strong> para exibir o painel lateral do NestFeed.
				</li>
				<li>
					<strong>Acesso a youtube.com e nestfeed.app:</strong> para exibir os
					Seus grupos dentro do YouTube e para se comunicar com os servidores do
					NestFeed.
				</li>
			</ul>
			<h3>Uso Limitado</h3>
			<p>
				O uso das informações recebidas por meio da extensão segue a Política de
				Dados do Usuário da Chrome Web Store (Chrome Web Store User Data
				Policy), incluindo os requisitos de Uso Limitado (Limited Use). Usamos
				esses dados apenas para fornecer a finalidade única da extensão:
				organizar em grupos os canais do YouTube que Você acompanha. Não os
				usamos nem os transferimos para publicidade, para avaliação de crédito
				ou concessão de empréstimos, nem para qualquer finalidade não
				relacionada a essa finalidade, e nenhum ser humano os lê, exceto com o
				Seu consentimento, por motivos de segurança ou para cumprir a lei.
			</p>
			<h3>Suas escolhas</h3>
			<p>
				Você pode sair da extensão a qualquer momento, removê-la do Seu
				navegador para apagar os dados dela no dispositivo e excluir a Sua conta
				e todos os dados dela no nestfeed.app (Configurações → Conta). Você
				também pode enviar um e-mail para{" "}
				<a href="mailto:admin@nestfeed.app">admin@nestfeed.app</a> para acessar,
				corrigir, exportar ou excluir os Seus dados. Respondemos às solicitações
				em até 30 dias.
			</p>
			<h2>Interpretação e Definições</h2>
			<h3>Interpretação</h3>
			<p>
				As palavras cuja letra inicial está em maiúscula têm significados
				definidos nas condições a seguir. As definições a seguir terão o mesmo
				significado, independentemente de aparecerem no singular ou no plural.
			</p>
			<h3>Definições</h3>
			<p>Para os fins desta Política de Privacidade:</p>
			<ul>
				<li>
					<p>
						<strong>Conta</strong> significa uma conta exclusiva criada para
						Você acessar o nosso Serviço ou partes do nosso Serviço.
					</p>{" "}
				</li>
				<li>
					<p>
						<strong>Afiliada</strong> significa uma entidade que controla, é
						controlada por ou está sob controle comum com uma parte, sendo que
						&quot;controle&quot; significa a titularidade de 50% ou mais das
						ações, participações societárias ou outros valores mobiliários com
						direito a voto para a eleição de diretores ou de outra autoridade de
						administração.
					</p>
				</li>
				<li>
					<p>
						<strong>Empresa</strong> (referida como &quot;a Empresa&quot;,
						&quot;Nós&quot;, &quot;Nos&quot; ou &quot;Nosso&quot; neste Acordo)
						refere-se ao NestFeed.
					</p>
				</li>
				<li>
					<p>
						<strong>Cookies</strong> são pequenos arquivos colocados no Seu
						computador, dispositivo móvel ou qualquer outro dispositivo por um
						site, contendo, entre seus muitos usos, detalhes do Seu histórico de
						navegação nesse site.
					</p>
				</li>
				<li>
					<p>
						<strong>País</strong> refere-se a: Brasil
					</p>
				</li>
				<li>
					<p>
						<strong>Dispositivo</strong> significa qualquer dispositivo que
						possa acessar o Serviço, como um computador, um celular ou um
						tablet.
					</p>
				</li>
				<li>
					<p>
						<strong>Dados Pessoais</strong> são quaisquer informações
						relacionadas a uma pessoa identificada ou identificável.
					</p>
				</li>
				<li>
					<p>
						<strong>Serviço</strong> refere-se ao Site.
					</p>
				</li>
				<li>
					<p>
						<strong>Prestador de Serviços</strong> significa qualquer pessoa
						física ou jurídica que trata os dados em nome da Empresa. Refere-se
						a empresas terceirizadas ou pessoas contratadas pela Empresa para
						facilitar o Serviço, fornecer o Serviço em nome da Empresa, prestar
						serviços relacionados ao Serviço ou auxiliar a Empresa a analisar
						como o Serviço é usado.
					</p>
				</li>
				<li>
					<p>
						<strong>Dados de Uso</strong> referem-se a dados coletados
						automaticamente, gerados pelo uso do Serviço ou pela própria
						infraestrutura do Serviço (por exemplo, a duração de uma visita a
						uma página).
					</p>
				</li>
				<li>
					<p>
						<strong>Site</strong> refere-se ao NestFeed, acessível em{" "}
						<a
							href="https://nestfeed.app"
							rel="external nofollow noopener"
							target="_blank"
						>
							https://nestfeed.app
						</a>
					</p>
				</li>
				<li>
					<p>
						<strong>Você</strong> significa a pessoa física que acessa ou usa o
						Serviço, ou a empresa ou outra pessoa jurídica em nome da qual essa
						pessoa acessa ou usa o Serviço, conforme o caso.
					</p>
				</li>
			</ul>
			<h2>Coleta e Uso dos Seus Dados Pessoais</h2>
			<h3>Tipos de Dados Coletados</h3>
			<h4>Dados Pessoais</h4>
			<p>
				Ao usar o Nosso Serviço, podemos pedir que Você Nos forneça determinadas
				informações pessoalmente identificáveis que podem ser usadas para
				contatar ou identificar Você. As informações pessoalmente identificáveis
				podem incluir, entre outras:
			</p>
			<ul>
				<li>
					<p>Endereço de e-mail</p>
				</li>
				<li>
					<p>Dados de Uso</p>
				</li>
			</ul>
			<h4>Dados de Uso</h4>
			<p>
				Os Dados de Uso são coletados automaticamente durante o uso do Serviço.
			</p>
			<p>
				Os Dados de Uso podem incluir informações como o endereço de Protocolo
				de Internet do Seu Dispositivo (por exemplo, endereço IP), tipo de
				navegador, versão do navegador, as páginas do nosso Serviço que Você
				visita, a hora e a data da Sua visita, o tempo gasto nessas páginas,
				identificadores exclusivos de dispositivo e outros dados de diagnóstico.
			</p>
			<p>
				Quando Você acessa o Serviço por meio de um dispositivo móvel, podemos
				coletar determinadas informações automaticamente, incluindo, entre
				outras, o tipo de dispositivo móvel que Você usa, o ID exclusivo do Seu
				dispositivo móvel, o endereço IP do Seu dispositivo móvel, o Seu sistema
				operacional móvel, o tipo de navegador de Internet móvel que Você usa,
				identificadores exclusivos de dispositivo e outros dados de diagnóstico.
			</p>
			<p>
				Também podemos coletar informações que o Seu navegador envia sempre que
				Você visita o nosso Serviço ou acessa o Serviço por meio de um
				dispositivo móvel.
			</p>
			<h4>Tecnologias de Rastreamento e Cookies</h4>
			<p>
				Usamos Cookies e tecnologias de rastreamento semelhantes para acompanhar
				a atividade no Nosso Serviço e armazenar determinadas informações. As
				tecnologias de rastreamento usadas são beacons, tags e scripts, para
				coletar e rastrear informações e para melhorar e analisar o Nosso
				Serviço. As tecnologias que usamos podem incluir:
			</p>
			<ul>
				<li>
					<strong>Cookies ou Cookies do Navegador.</strong> Um cookie é um
					pequeno arquivo colocado no Seu Dispositivo. Você pode instruir o Seu
					navegador a recusar todos os Cookies ou a indicar quando um Cookie
					está sendo enviado. No entanto, se Você não aceitar Cookies, talvez
					não consiga usar algumas partes do nosso Serviço. A menos que Você
					tenha ajustado a configuração do Seu navegador para recusar Cookies, o
					nosso Serviço poderá usar Cookies.
				</li>
				<li>
					<strong>Web Beacons.</strong> Determinadas seções do nosso Serviço e
					dos nossos e-mails podem conter pequenos arquivos eletrônicos chamados
					web beacons (também conhecidos como clear gifs, pixel tags e
					single-pixel gifs), que permitem à Empresa, por exemplo, contar os
					usuários que visitaram essas páginas ou abriram um e-mail, e obter
					outras estatísticas relacionadas ao site (por exemplo, registrar a
					popularidade de determinada seção e verificar a integridade do sistema
					e do servidor).
				</li>
			</ul>
			<p>
				Os Cookies podem ser &quot;Persistentes&quot; ou &quot;de Sessão&quot;.
				Os Cookies Persistentes permanecem no Seu computador pessoal ou
				dispositivo móvel quando Você fica off-line, enquanto os Cookies de
				Sessão são excluídos assim que Você fecha o Seu navegador. Saiba mais
				sobre cookies no artigo do{" "}
				<a
					href="https://www.freeprivacypolicy.com/blog/sample-privacy-policy-template/#Use_Of_Cookies_And_Tracking"
					target="_blank"
					rel="noopener"
				>
					site Free Privacy Policy
				</a>
				.
			</p>
			<p>
				Usamos Cookies de Sessão e Persistentes para as finalidades descritas
				abaixo:
			</p>
			<ul>
				<li>
					<p>
						<strong>Cookies Necessários / Essenciais</strong>
					</p>
					<p>Tipo: Cookies de Sessão</p>
					<p>Administrados por: Nós</p>
					<p>
						Finalidade: estes Cookies são essenciais para fornecer a Você os
						serviços disponíveis por meio do Site e para permitir que Você use
						alguns de seus recursos. Eles ajudam a autenticar usuários e a
						evitar o uso fraudulento de contas de usuários. Sem esses Cookies,
						os serviços que Você solicitou não podem ser fornecidos, e Nós
						usamos esses Cookies apenas para fornecer a Você esses serviços.
					</p>
				</li>
				<li>
					<p>
						<strong>Cookies de Política de Cookies / Aceitação de Aviso</strong>
					</p>
					<p>Tipo: Cookies Persistentes</p>
					<p>Administrados por: Nós</p>
					<p>
						Finalidade: estes Cookies identificam se os usuários aceitaram o uso
						de cookies no Site.
					</p>
				</li>
				<li>
					<p>
						<strong>Cookies de Funcionalidade</strong>
					</p>
					<p>Tipo: Cookies Persistentes</p>
					<p>Administrados por: Nós</p>
					<p>
						Finalidade: estes Cookies nos permitem lembrar as escolhas que Você
						faz ao usar o Site, como lembrar os seus dados de login ou a sua
						preferência de idioma. A finalidade desses Cookies é oferecer a Você
						uma experiência mais personalizada e evitar que Você precise
						informar novamente as suas preferências sempre que usar o Site.
					</p>
				</li>
				<li>
					<p>
						<strong>Cookies de Publicidade</strong>
					</p>
					<p>Tipo: Cookies Persistentes</p>
					<p>Administrados por: anunciantes terceiros</p>
					<p>
						Finalidade: estes Cookies são definidos pelo Google e por seus
						parceiros de publicidade para exibir anúncios, medir o desempenho
						deles e, quando você tiver dado consentimento, personalizá-los com
						base na sua navegação em diferentes sites.
					</p>
				</li>
			</ul>
			<p>
				Para mais informações sobre os cookies que usamos e as suas escolhas em
				relação a cookies, consulte a nossa Política de Cookies ou a seção de
				Cookies da nossa Política de Privacidade.
			</p>
			<h3>Publicidade e Fornecedores Terceiros</h3>
			<p>
				Usamos fornecedores de publicidade terceiros, incluindo o Google, para
				exibir anúncios no nosso Site por meio do Google AdSense. Fornecedores
				terceiros, incluindo o Google, usam cookies (como o cookie DoubleClick
				DART) para exibir anúncios com base nas Suas visitas anteriores a este
				Site ou a outros sites.
			</p>
			<ul>
				<li>
					<p>
						O uso de cookies de publicidade pelo Google permite que ele e seus
						parceiros exibam anúncios para Você com base na Sua visita ao nosso
						Site e/ou a outros sites na Internet.
					</p>
				</li>
				<li>
					<p>
						Você pode desativar a publicidade personalizada acessando as{" "}
						<a
							href="https://www.google.com/settings/ads"
							target="_blank"
							rel="noopener noreferrer"
						>
							Configurações de anúncios do Google
						</a>{" "}
						ou{" "}
						<a
							href="https://www.aboutads.info"
							target="_blank"
							rel="noopener noreferrer"
						>
							www.aboutads.info
						</a>
						.
					</p>
				</li>
				<li>
					<p>
						Quando exigido por lei (inclusive no EEE e no Reino Unido),
						solicitamos o seu consentimento antes de usar cookies de publicidade
						ou exibir anúncios personalizados. Até que o consentimento seja
						dado, os anúncios são exibidos de forma não personalizada. Você pode
						alterar ou retirar a sua escolha a qualquer momento pelo banner de
						cookies exibido no nosso Site.
					</p>
				</li>
			</ul>
			<h3>Uso dos Seus Dados Pessoais</h3>
			<p>A Empresa pode usar Dados Pessoais para as seguintes finalidades:</p>
			<ul>
				<li>
					<p>
						<strong>Para fornecer e manter o nosso Serviço</strong>, inclusive
						para monitorar o uso do nosso Serviço.
					</p>
				</li>
				<li>
					<p>
						<strong>Para gerenciar a Sua Conta:</strong> para gerenciar o Seu
						cadastro como usuário do Serviço. Os Dados Pessoais que Você fornece
						podem dar a Você acesso a diferentes funcionalidades do Serviço
						disponíveis para Você como usuário cadastrado.
					</p>
				</li>
				<li>
					<p>
						<strong>Para a execução de um contrato:</strong> o desenvolvimento,
						o cumprimento e a celebração do contrato de compra dos produtos,
						itens ou serviços que Você adquiriu, ou de qualquer outro contrato
						conosco por meio do Serviço.
					</p>
				</li>
				<li>
					<p>
						<strong>Para contatar Você:</strong> para entrar em contato com Você
						por e-mail, telefonemas, SMS ou outras formas equivalentes de
						comunicação eletrônica, como notificações push de um aplicativo
						móvel, sobre atualizações ou comunicações informativas relacionadas
						às funcionalidades, produtos ou serviços contratados, incluindo
						atualizações de segurança, quando necessário ou razoável para a sua
						implementação.
					</p>
				</li>
				<li>
					<p>
						<strong>Para fornecer a Você</strong> notícias, ofertas especiais e
						informações gerais sobre outros produtos, serviços e eventos que
						oferecemos, semelhantes aos que você já comprou ou sobre os quais já
						pediu informações, a menos que Você tenha optado por não receber
						essas informações.
					</p>
				</li>
				<li>
					<p>
						<strong>Para gerenciar as Suas solicitações:</strong> para atender e
						gerenciar as Suas solicitações a Nós.
					</p>
				</li>
				<li>
					<p>
						<strong>Para transferências de negócios:</strong> podemos usar as
						Suas informações para avaliar ou realizar uma fusão, cisão,
						reestruturação, reorganização, dissolução ou outra venda ou
						transferência de parte ou de todos os Nossos ativos, seja em
						continuidade das operações ou como parte de falência, liquidação ou
						procedimento semelhante, em que os Dados Pessoais que mantemos sobre
						os usuários do nosso Serviço estejam entre os ativos transferidos.
					</p>
				</li>
				<li>
					<p>
						<strong>Para outras finalidades</strong>: podemos usar as Suas
						informações para outras finalidades, como análise de dados,
						identificação de tendências de uso, avaliação da eficácia das nossas
						campanhas promocionais e avaliação e melhoria do nosso Serviço,
						produtos, serviços, marketing e da sua experiência.
					</p>
				</li>
			</ul>
			<p>
				Podemos compartilhar as Suas informações pessoais nas seguintes
				situações:
			</p>
			<ul>
				<li>
					<strong>Com Prestadores de Serviços:</strong> podemos compartilhar as
					Suas informações pessoais com Prestadores de Serviços para monitorar e
					analisar o uso do nosso Serviço e para contatar Você.
				</li>
				<li>
					<strong>Para transferências de negócios:</strong> podemos compartilhar
					ou transferir as Suas informações pessoais em conexão com, ou durante
					negociações de, qualquer fusão, venda de ativos da Empresa,
					financiamento ou aquisição de todo ou de parte do Nosso negócio por
					outra empresa.
				</li>
				<li>
					<strong>Com Afiliadas:</strong> podemos compartilhar as Suas
					informações com as Nossas afiliadas e, nesse caso, exigiremos que
					essas afiliadas respeitem esta Política de Privacidade. As afiliadas
					incluem a Nossa controladora e quaisquer outras subsidiárias,
					parceiros de joint venture ou outras empresas que Nós controlamos ou
					que estão sob controle comum conosco.
				</li>
				<li>
					<strong>Com parceiros de negócios:</strong> podemos compartilhar as
					Suas informações com os Nossos parceiros de negócios para oferecer a
					Você determinados produtos, serviços ou promoções.
				</li>
				<li>
					<strong>Com outros usuários:</strong> quando Você compartilha
					informações pessoais ou interage de outra forma nas áreas públicas com
					outros usuários, essas informações podem ser vistas por todos os
					usuários e podem ser distribuídas publicamente para fora do Serviço.
				</li>
				<li>
					<strong>Com o Seu consentimento</strong>: podemos divulgar as Suas
					informações pessoais para qualquer outra finalidade com o Seu
					consentimento.
				</li>
			</ul>
			<h3>Retenção dos Seus Dados Pessoais</h3>
			<p>
				A Empresa reterá os Seus Dados Pessoais somente pelo tempo necessário
				para as finalidades descritas nesta Política de Privacidade. Reteremos e
				usaremos os Seus Dados Pessoais na medida necessária para cumprir as
				nossas obrigações legais (por exemplo, se formos obrigados a reter os
				seus dados para cumprir as leis aplicáveis), resolver disputas e fazer
				cumprir os nossos acordos e políticas legais.
			</p>
			<p>
				A Empresa também reterá Dados de Uso para fins de análise interna. Os
				Dados de Uso geralmente são retidos por um período mais curto, exceto
				quando esses dados são usados para reforçar a segurança ou melhorar a
				funcionalidade do Nosso Serviço, ou quando Nós somos legalmente
				obrigados a reter esses dados por períodos mais longos.
			</p>
			<h3>Transferência dos Seus Dados Pessoais</h3>
			<p>
				As Suas informações, incluindo os Dados Pessoais, são tratadas nos
				escritórios operacionais da Empresa e em quaisquer outros locais onde as
				partes envolvidas no tratamento estejam localizadas. Isso significa que
				essas informações podem ser transferidas para — e mantidas em —
				computadores localizados fora do Seu estado, província, país ou outra
				jurisdição governamental, onde as leis de proteção de dados podem ser
				diferentes das da Sua jurisdição.
			</p>
			<p>
				O Seu consentimento com esta Política de Privacidade, seguido do Seu
				envio dessas informações, representa a Sua concordância com essa
				transferência.
			</p>
			<p>
				A Empresa tomará todas as medidas razoavelmente necessárias para
				garantir que os Seus dados sejam tratados com segurança e de acordo com
				esta Política de Privacidade, e nenhuma transferência dos Seus Dados
				Pessoais ocorrerá para uma organização ou país a menos que existam
				controles adequados, incluindo a segurança dos Seus dados e de outras
				informações pessoais.
			</p>
			<h3>Exclusão dos Seus Dados Pessoais</h3>
			<p>
				Você tem o direito de excluir ou de solicitar que Nós ajudemos a excluir
				os Dados Pessoais que coletamos sobre Você.
			</p>
			<p>
				O nosso Serviço pode dar a Você a possibilidade de excluir determinadas
				informações sobre Você dentro do próprio Serviço.
			</p>
			<p>
				Você pode atualizar, alterar ou excluir as Suas informações a qualquer
				momento entrando na Sua Conta, se tiver uma, e acessando a seção de
				configurações da conta que permite gerenciar as Suas informações
				pessoais. Você também pode entrar em contato conosco para solicitar
				acesso, correção ou exclusão de quaisquer informações pessoais que Você
				Nos forneceu.
			</p>
			<p>
				Observe, no entanto, que podemos precisar reter determinadas informações
				quando tivermos uma obrigação legal ou base legal para isso.
			</p>
			<h3>Divulgação dos Seus Dados Pessoais</h3>
			<h4>Transações Comerciais</h4>
			<p>
				Se a Empresa estiver envolvida em uma fusão, aquisição ou venda de
				ativos, os Seus Dados Pessoais poderão ser transferidos. Avisaremos
				antes que os Seus Dados Pessoais sejam transferidos e fiquem sujeitos a
				uma Política de Privacidade diferente.
			</p>
			<h4>Autoridades policiais</h4>
			<p>
				Em determinadas circunstâncias, a Empresa poderá ser obrigada a divulgar
				os Seus Dados Pessoais se assim exigido por lei ou em resposta a
				solicitações válidas de autoridades públicas (por exemplo, um tribunal
				ou uma agência governamental).
			</p>
			<h4>Outras exigências legais</h4>
			<p>
				A Empresa poderá divulgar os Seus Dados Pessoais acreditando de boa-fé
				que tal ação é necessária para:
			</p>
			<ul>
				<li>Cumprir uma obrigação legal</li>
				<li>Proteger e defender os direitos ou a propriedade da Empresa</li>
				<li>
					Prevenir ou investigar possíveis irregularidades relacionadas ao
					Serviço
				</li>
				<li>
					Proteger a segurança pessoal dos Usuários do Serviço ou do público
				</li>
				<li>Proteger-se contra responsabilidade legal</li>
			</ul>
			<h3>Segurança dos Seus Dados Pessoais</h3>
			<p>
				A segurança dos Seus Dados Pessoais é importante para Nós, mas lembre-se
				de que nenhum método de transmissão pela Internet ou de armazenamento
				eletrônico é 100% seguro. Embora Nós nos esforcemos para usar meios
				comercialmente aceitáveis para proteger os Seus Dados Pessoais, não
				podemos garantir a sua segurança absoluta.
			</p>
			<h2>Privacidade de Crianças</h2>
			<p>
				O nosso Serviço não se destina a menores de 13 anos. Não coletamos
				intencionalmente informações pessoalmente identificáveis de menores de
				13 anos. Se Você é pai, mãe ou responsável legal e sabe que o Seu filho
				Nos forneceu Dados Pessoais, entre em contato conosco. Se tomarmos
				conhecimento de que coletamos Dados Pessoais de menores de 13 anos sem
				verificação do consentimento dos pais, tomaremos medidas para remover
				essas informações dos Nossos servidores.
			</p>
			<p>
				Se precisarmos nos basear no consentimento como base legal para tratar
				as Suas informações e o Seu país exigir o consentimento de um dos pais,
				poderemos exigir o consentimento dos Seus pais antes de coletar e usar
				essas informações.
			</p>
			<h2>Links para Outros Sites</h2>
			<p>
				O nosso Serviço pode conter links para outros sites que não são operados
				por Nós. Se Você clicar em um link de terceiros, será direcionado ao
				site desse terceiro. Recomendamos enfaticamente que Você leia a Política
				de Privacidade de todos os sites que visitar.
			</p>
			<p>
				Não temos controle e não assumimos nenhuma responsabilidade pelo
				conteúdo, pelas políticas de privacidade ou pelas práticas de quaisquer
				sites ou serviços de terceiros.
			</p>
			<h2>Alterações desta Política de Privacidade</h2>
			<p>
				Podemos atualizar a Nossa Política de Privacidade periodicamente.
				Notificaremos Você sobre quaisquer alterações publicando a nova Política
				de Privacidade nesta página.
			</p>
			<p>
				Informaremos Você por e-mail e/ou por meio de um aviso em destaque no
				Nosso Serviço antes que a alteração entre em vigor, e atualizaremos a
				data de &quot;Última atualização&quot; no topo desta Política de
				Privacidade.
			</p>
			<p>
				Recomendamos que Você revise esta Política de Privacidade periodicamente
				para verificar se houve alterações. As alterações desta Política de
				Privacidade entram em vigor quando são publicadas nesta página.
			</p>
			<h2>Fale Conosco</h2>
			<p>
				Se tiver alguma dúvida sobre esta Política de Privacidade, Você pode nos
				contatar:
			</p>
			<ul>
				<li>
					Por e-mail: <a href="mailto:admin@nestfeed.app">admin@nestfeed.app</a>
				</li>
				<li>
					Pela nossa página de contato:{" "}
					<a href="https://nestfeed.app/contact">nestfeed.app/contact</a>
				</li>
			</ul>
		</LegalDocument>
	);
}
