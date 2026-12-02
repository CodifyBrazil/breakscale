import type { PresetOverlay } from '../types';

/**
 * Exemplos em português: a linha curta (tagline) e a descrição.
 *
 * Os nomes dos exemplos ficam em inglês: quase todos são o próprio conceito
 * (Cache aside, Retry storm, Circuit breaker...), e os outros são nomes de
 * empresas. Os nomes dos componentes no canvas e os botões do inspector
 * (Crash, Slow, Glitch) também ficam como aparecem na tela.
 */
export const PRESETS_PT_BR: Readonly<Record<string, PresetOverlay>> = {
  'single-server': {
    tagline: 'Veja o banco virar o bottleneck',
    description:
      'Um serviço na frente de um banco. A latência sobe rápido conforme o banco enche.',
  },
  'load-balanced': {
    tagline: 'Mais servidores, o mesmo banco atrás',
    description:
      'Três servidores dividem a carga, mas todos continuam falando com o mesmo banco.',
  },
  'cache-aside': {
    tagline: 'O que acontece quando o hit rate cai',
    description:
      'O cache absorve a maior parte das leituras. Baixe o hit rate e o banco recebe a carga inteira.',
  },
  'async-workers': {
    tagline: 'Um backlog que cresce mais rápido do que esvazia',
    description:
      'As requisições são confirmadas na hora e guardadas. Veja o backlog crescer quando os workers ficam pra trás.',
  },
  'retry-storm': {
    tagline: 'Retries piorando uma sobrecarga',
    description:
      'Um timeout curto com retries na frente de um banco pequeno. Os retries multiplicam a carga que os causou.',
  },
  'cdn-origin': {
    tagline: 'Quanto tráfego nunca chega até você',
    description:
      'O CDN responde a maioria das requisições na borda, então só um fio chega à origem. Baixe o hit rate e veja a origem derreter.',
  },
  'rate-limited-api': {
    tagline: 'Recusar o excesso antes que ele enfileire',
    description:
      'Um limiter recusa o tráfego excedente na porta. Atende um pouco menos, mas o que atende continua rápido em vez de enfileirar.',
  },
  'circuit-breaker': {
    tagline: 'Dar espaço pra uma dependência se recuperar',
    description:
      'Um breaker observa uma dependência falhando e para de chamá-la. Derrube a API de pagamentos e veja o circuito abrir e depois se recuperar.',
  },
  'read-replicas': {
    tagline: 'Leituras que escalam, e leituras desatualizadas',
    description:
      'Réplicas escalam leituras mas não escritas, e uma leitura pode chegar antes da escrita que ela deveria ter visto.',
  },
  'sharded-database': {
    tagline: 'Uma hot key desfazendo todas as partições',
    description:
      'Quatro partições dividem a carga por igual até uma chave esquentar, e aí um único shard derrete enquanto a média ainda parece saudável.',
  },
  'autoscaling-service': {
    tagline: 'Capacidade chegando depois de ser necessária',
    description:
      'A capacidade corre atrás da carga, mas servidores novos levam tempo pra subir, então requisições falham no intervalo entre as duas.',
  },
  'multi-region': {
    tagline: 'O que um failover realmente custa',
    description:
      'Duas regiões, uma atendendo. Derrube a ativa e toda requisição falha até o failover acontecer.',
  },
  'full-stack': {
    tagline: 'Todas as peças juntas, sob carga real',
    description:
      'Todas as camadas juntas: cache de borda, load balancer, serviços, cache, shards e uma fila de trabalho assíncrono por trás de tudo.',
  },
  'specialised-stores': {
    tagline: 'O store certo pra cada trabalho, lado a lado',
    description:
      'Busca, vetores, grafo, blobs, métricas e uma camada de arquivo, cada store feito pra um trabalho. Veja qual satura primeiro, e qual falha em silêncio.',
  },
  'event-driven': {
    tagline: 'Lag, fan-out, cold starts e uma rajada de cron',
    description:
      'Um stream com dois consumer groups, um tópico de fan-out, uma camada de websocket, um sidecar, uma lambda e uma rajada de cron. Veja o consumer lag crescer, os cold starts dispararem a cada quarto de minuto, e as conexões, não as requisições, acabarem.',
  },
  'resilient-delivery': {
    tagline: 'Escolher o que falha, e pra onde vão as falhas',
    description:
      'Falhar de propósito: um shedder descarta o tráfego que menos importa, um bulkhead contém uma dependência lenta, entregas refeitas vão parar numa prateleira de dead letters, e um buffer write-behind troca durabilidade por velocidade.',
  },
  checkout: {
    tagline: 'Rápido, no ar, e cobrando algumas pessoas duas vezes',
    description:
      'Uma API de checkout chama o Payments e um banco de pedidos. Uma resposta lenta faz a API tentar de novo enquanto a primeira tentativa ainda está cobrando, então os painéis ficam verdes enquanto alguns clientes pagam duas vezes.',
  },
  discord: {
    tagline: 'Milhões de sockets, e fan-out por mensagem',
    description:
      'Uma reconstrução simplificada do Discord a partir do blog de engenharia deles; os números são ilustrativos. O gateway fica sem conexões, não sem requisições; uma mensagem faz fan-out pra todo pod do gateway, e com 2x a camada de push descarta entregas que quem manda nunca vê; esquente um canal e o shard dele derrete sozinho. A voz roda nos próprios servidores.',
  },
  uber: {
    tagline: 'Juntando passageiros e motoristas, cidade por cidade',
    description:
      'Uma reconstrução simplificada do Uber a partir da arquitetura publicada por eles; os números são ilustrativos. Os pings dos motoristas superam os pedidos dos passageiros 13 pra 1 e passam por um stream no estilo Kafka; com 4x o consumidor geográfico atrasa e o dispatch passa a juntar por posições desatualizadas sem ninguém perceber, enquanto o payments enche e recusa pedidos de corrida. Derrube o processador de pagamentos e o breaker segura o problema.',
  },
  netflix: {
    tagline: 'Quase tudo servido pela borda',
    description:
      'Uma reconstrução simplificada da Netflix a partir do blog de tecnologia deles; os números são ilustrativos. Os appliances Open Connect dentro dos provedores servem ~96% dos bytes, então o streaming quase não toca a nuvem; é no control plane atrás do Zuul que 4x dói: o licenciamento dispara o breaker Hystrix, o bulkhead de recomendações enche, o Keystone fica pra trás em silêncio e o backlog da fazenda de encode cresce enquanto as pessoas continuam assistindo.',
  },
  spotify: {
    tagline: 'Um catálogo estável ao lado de um recomendador pesado',
    description:
      'Uma reconstrução simplificada do Spotify a partir do blog de engenharia deles; os números são ilustrativos. O áudio sai do object storage por um CDN, separado do caminho de metadados. As escritas de playlist caem todas num único primário enquanto as leituras se espalham pelas cópias, o firehose de eventos passa o consumidor de royalties com 4x, e a cada 20s o lote do Discover Weekly escreve no mesmo índice vetorial que o feed da home lê, então a carga no índice salta no ritmo do lote.',
  },
  twitter: {
    tagline: 'Um tweet virando cem mil escritas',
    description:
      'Uma reconstrução simplificada da timeline do Twitter a partir da palestra "Timelines at Scale" do Raffi Krikorian; os números são ilustrativos. Os tweets fazem fan-out na escrita pra timelines pré-calculadas, então cada leitura é um cache hit; a cada 20s um tweet de celebridade despeja 200 jobs de fan-out no firehose. Passando de 2x o grupo de fan-out nunca mais alcança: as leituras ficam verdes enquanto as timelines desatualizam em silêncio, e só o consumer lag conta a verdade.',
  },
  stripe: {
    tagline: 'Recusar trabalho em vez de cobrar duas vezes',
    description:
      'Uma reconstrução simplificada da Stripe a partir dos posts publicados sobre rate limiters, idempotência e o ledger; os números são ilustrativos. Retries duplicados são respondidos pelo idempotency store, um breaker faz as cobranças falharem rápido quando as bandeiras de cartão degradam, webhooks são reentregues até uma prateleira de dead letters, e com 4x o gateway descarta cobranças excedentes na porta enquanto os painéis são limitados contra as réplicas. Derrube o ledger: as cobranças param na hora, os painéis continuam lendo, e essa ordem é o design.',
  },
  whatsapp: {
    tagline: 'Mensagens que esperam em vez de falhar',
    description:
      'Uma reconstrução simplificada do WhatsApp a partir das palestras do Rick Reed sobre escalar Erlang; os números são ilustrativos. O núcleo do chat é pequeno de propósito e quase ocioso: um salto de roteamento, depois quem está online recebe por push e quem está offline fica guardado no store Mnesia até reconectar, então quem manda praticamente não tem como falhar. Com 4x as mensagens não entregues se acumulam às centenas por segundo sem nenhum erro, e o gateway fica sem conexões abertas, não sem requisições. Observe a profundidade da fila, não a taxa de erro.',
  },
};

