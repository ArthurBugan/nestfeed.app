import {
	LegalDocument,
	TranslationNotice,
} from "@/components/legal/legal-document";

export default function TermsPt() {
	return (
		<LegalDocument
			eyebrow="Jurídico"
			title="Termos de Serviço"
			updated="Última atualização: 19 de dezembro de 2026"
		>
			<TranslationNotice>
				Esta é uma tradução da versão original em inglês, fornecida apenas para
				sua conveniência. Em caso de divergência, prevalece a versão em inglês,
				que você pode consultar mudando o idioma do site para English.
			</TranslationNotice>
			<p>Bem-vindo ao NestFeed!</p>
			<p>
				Estes Termos de Serviço ("Termos", "Termos de Serviço") regem o seu uso
				do nosso site localizado em{" "}
				<a href="https://nestfeed.app" target="_blank" rel="noopener">
					https://nestfeed.app
				</a>{" "}
				(em conjunto ou individualmente, "Serviço"), operado pelo NestFeed
				("Empresa", "nós", "nosso" ou "nos").
			</p>
			<p>
				Ao acessar e usar o nosso Serviço, você concorda em ficar vinculado a
				estes Termos. Se você discordar de qualquer parte dos Termos, não poderá
				acessar o Serviço.
			</p>

			<h2>1. Aceitação dos Termos</h2>
			<p>
				Ao acessar ou usar o Serviço, você confirma que tem capacidade para
				celebrar um contrato vinculante com o NestFeed e que concorda em cumprir
				estes Termos. Se você estiver usando o Serviço em nome de uma
				organização, você aceita estes Termos em nome dessa organização e
				declara ter poderes para vinculá-la.
			</p>

			<h2>2. Uso do Serviço</h2>
			<p>
				Você concorda em usar o Serviço apenas para fins lícitos e de acordo com
				estes Termos. Você não deve:
			</p>
			<ul>
				<li>Violar quaisquer leis ou regulamentos aplicáveis.</li>
				<li>
					Usar o Serviço para explorar, prejudicar ou tentar explorar ou
					prejudicar outras pessoas.
				</li>
				<li>
					Praticar qualquer atividade que interfira no Serviço ou o perturbe.
				</li>
				<li>Tentar obter acesso não autorizado a qualquer parte do Serviço.</li>
			</ul>

			<h2>3. Contas</h2>
			<p>
				Ao criar uma conta, você deve fornecer informações precisas, completas e
				atualizadas. Você é responsável por manter a confidencialidade da sua
				conta e senha e por restringir o acesso ao seu dispositivo. Você assume
				a responsabilidade por todas as atividades realizadas na sua conta.
			</p>

			<h2>4. Propriedade Intelectual</h2>
			<p>
				O Serviço e seu conteúdo original, recursos e funcionalidades são e
				continuarão sendo propriedade exclusiva do NestFeed e de seus
				licenciantes. O Serviço é protegido por direitos autorais, marcas e
				outras leis.
			</p>

			<h2>5. Conteúdo do Usuário</h2>
			<p>
				Você mantém a titularidade de qualquer conteúdo que enviar, publicar ou
				exibir no Serviço ou por meio dele. Ao enviar conteúdo, você concede ao
				NestFeed uma licença não exclusiva, mundial e isenta de royalties para
				usar, reproduzir, modificar e exibir esse conteúdo em conexão com o
				Serviço.
			</p>

			<h2>6. Rescisão</h2>
			<p>
				Podemos suspender ou encerrar a sua conta e o seu acesso ao Serviço
				imediatamente, sem aviso prévio ou responsabilidade, por qualquer
				motivo, inclusive se você violar estes Termos.
			</p>
			<p>
				Com a rescisão, o seu direito de usar o Serviço cessará imediatamente.
			</p>

			<h2>7. Limitação de Responsabilidade</h2>
			<p>
				Na máxima extensão permitida por lei, o NestFeed não será responsável
				por quaisquer danos indiretos, incidentais, especiais, consequenciais ou
				punitivos, incluindo, sem limitação, perda de lucros, dados ou fundo de
				comércio (goodwill).
			</p>

			<h2>8. Isenção de Garantias</h2>
			<p>
				O uso do Serviço é por sua conta e risco. O Serviço é fornecido "NO
				ESTADO EM QUE SE ENCONTRA" e "CONFORME DISPONÍVEL", sem garantias de
				qualquer tipo, expressas ou implícitas.
			</p>

			<h2>9. Lei Aplicável</h2>
			<p>
				Estes Termos serão regidos e interpretados de acordo com as leis do
				Brasil, independentemente de suas normas sobre conflito de leis.
			</p>

			<h2>10. Alterações destes Termos</h2>
			<p>
				Reservamo-nos o direito de modificar ou substituir estes Termos a
				qualquer momento. Se uma revisão for relevante, avisaremos com pelo
				menos 7 dias de antecedência antes que os novos termos entrem em vigor.
				O uso contínuo do Serviço após a entrada em vigor das revisões constitui
				a sua concordância em ficar vinculado aos termos revisados.
			</p>

			<h2>11. Fale Conosco</h2>
			<p>Se tiver alguma dúvida sobre estes Termos, você pode nos contatar:</p>
			<ul>
				<li>
					Por e-mail: <a href="mailto:admin@nestfeed.app">admin@nestfeed.app</a>
				</li>
			</ul>
		</LegalDocument>
	);
}
