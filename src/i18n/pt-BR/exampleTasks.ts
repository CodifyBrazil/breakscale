import type { ExampleTaskOverlay } from '../types';

/**
 * Tarefas dos exemplos em português.
 *
 * Uma linha por passo, na mesma ordem do original em inglês. Os nomes dos
 * componentes no canvas (Database, API 1, Cache...), os campos do inspector
 * (Slots per instance, Hit rate, Retries...) e os botões (Crash, Fix, Slow,
 * Glitch) continuam em inglês, porque é assim que aparecem na tela.
 *
 * Todos os números do texto em inglês precisam aparecer aqui também: o teste
 * de i18n compara os dois, pra que uma tradução nunca diga um número que o
 * motor não mediu.
 */
export const EXAMPLE_TASKS_PT_BR: Readonly<Record<string, ExampleTaskOverlay>> = {
  'single-server': {
    goal: 'Encontre a parte que enche primeiro e depois dê espaço pra ela.',
    learned:
      'O Database ficou sem slots primeiro, então ditou o ritmo de tudo que estava na frente dele. Dobrar os slots esvaziou a fila.',
    steps: [
      'Aumente a carga para 200 requisições por segundo.',
      'Observe o Database: todos os slots enchem e as requisições esperam na fila.',
      'Selecione Database e aumente Slots per instance de 6 para 12.',
    ],
  },
  'load-balanced': {
    goal: 'Descubra se mais servidores ajudam quando dividem o mesmo banco.',
    learned:
      'Com o API 1 dobrado, de um quinto a um terço das requisições continuaram falhando. Dobrar os slots do banco levou as falhas a zero. Mais servidores só ajudam quando são os servidores que estão cheios.',
    steps: [
      'Aumente a carga para 560 requisições por segundo.',
      'Observe o Database encher e recusar requisições.',
      'Tente mais servidores primeiro: dê ao API 1 uma segunda instance. As requisições continuam falhando.',
      'Agora selecione Database e aumente Slots per instance de 12 para 24.',
    ],
  },
  'cache-aside': {
    goal: 'Veja como o banco só sente as leituras que o cache erra.',
    learned:
      'Com 85%, o Database recebia umas 30 requisições por segundo. Com 30%, recebia umas 140, mais do que os seus 4 slots conseguiam terminar, com a mesma carga na porta.',
    steps: [
      'Selecione Cache e baixe o Hit rate de 85% para 30%.',
      'Observe o Database encher com a mesma carga de antes.',
      'Volte o hit rate para 85% e veja o p99 descer de novo.',
    ],
  },
  'cdn-origin': {
    goal: 'Veja quanto tráfego um cache de borda mantém longe do seu servidor.',
    learned:
      'Com 90%, a origem recebia umas 40 requisições por segundo. Com 50%, recebia umas 200 e cerca de um quinto falhava. A borda estava fazendo a maior parte do trabalho.',
    steps: [
      'Selecione CDN Edge e baixe o Hit rate de 90% para 50%.',
      'Observe o Origin Server encher e recusar requisições.',
      'Volte o hit rate para 90%.',
    ],
  },
  'async-workers': {
    goal: 'Veja um backlog crescer quando os workers ficam pra trás.',
    learned:
      'A fila disse sim na hora e escondeu a falta de capacidade na própria fila, uns 45 jobs a mais a cada segundo. Só mais workers fizeram ela diminuir.',
    steps: [
      'Aumente a carga para 240 requisições por segundo.',
      'Observe a fila do Message Queue crescer enquanto nada falha.',
      'Selecione Workers e aumente Slots per instance de 10 para 20. Veja a fila esvaziar.',
    ],
  },
  'event-driven': {
    goal: 'Encontre o trabalho que fica pra trás depois que a resposta já foi.',
    learned:
      'O Audit Log recusou eventos todo segundo enquanto menos de 2% das requisições falhavam. Trabalho feito depois da resposta pode ficar pra trás sem ninguém ser avisado.',
    steps: [
      'Aumente a carga para 135 requisições por segundo.',
      'Observe o Audit Log encher e recusar trabalho enquanto os usuários quase não percebem.',
      'Selecione Audit Log e aumente Slots per instance de 2 para 4.',
    ],
  },
  whatsapp: {
    goal: 'Veja as conexões, e não as requisições, acabarem primeiro.',
    learned:
      'As mensagens pra celulares offline esperaram na fila em vez de falhar. O que acabou foram as conexões: o gateway segura 1.800 abertas ao mesmo tempo.',
    steps: [
      'Aumente a carga para 2.200 requisições por segundo.',
      'Observe a fila do Offline Store passar de 2.000 mensagens esperando pelos celulares.',
      'Observe o Chat Gateway chegar a 1.800 de 1.800 conexões e recusar celulares novos.',
    ],
  },
  'retry-storm': {
    goal: 'Veja retries manterem uma sobrecarga depois que a causa já passou.',
    learned:
      'De volta à carga normal, ele continuou falhando todas as requisições, porque cada falha mandava mais duas. Com os retries desligados, se recuperou em cerca de um segundo.',
    steps: [
      'Aumente a carga para 135 requisições por segundo.',
      'Observe as falhas subirem até 100%.',
      'Traga a carga de volta para 45. Continua falhando.',
      'Selecione API Server e coloque Retries em 0.',
    ],
  },
  'rate-limited-api': {
    goal: 'Veja como um limite na porta mantém as respostas rápidas.',
    learned:
      'Cerca de duas em cada três requisições foram recusadas na porta, e as que entraram continuaram rápidas: p99 de uns 80ms em vez de uma fila longa no API Server.',
    steps: [
      'Aumente a carga para 600 requisições por segundo.',
      'Observe o Rate Limiter deixar entrar umas 200 por segundo e recusar o resto na hora.',
    ],
  },
  'circuit-breaker': {
    goal: 'Veja um breaker parar de chamar uma dependência que está falhando.',
    learned:
      'Cerca de um segundo depois da queda o breaker abriu e parou de mandar chamadas pra um serviço que não conseguia responder. Ele tentou de novo sozinho e fechou uns 2 segundos depois da correção.',
    steps: [
      'Selecione Payments API e aperte Crash.',
      'Observe o Circuit Breaker abrir e recusar chamadas na hora.',
      'Aperte Fix no Payments API e veja o breaker fechar.',
    ],
  },
  'multi-region': {
    goal: 'Meça quanto custa de verdade trocar pra uma região reserva.',
    learned:
      'Por uns 5 segundos todas as requisições falharam, depois o EU API atendeu todas. Uma região reserva salva o dia, mas não os primeiros segundos.',
    steps: [
      'Selecione US API e aperte Crash.',
      'Observe todas as requisições falharem enquanto o Region Router percebe.',
      'Observe o EU API assumir.',
    ],
  },
  'resilient-delivery': {
    goal: 'Impeça que um serviço lento trave todo o resto.',
    learned:
      'As chamadas ao Recommendations foram recusadas rápido em vez de esperar, então as escritas continuaram chegando ao Database a umas 240 por segundo. As falhas ainda marcavam uns 65%, porque toda chamada recusada conta.',
    steps: [
      'Selecione Recommendations e aperte Slow.',
      'Observe o Recs Bulkhead segurar 12 chamadas ao mesmo tempo e recusar o resto.',
    ],
  },
  'read-replicas': {
    goal: 'Veja como cópias abrem espaço pra leituras, mas não pra escritas.',
    learned:
      'Duas cópias a mais levaram as falhas de uns 20% a 0. Com a maior parte sendo escrita, cerca de metade voltou a falhar: toda escrita vai pro único primário, e as cópias não conseguem dividir esse trabalho.',
    steps: [
      'Aumente a carga para 900 requisições por segundo.',
      'Observe o Replica Set encher e recusar requisições.',
      'Selecione Replica Set e aumente Read replicas de 3 para 5.',
      'Agora baixe Reads, as a share of traffic, de 85% para 30%.',
    ],
  },
  'sharded-database': {
    goal: 'Veja uma chave popular sobrecarregar um único shard.',
    learned:
      'Um shard ficou cheio e mais de 40% falhou enquanto o shard médio marcava uns 35% ocupado. Uma média pode esconder justamente a parte que está pegando fogo.',
    steps: [
      'Selecione Sharded Store e aumente Traffic hitting one hot key de even para 80%.',
      'Observe o shard mais ocupado encher enquanto a média fica perto de um terço.',
      'Volte Traffic hitting one hot key para even.',
    ],
  },
  'specialised-stores': {
    goal: 'Veja qual store enche primeiro quando cada um faz um trabalho só.',
    learned:
      'O Vector Index acabou primeiro, com uns 10% falhando. O Cold Storage também estava quase cheio, mas só os jobs em lote esperam por ele, então os usuários nunca sentiram.',
    steps: [
      'Aumente a carga para 990 requisições por segundo.',
      'Observe o Vector Index encher e recusar buscas.',
      'Agora olhe o Cold Storage: quase todos os slots ocupados, e quase nenhuma requisição depende dele.',
    ],
  },
  checkout: {
    goal: 'Veja um checkout parecer saudável em todos os gráficos enquanto pode cobrar duas vezes.',
    learned:
      'O Payments rodou com mais de 90% de ocupação e o número de falhas nunca saiu de 0%. Nenhum gráfico diz se uma cobrança lenta foi tentada duas vezes; o Can you break it? confere cada chamada por isso.',
    steps: [
      'Aumente a carga para 300 requisições por segundo, três vezes a dele.',
      'Observe o Payments rodar quase cheio enquanto as falhas ficam em 0%.',
      'Coloque o Retries do Checkout API em 0, pra que uma cobrança lenta nunca seja mandada de novo.',
    ],
  },
  'autoscaling-service': {
    goal: 'Veja por que servidores novos chegam depois de serem necessários.',
    learned:
      'Por uns 9 segundos até 30% falhou antes de as instances novas ficarem prontas. Um autoscaler reage à carga que ele já viu.',
    steps: [
      'Aumente a carga para 500 requisições por segundo.',
      'Observe as requisições falharem enquanto o Autoscaler decide.',
      'Observe as instances novas chegarem e as falhas voltarem a zero.',
    ],
  },
  'full-stack': {
    goal: 'Encontre a primeira parte a ceder quando todas as camadas rodam juntas.',
    learned:
      'Os workers ficaram pra trás primeiro. A fila escondeu isso por uns 10 segundos, depois uns 20% falharam quando a fila de 5.000 encheu.',
    steps: [
      'Aumente a carga para 2.400 requisições por segundo.',
      'Observe a fila do Job Queue passar de 2.000 enquanto nada falha.',
      'Continue olhando: a fila chega a 5.000 e o queue começa a recusar jobs.',
    ],
  },
  discord: {
    goal: 'Veja as conexões, e não as requisições, acabarem primeiro.',
    learned:
      'Cada usuário segura uma conexão aberta o tempo todo, então o gateway encheu uns 13 segundos depois de a carga subir, e passou a recusar de 100 a 130 por segundo.',
    steps: [
      'Aumente a carga para 1.000 requisições por segundo.',
      'Observe o Gateway (WS) encher as 1.600 conexões e recusar as novas.',
    ],
  },
  uber: {
    goal: 'Veja um stream ficar pra trás sem um erro que o usuário veja.',
    learned:
      'O stream ficou milhares de eventos atrás e os usuários não viram erros. Com o Payments fora do ar, o breaker manteve as falhas em uns 2%.',
    steps: [
      'Aumente a carga para 1.720 requisições por segundo.',
      'Observe o Kafka Event Bus ficar mais de 2.000 eventos atrás enquanto menos de 1% falha.',
      'Selecione Payments e aperte Crash. Veja o Payment Breaker abrir.',
    ],
  },
  netflix: {
    goal: 'Descubra o que quebra quando todo mundo aperta play ao mesmo tempo.',
    learned:
      'O vídeo em si veio dos caches de borda. A pequena checagem de licença que todo play precisa foi a primeira coisa a encher.',
    steps: [
      'Aumente a carga para 5.000 requisições por segundo.',
      'Observe o DRM License Svc encher e recusar requisições.',
      'Selecione DRM License Svc e aumente Slots per instance de 5 para 10.',
    ],
  },
  spotify: {
    goal: 'Veja um stream ficar pra trás até começar a descartar eventos.',
    learned:
      'Os ouvintes nunca perceberam: o p99 ficou em uns 140ms. O custo ficou no stream, que encheu em uns 24 segundos e começou a jogar fora os eventos mais antigos.',
    steps: [
      'Aumente a carga para 5.000 requisições por segundo, o topo do controle.',
      'Observe o Event Delivery ficar mais de 2.000 eventos atrás enquanto o p99 fica estável.',
      'Continue olhando: quando o stream enche, os eventos mais antigos expiram.',
    ],
  },
  twitter: {
    goal: 'Veja um minuto movimentado de posts virar um backlog de escritas.',
    learned:
      'Cada post é copiado pra timeline de cada seguidor, então os workers de fan-out ficaram pra trás enquanto os leitores viam o p99 ficar entre 85 e 120ms.',
    steps: [
      'Aumente a carga para 660 requisições por segundo.',
      'Observe o Tweet Firehose ficar mais de 250 posts atrás. Pode levar 30 segundos.',
    ],
  },
  stripe: {
    goal: 'Entenda por que um sistema de pagamento recusa trabalho em vez de errar.',
    learned:
      'Com o ledger fora do ar, o Payment Service não concluiu pagamento nenhum, enquanto o Reporting API continuou respondendo de 100 a 140 por segundo a partir das réplicas.',
    steps: [
      'Selecione Card Networks (external) e aperte Glitch.',
      'Observe o Network Breaker abrir e parar de chamar.',
      'Selecione o Ledger e aperte Crash. Os pagamentos param, os relatórios continuam.',
    ],
  },
};