/**
 * As notas e seções do canvas, pelo id de cada uma.
 *
 * Os ids são únicos entre todos os exemplos, então um mapa só serve também
 * pros desafios, que começam a partir do diagrama de um exemplo.
 */
export const ANNOTATIONS_PT_BR: Readonly<Record<string, string>> = {
  'ss-note-db':
    'Um servidor, um banco. O banco é o menor dos dois: 6 requisições por vez a 30ms cada, então ele acaba perto de 200 por segundo. Arraste a carga além de 200 por segundo e a espera se forma primeiro ali, não na API.',
  'lb-note-db':
    'Três servidores dividem um banco. Isso triplica a capacidade da API e não faz nada pelo banco, que continua travado perto de 430 por segundo. Adicionar servidores só ajuda quando os servidores eram o problema.',
  'ca-note-miss':
    'O banco só vê os misses. Com 85 por cento de hit rate ele recebe umas 30 requisições por segundo de 200. Arraste o hit rate pra 0,3 e ele passa na hora do teto de 133 por segundo, sem mudar nada na carga.',
  'aw-note-queue':
    'Os workers esvaziam 200 por segundo. Passe a carga disso e o client continua recebendo um sim na hora, porque a fila está absorvendo a diferença. Nada parece errado até a fila encher, então o gráfico pra olhar é a profundidade da fila, não a taxa de erro.',
  'rt-note-storm':
    'O banco aguenta 100 por segundo. Quando a espera passa do timeout de 250ms na API, toda requisição começa a tentar três vezes, então a carga triplica sobre um banco que já estava cheio. Com 80 por segundo ele fica estável. Leve a 85 e ele pode tombar e perder a maior parte do tráfego; com 95 quase nada passa.',
  'co-note-miss':
    'A origem só vê o que o cache erra. Ela aguenta 120 por segundo, e o cache está escondendo 90 por cento do tráfego dela agora. Arraste o hit rate pra baixo e a origem recebe uma carga pra qual ninguém nunca a dimensionou.',
  'rl-note-trade':
    'O limiter não adiciona capacidade. Ele recusa algumas requisições rápido pra que as outras sejam respondidas rápido: com 600 oferecidas ele atende 200 em 36ms, enquanto sem ele atende 240 em 235ms. Dizer não rápido é o que compra uma espera previsível.',
  'cb-note-trip':
    'Selecione a API de pagamentos e aperte Crash no inspector. Quando metade das chamadas numa janela de quatro segundos falha, o breaker abre e o resto falha em microssegundos em vez de esperar um timeout. Depois de três segundos ele deixa passar algumas chamadas de teste, e só fecha de novo se elas derem certo.',
  'rr-note-writes':
    'Cópias te dão capacidade de leitura e mais nada: 600 leituras por segundo espalhadas por três delas, mas ainda só 200 escritas contra o único primário. Adicionar cópias resolve um desses e não faz absolutamente nada pelo outro.',
  'sd-note-hot':
    'Quatro shards levam 160 por segundo cada. Coloque a parcela da hot key em 0,8 e um shard sozinho recebe 320 contra os seus 160, então ele trava e descarta enquanto o medidor de utilização, uma média dos quatro, continua parecendo confortável.',
  'as-note-lag':
    'Aumente a carga e a capacidade não acompanha. O controlador espera três segundos de cooldown, decide, e as máquinas novas levam mais quatro pra subir. As requisições falham nesse intervalo, e o intervalo é a lição: um autoscaler vem atrasado, ele não protege.',
  'mr-sec-us': 'Estados Unidos, recebendo tráfego',
  'mr-sec-eu': 'Europa, parada até ser necessária',
  'mr-note-fail':
    'Derrube a US API. Por cinco segundos toda requisição falha enquanto o router percebe, depois a Europa assume tudo. Só uma região recebe tráfego por vez, então esse par compra sobrevivência, não capacidade extra: com 4x a região ativa derrete enquanto a reserva fica em zero.',
  'fs-sec-sync': 'Respondido enquanto você espera',
  'fs-sec-async': 'Respondido depois',
  'fs-note-cdn':
    'Dois terços do tráfego nunca passam do cache de borda. Só os misses chegam em qualquer coisa abaixo, e é por isso que tudo atrás dele parece tão pouco carregado em repouso.',
  'fs-note-lesson':
    'Leve a carga a 4x e observe a fila de jobs. Os workers ficam pra trás e por alguns segundos a fila engole o excesso, então o client continua ouvindo que está tudo bem. Depois os 5000 lugares dela enchem, e os erros que o client vê vêm dali, enquanto a partição mais ocupada do store com shards está no máximo mas quase não recusa nada.',
  'ss-sec-stores': 'Um store diferente pra cada pergunta',
  'ss-sec-arch': 'Levando dados antigos pra um lugar mais barato',
  'ss-note-stores':
    'Um banco de propósito geral faria tudo isso mal. Um índice de texto, um índice vetorial e um grafo respondem cada um uma pergunta em que os outros são lentos, e o preço é ter quatro stores pra operar em vez de um.',
  'ss-note-lesson':
    'Leve a carga a 4x. O índice vetorial satura e o client vê os erros na hora. O caminho de arquivo também satura e não diz nada: o client de lote continua recebendo confirmação enquanto o cold storage recusa restaurações atrás da fila.',
  'ss-note-cold':
    'O cold storage é lento de propósito, segundos por restauração, porque quase nada é lido de volta. Pagar por storage rápido que você nunca lê é o erro que isso evita.',
  'ed-note-sync':
    'Tudo à esquerda é alguém esperando uma resposta. Tudo à direita roda depois que essa resposta já foi enviada.',
  'ed-note-fanout':
    'Um evento vira cinco trabalhos aqui, cada um lido pelo seu próprio consumidor. Suba a carga pra 2x e observe o audit log e o indexador de busca: o audit log fica sem espaço e descarta mensagens, e o indexador fica cada vez mais atrás do stream, enquanto billing, push e métricas acompanham. Ninguém chamando a API vê nada.',
  'ed-note-cold':
    'A função de relatório começa fria. A primeira chamada depois de um período quieto paga 350ms de inicialização, e depois ela fica aquecida por dez segundos. Observe a primeira rajada depois que o timer dispara.',
  'rd-sec-live': 'Falhando de propósito, não de surpresa',
  'rd-sec-batch': 'Trabalho que pode esperar',
  'rd-note-shed':
    'Com 4x o shedder descarta primeiro o tráfego marcado como best effort, pra proteger o resto. Escolher o que descartar é melhor do que deixar uma fila escolher por você.',
  'rd-note-bulkhead':
    'Selecione recommendations e aperte Slow no inspector. O bulkhead na frente enche em uma ida e volta, e a partir daí as chamadas extras falham em microssegundos em vez de enfileirar. Uma funcionalidade lenta deixa de ser problema de todo mundo.',
  'rd-note-writebuf':
    'O cache de escrita confirma em mais ou menos um milissegundo e grava 200ms depois, então sempre tem umas 50 linhas confirmadas mas ainda não guardadas. Derrube ele e exatamente essas escritas somem.',
  'rd-note-batch':
    'Os transcoders esvaziam uns 3,3 jobs por segundo contra 3 chegando, então já estão 90 por cento ocupados em repouso. Suba a carga e o backlog cresce uns 9 jobs a cada segundo e nunca esvazia sozinho. Aumente o número de instances pra resolver.',
  'co-note-charge':
    'Toda chamada que termina no Payments cobra um cartão. A API dá 300ms pro Payments e depois tenta de novo enquanto a primeira tentativa ainda está rodando, e essa também cobra. Abra o Can you break it? e peça que ninguém pague duas vezes. Leve a carga a 3x e ele quebra sem falha nenhuma, enquanto o gráfico de erros quase não se mexe.',
  'dc-sec-conn': 'Mantendo os sockets abertos',
  'dc-sec-msg': 'Escrevendo uma mensagem',
  'dc-sec-push': 'Mandando ela adiante',
  'dc-sec-search': 'Indexado depois, de lado',
  'dc-sec-media': 'Anexos',
  'dc-sec-voice': 'Voz, no próprio hardware',
  'dc-note-conn':
    'O gateway conta conexões abertas, não requisições. 30 novas por segundo, cada uma aberta por 40 segundos, dá 1200 sockets contra um teto de 1600. Dobre a carga e ele começa a recusar conexões direto.',
  'dc-note-fanout':
    'Arraste a taxa de mensagens pra cima e observe os servidores de push. Uma mensagem vira uma entrega por pod, e cada pod só faz umas 130 por segundo. Passando disso, os membros param de ver mensagens enquanto quem manda não vê erro nenhum. Esse silêncio é o que torna o fan-out difícil.',
  'dc-note-hot':
    'As mensagens são divididas em seis shards de canal. Dê uma hot key ao store de mensagens e um canal movimentado recebe muito mais do que a parte dele, então esse shard derrete enquanto a média ainda parece saudável.',
  'dc-note-voice':
    'A voz roda nos próprios servidores e nunca toca o caminho do texto, então o chat pode estar pegando fogo enquanto as chamadas continuam de pé.',
  'ub-sec-match': 'Achando um motorista',
  'ub-sec-trip': 'A corrida, e o pagamento',
  'ub-sec-fire': 'Onde os motoristas estão, atualizado o tempo todo',
  'ub-note-fan':
    'Um pedido de passageiro toca quatro serviços antes de uma oferta voltar. O mais lento deles define a espera, então uma corrida é combinada na velocidade do elo mais fraco aqui.',
  'ub-note-pay':
    'Arraste a carga pra 4x e observe o payments. Cada cobrança leva 200ms e só quatro rodam por vez, então ele trava perto de 20 por segundo e os pedidos de corrida extras são recusados. O breaker na frente abre quando metade das chamadas falha. Com 4x cerca de um terço falha, então ele só dispara de vez em quando. Derrube o payments pra ver ele abrir e falhar rápido.',
  'ub-note-geo':
    'O índice de localização é dividido por célula do mapa. Dê uma hot key a ele e a cidade inteira se amontoa numa célula, então esse shard satura enquanto o resto fica parado.',
  'ub-note-lag':
    '400 pings de motoristas por segundo vão pra um stream, e três leitores consomem cada um no seu ritmo. Se o atualizador do mapa ficar pra trás, o dispatch passa a combinar corridas por posições desatualizadas em silêncio, e nada no caminho do passageiro mostra erro.',
  'nf-sec-bytes': 'Movendo o vídeo',
  'nf-sec-edge': 'Onde as chamadas de API chegam',
  'nf-sec-play': 'Começando um stream',
  'nf-sec-recs': 'Navegação, mantida separada',
  'nf-note-bytes':
    '1500 requisições por segundo de vídeo, e 240 de todo o resto. O vídeo quase nunca chega na Netflix: o cache de borda responde 96 por cento dele de dentro do seu provedor.',
  'nf-note-encode':
    'O encode é lento e tudo bem. Os jobs esperam numa fila e ninguém está olhando um spinner, então segundos aqui não custam nada.',
  'nf-note-license':
    'O bottleneck é o serviço de licença, não o vídeo. Ele tem 5 slots a 18ms, então acaba em umas 280 requisições por segundo. Aumente a carga e veja ele encher antes de qualquer outra coisa.',
  'nf-note-breaker':
    'O breaker na frente dele é o que impede um serviço lento de segurar toda requisição aberta. Dispare ele e a reprodução falha rápido em vez de travar.',
  'nf-note-recs':
    'As recomendações ficam atrás de um bulkhead, então se ficarem lentas o caminho de reprodução não é afetado. A navegação quebrar dá pra aguentar; a reprodução quebrar, não.',
  'sp-sec-audio': 'Tocando a música',
  'sp-sec-app': 'Todo o resto que o app pede',
  'sp-sec-batch': 'Recalculando as recomendações offline',
  'sp-sec-ev': 'O que foi tocado, contado duas vezes',
  'sp-note-audio':
    'O áudio e todo o resto são sistemas separados. 1100 buscas de música por segundo vão pra um cache perto de quem ouve, mas um catálogo musical tem uma cauda longa, então quase uma em cada cinco ainda chega ao storage.',
  'sp-note-playlist':
    'Adicionar uma música é uma escrita, e as escritas só vão pra cópia principal do store de playlists. Ele aguenta umas 100 por segundo, e as três cópias de leitura só ajudam as leituras. As leituras também ficam até 150ms atrás, então uma música que você acabou de adicionar pode não aparecer quando a playlist recarrega.',
  'sp-note-batch':
    'Observe os vetores de gosto. A cada 20 segundos o lote de recomendação escreve no mesmo índice que o feed da home lê, e o índice salta de uns 15 pra quase 90 por cento ocupado por um segundo. Tem folga, então as requisições mais lentas do feed quase não se mexem.',
  'sp-note-events':
    'Dois leitores dividem um stream de eventos. Suba a carga e o job de royalties não acompanha enquanto o store de analytics ao lado vai bem. Os royalties ficam pra trás em silêncio, e no fim os eventos mais antigos expiram antes de ele chegar neles.',
  'tw-sec-read': 'Lendo uma timeline',
  'tw-sec-write': 'Escrevendo uma, o que custa muito mais',
  'tw-note-read':
    'Ler uma timeline é barato porque a resposta foi escrita antes. 300 leituras por segundo são quase todas atendidas direto do cache; só um miss volta pra ver quem você segue e reconstruir.',
  'tw-note-fanout':
    'Suba a carga pra 2x e observe os workers de fan-out. Um tweet significa uma inserção na timeline de cada seguidor, uns 120ms cada, e só oito rodam por vez. Eles ficam pra trás e nunca alcançam, então as timelines desatualizam enquanto toda leitura continua voltando rápida e verde.',
  'tw-note-celeb':
    'A cada 20 segundos uma conta famosa tuíta, e esse único tweet vira 200 jobs de fan-out de uma vez. É por isso que contas muito grandes são tratadas de um jeito diferente de todo mundo.',
  'sr-sec-charge': 'Recebendo um pagamento',
  'sr-sec-after': 'O que acontece depois que o dinheiro se move',
  'sr-sec-report': 'Lendo o dinheiro de volta',
  'sr-note-idem':
    'Um pagamento é a única coisa que você nunca pode fazer duas vezes. Cada cobrança leva uma chave, e um retry de uma cobrança já feita recebe a resposta guardada em vez de uma segunda cobrança.',
  'sr-note-breaker':
    'Selecione as card networks e aperte Glitch no inspector. O breaker ao lado abre, e as cobranças começam a falhar na hora em vez de travar. Um pagamento que falha de forma limpa pode ser refeito; um que fica no ar enquanto uma rede lenta dá timeout é aquele que ninguém consegue explicar.',
  'sr-note-report':
    'Os painéis leem cópias do ledger, atrás do próprio limite. Alguém carregando um relatório grande nunca consegue fazer um pagamento esperar, porque os dois nunca dividem uma fila.',
  'wa-sec-conn': 'Mantendo os celulares conectados',
  'wa-sec-route': 'Mandando uma mensagem, ou guardando ela',
  'wa-sec-media': 'Fotos e vídeos, no próprio caminho',
  'wa-note-conn':
    'O que acaba aqui são conexões abertas, não requisições. 45 celulares conectam por segundo e cada um fica 30 segundos, ocupando 1350 dos 1800 slots. Essa caixa roda quente de propósito, porque as conexões eram o custo inteiro do sistema.',
  'wa-note-route':
    'O router quase não faz nada por mensagem: ele nem consegue ler o conteúdo. Com 400 por segundo ele fica em torno de um por cento ocupado. Simples e pequeno ganhou de grande aqui, e esse era o objetivo.',
  'wa-note-store':
    'Suba a carga pra 4x e observe o offline store, não a taxa de erro. Uma mensagem pra um celular que não está online fica guardada aqui até ele reconectar, então quem manda continua tendo sucesso enquanto mensagens não entregues se acumulam às centenas por segundo.',
  'wa-note-media':
    'Fotos e vídeos vão por um caminho separado e nunca tocam o núcleo do chat, então uma queda de mídia não afeta as mensagens.',
};
