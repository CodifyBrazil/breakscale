import type { GlossaryOverlay } from '../types.ts';

/**
 * Glossário em português.
 *
 * Só as explicações são traduzidas. O `term` de cada verbete continua em
 * inglês, porque é o mesmo rótulo que aparece na tela (métricas, inspector),
 * e os jargões que se usam em inglês no dia a dia (cache, load balancer,
 * retry, timeout, throughput, slot, shard...) ficam como estão.
 *
 * Mesmas regras do glossário original: `short` em uma linha, sem ponto final
 * e com no máximo 60 caracteres; `why` é a parte que ensina; nada de
 * travessão (use vírgula, ponto e vírgula ou outra frase); fale com "você".
 */
export const GLOSSARY_PT_BR: Readonly<Record<string, GlossaryOverlay>> = {
  /* ---- unidades ---- */
  rps: {
    short: 'Requisições por segundo',
    why: 'Quanto tráfego está chegando. Todo sistema tem um ponto em que mais requisições por segundo param de significar mais trabalho feito e passam a significar filas mais longas; este é o controle que você gira pra achar esse ponto.',
  },
  ms: {
    short: 'Milissegundos, um milésimo de segundo',
    why: 'A unidade de quanto tempo algo levou. Pra ter noção: 1ms é imperceptível, 100ms parece instantâneo, 1.000ms (um segundo) já é uma espera que se nota, e passando de uns 3.000ms a maioria das pessoas desiste.',
  },

  /* ---- latência ---- */
  latency: {
    short: 'Quanto tempo uma requisição leva do início ao fim',
    why: 'Medida aqui no client, então inclui cada salto, cada fila e cada retry pelo caminho. É o número que seus usuários realmente sentem.',
  },
  percentile: {
    short: 'Uma posição no ranking, não uma média',
    why: 'Ordene todas as requisições pelo tempo que levaram. O percentil 50 é a do meio, o 99 fica perto da ponta lenta. Usamos percentis em vez de médias porque uma requisição muito lenta quase não mexe na média, mas é uma pessoa de verdade esperando.',
  },
  p50: {
    short: 'A requisição típica: metade foi mais rápida',
    why: 'Também chamado de mediana. Mostra como é uma experiência normal, mas ignora de propósito a pior metade, então um p50 saudável pode esconder problemas sérios.',
  },
  p95: {
    short: 'A mais lenta de cada 20 requisições',
    why: 'Fica entre o caso típico e o pior caso. Útil pra perceber problema se formando antes de ele aparecer no p99.',
  },
  p99: {
    short: 'A mais lenta de cada 100 requisições',
    why: 'O número pra ficar de olho. É onde a sobrecarga aparece primeiro: o p50 pode parecer ótimo enquanto o p99 sobe, porque as filas castigam as requisições azaradas muito antes de deixar a típica mais lenta. Numa página cheia que faz muitas requisições, quase todo usuário bate no seu p99 em algum momento.',
  },
  'queue-time': {
    short: 'Tempo esperando um slot livre, sem ser atendida',
    why: 'Uma requisição que levou 200ms pode ter sido atendida em 5ms e ficado 195ms na fila. Sob carga, a maior parte da latência é espera, não trabalho, e é por isso que adicionar capacidade ajuda mais do que deixar o trabalho em si mais rápido.',
  },

  /* ---- throughput ---- */
  throughput: {
    short: 'Requisições concluídas por segundo',
    why: 'Trabalho de fato concluído, em vez de trabalho chegando. Depois que o sistema satura, o throughput fica estável não importa quanto tráfego a mais você mande: essa linha reta é o sistema mostrando o limite real dele.',
  },
  offered: {
    short: 'Tráfego chegando, dando certo ou não',
    why: 'Compare com o goodput. A distância entre as duas linhas é o tráfego que o seu sistema não está conseguindo atender.',
  },
  goodput: {
    short: 'Requisições que deram certo de verdade, por segundo',
    why: 'O único número de throughput que conta, porque um erro rápido continua sendo um erro. Um sistema pode parecer ocupado com goodput zero, e é exatamente essa a cara de uma retry storm.',
  },
  'traffic-source': {
    short: 'Um grupo de usuários, desenhado como client',
    why: 'Os números do sistema fazem a média de todos os grupos juntos, então usuários do checkout falhando muito podem se esconder numa taxa de erro geral baixa enquanto quem só navega está bem. Olhar cada origem separadamente mostra quem está sofrendo, e seguir essa origem no canvas mostra onde.',
  },
  'traffic-shape': {
    short: 'Como a carga de um client se distribui no tempo',
    why: 'Dois sistemas podem receber as mesmas requisições por segundo e se sair muito diferente, porque um recebe de forma uniforme e o outro de uma vez. Dimensione pelo formato que você vai ver de verdade, não só pela média.',
  },
  'bursty-traffic': {
    short: 'Requisições chegando em blocos, não uma de cada vez',
    why: 'A média parece ok, mas cada bloco cai numa fila de uma vez, então as requisições mais lentas esperam muito mais. Capacidade extra ou uma fila maior absorvem os blocos; só a taxa média não vai te avisar que você precisa disso.',
  },
  'thundering-herd': {
    short: 'Muitos chamadores batendo no sistema no mesmo instante',
    why: 'Acontece quando uma entrada popular do cache expira, um serviço volta depois de um deploy ou todos os clients acordam no mesmo timer. A taxa média pode parecer ok, mas nenhuma fila aguenta todo mundo de uma vez, então muitos falham. Espalhar as chegadas com jitter é a correção de sempre.',
  },
  jitter: {
    short: 'Um pequeno atraso aleatório que dessincroniza chamadores',
    why: 'Se todo client faz retry, reconecta ou atualiza exatamente no mesmo momento, eles chegam em manada. Somar uma espera aleatória a cada um espalha o mesmo trabalho numa janela que o sistema consegue absorver.',
  },

  /* ---- falhas ---- */
  dropped: {
    short: 'Requisições que chegaram mas não deram certo',
    why: 'A diferença entre offered e goodput. Algumas foram recusadas de propósito pra proteger o sistema, algumas deram timeout, outras deram erro. O detalhamento das falhas mostra qual foi qual.',
  },
  'error-rate': {
    short: 'A parcela de requisições que falhou',
    why: 'Conta todo tipo de falha junto. Olhe junto com a latência: um sistema que descarta carga mantém a latência baixa e a taxa de erro alta, enquanto um que enfileira tudo faz o contrário.',
  },
  shed: {
    short: 'Recusada na hora: slots ocupados e fila cheia',
    why: 'Uma defesa deliberada, não um defeito. Recusar uma requisição na hora é muito mais barato do que aceitar, fazer esperar e falhar mesmo assim, e mantém o sistema respondendo pra todo o resto.',
  },
  timeout: {
    short: 'Quem chamou desistiu de esperar',
    why: 'O trabalho normalmente continua lá embaixo mesmo sem ninguém mais esperando a resposta, então a capacidade é gasta à toa. É isso que torna as retry storms tão destrutivas.',
  },
  retry: {
    short: 'Pedir de novo automaticamente depois de uma falha',
    why: 'Ajuda quando as falhas são raras e aleatórias. Atrapalha quando o sistema já está sobrecarregado, porque os retries somam carga justamente quando sobra menos.',
  },
  'retry-storm': {
    short: 'Retries multiplicando a sobrecarga que os causou',
    why: 'Um serviço lento causa timeouts, timeouts causam retries, retries somam carga, e isso o deixa mais lento ainda. Sistemas podem colapsar até goodput zero desse jeito parecendo totalmente ocupados.',
  },
  'at-most-once': {
    short: 'Algo que acontece uma vez ou nenhuma, nunca duas',
    why: 'Um retry depois de um timeout pode cobrar um cartão duas vezes, porque a primeira tentativa ainda pode terminar depois que quem chamou parou de esperar. Pagamentos precisam respeitar essa regra mesmo quando tudo em volta está lento.',
  },
  'idempotency-key': {
    short: 'Um rótulo na requisição que deixa o servidor ver repetição',
    why: 'O client escolhe a chave uma vez e manda a mesma em todo retry. O servidor lembra cada chave cuja chamada deu certo, então um retry recebe aquela resposta de volta em vez de cobrar de novo. Uma chave cuja chamada falhou é esquecida pra que o retry possa fazer o trabalho, então guarde as chaves onde o cartão é cobrado. Uma parte na frente disso esquece uma chamada que cobrou e depois falhou na volta, e o retry cobra de novo.',
  },
  'duplicate-delivery': {
    short: 'A rede entrega a mesma requisição duas vezes',
    why: 'Uma conexão que reenvia o que acha que se perdeu pode entregar uma requisição duas vezes, sem nenhum retry no seu código. A segunda cópia faz o trabalho de novo, então um pagamento é cobrado duas vezes a menos que a parte que cobra reconheça a repetição pela idempotency key.',
  },
  'process-pause': {
    short: 'Um processo que para por um instante e depois continua',
    why: 'Um garbage collection longo, ou uma máquina sem recursos por um momento, pode congelar um servidor por segundos sem derrubá-lo. Quem chama não consegue diferenciar isso de um servidor morto, então os timeouts disparam e a requisição é mandada de novo. Quando ele acorda, termina a primeira tentativa também, e o pagamento é cobrado duas vezes a menos que a parte que cobra confira a idempotency key.',
  },
  'one-way-partition': {
    short: 'As requisições passam, as respostas não',
    why: 'Uma conexão pode falhar num sentido só. A outra ponta recebe a requisição e faz o trabalho, mas a resposta nunca volta, então quem chamou só descobre algo quando o timeout desiste. Aí um retry faz o trabalho pela segunda vez. Quem chama sem timeout fica esperando pra sempre.',
  },
  'acknowledged-write': {
    short: 'Uma escrita que foi confirmada como salva',
    why: 'Depois que você diz ao usuário que a alteração foi salva, perder isso é uma promessa quebrada, não uma requisição lenta. O ponto em que o sistema diz "salvo" decide o que uma queda pode levar embora.',
  },
  'lost-write': {
    short: 'Uma escrita confirmada que nunca chegou ao storage',
    why: 'Um cache write-behind diz "salvo" antes de salvar, e o mesmo vale pra um banco que grava em disco depois de responder, então uma queda nesse meio-tempo perde trabalho que o usuário acha que está seguro. Nada falha na tela quando isso acontece, e é por isso que precisa ser verificado.',
  },
  durability: {
    short: 'Se uma escrita salva sobrevive a uma queda',
    why: 'Um banco pode responder assim que a escrita está em memória e gravá-la em disco um instante depois. Responde mais rápido, mas uma queda ou reinício nesse instante perde escritas que o usuário ouviu que estavam salvas. Gravar em disco antes de responder fecha essa brecha.',
  },
  'read-your-writes': {
    short: 'Depois de salvar algo, sua próxima leitura mostra',
    why: 'Uma réplica atrasada pode mostrar a versão antiga do que você acabou de mudar, e pro usuário parece que o salvamento não funcionou. Uma correção é mandar a leitura pro primário enquanto as réplicas estão atrasadas naquele registro. O primário tem todas as escritas, e assume esse trabalho extra.',
  },

  /* ---- capacidade ---- */
  utilisation: {
    short: 'Quanto da capacidade de um componente está em uso',
    why: 'O melhor alerta antecipado que existe. O tempo de espera sobe devagar até uns 70%, depois sobe rápido, e cresce sem limite perto de 100%. Um componente a 95% não está "quase ok". Ele está prestes a cair.',
  },
  capacity: {
    short: 'Quantas requisições um componente atende ao mesmo tempo',
    why: 'Pense no número de caixas abertos num supermercado; cada caixa é um slot. O que passar disso espera na fila. Slots vezes (1000 ÷ service time) dá o máximo de requisições por segundo que um componente consegue atender.',
  },
  'service-time': {
    short: 'Quanto tempo o componente leva pra fazer o trabalho',
    why: 'Não inclui tempo de fila. É o melhor caso daquele componente: uma requisição nunca é mais rápida que isso, e sob carga vai ser bem mais lenta.',
  },
  backlog: {
    short: 'Trabalho acumulado esperando pra ser processado',
    why: 'Um backlog que não para de crescer significa que as chegadas estão mais rápidas que os workers, e ele nunca vai se recuperar sozinho. Um backlog que sobe e depois esvazia é o sistema absorvendo um pico, que é exatamente pra isso que filas servem.',
  },
  'queue-limit': {
    short: 'O tamanho máximo que a fila de espera pode ter',
    why: 'Quando enche, as novas requisições são recusadas em vez de enfileiradas. Definir isso é uma escolha de verdade: uma fila longa absorve picos mas deixa as esperas mais longas, enquanto uma curta falha rápido e continua respondendo.',
  },
  instances: {
    short: 'Quantas cópias de um componente estão rodando',
    why: 'Escalar horizontalmente é rodar mais cópias. Dobrar as instances dobra mais ou menos o trabalho que você consegue fazer, até uma dependência compartilhada mais abaixo virar o novo bottleneck.',
  },
  bottleneck: {
    short: 'O único componente que limita o sistema todo',
    why: 'Um sistema é tão rápido quanto o seu ponto mais estreito, o gargalo. Adicionar capacidade em qualquer outro lugar não muda nada, e é por isso que achar o bottleneck importa mais do que otimizar tudo.',
  },
  'waiting-on-calls': {
    short: 'Slots presos esperando um componente chamado',
    why: 'Um servidor que chama um banco segura o slot da requisição o tempo todo em que espera a resposta, mesmo sem fazer trabalho nenhum. É assim que um servidor parece pouco ocupado com todos os slots tomados: a parte lenta está mais abaixo, e a espera dela está sendo segurada aqui.',
  },
  backpressure: {
    short: 'Uma parte lenta empurrando sua espera pra quem chama',
    why: 'Quando um componente fica pra trás, tudo que o chama espera mais e segura os slots por mais tempo, então quem chama também enche, até chegar nos seus usuários. A parte que parece cheia muitas vezes não é a causa. Siga os slots esperando chamadas pela cadeia até chegar na parte ocupada com trabalho de verdade.',
  },

  /* ---- componentes ---- */
  'load-balancer': {
    short: 'Distribui as requisições entre vários servidores',
    why: 'Permite escalar adicionando servidores. Mas ele não cria capacidade: se todos os servidores falam com o mesmo banco, esse banco continua sendo o bottleneck.',
    intro: {
      what: 'Distribui as requisições que chegam entre várias cópias de um servidor.',
      example: 'AWS Elastic Load Balancing, NGINX ou HAProxy.',
      useWhen:
        'Você roda mais de uma cópia de um servidor e quer que elas dividam o trabalho, ou que pulem uma cópia que caiu.',
    },
  },
  cache: {
    short: 'Guarda respostas recentes pra não refazer o trabalho',
    why: 'Um hit é respondido na hora; um miss custa a viagem inteira até o que está atrás. Com um cache só, a 90% o banco vê um décimo do tráfego. Cada cache sorteia essa chance de forma independente, então empilhar dois caches de 80% deixa uns 4% do tráfego pro que está atrás deles.',
    intro: {
      what: 'Memória rápida que guarda respostas recentes pra elas não precisarem ser calculadas de novo.',
      example: 'Redis ou Memcached.',
      useWhen:
        'Os mesmos dados são lidos várias vezes, e uma resposta com alguns segundos de atraso não tem problema.',
    },
  },
  'hit-rate': {
    short: 'A parcela de requisições que o cache responde sozinho',
    why: 'Mudanças pequenas aqui têm efeitos enormes. Ir de 90% pra 80% de hit rate num cache não adiciona 10% de carga no banco: dobra. Cada salto sorteia de forma independente, então encadear caches multiplica as chances de miss em vez de dividir o que o primeiro deixou passar.',
  },
  cdn: {
    short: 'Um cache perto dos usuários, na frente de tudo',
    why: 'Atende as requisições comuns antes mesmo de chegarem aos seus servidores. O tráfego mais barato de atender é o que o seu sistema nunca vê. O hit rate dele é sorteado de forma independente de qualquer outro cache no caminho.',
    intro: {
      what: 'Uma rede de servidores pelo mundo que guarda cópias dos seus arquivos perto dos usuários.',
      example: 'Cloudflare ou Amazon CloudFront.',
      useWhen:
        'Muita gente carrega as mesmas imagens, vídeos ou páginas, principalmente de longe.',
    },
  },
  queue: {
    short: 'Aceita o trabalho agora pra fazer depois',
    why: 'Quem chama recebe resposta na hora enquanto o trabalho fica guardado pra um worker. É assim que um sistema absorve um pico em vez de desabar, mas só se os workers acabarem alcançando.',
    intro: {
      what: 'Uma fila de tarefas. Quem envia deixa o trabalho e segue em frente, e outra coisa pega depois.',
      example: 'RabbitMQ ou Amazon SQS.',
      useWhen:
        'O trabalho pode acontecer um pouco depois, como mandar um e-mail, ou você precisa absorver picos repentinos.',
    },
  },
  async: {
    short: 'Responder antes do trabalho terminar',
    why: 'Faz o usuário esperar só por uma confirmação, não pela tarefa inteira. A contrapartida é que a resposta é uma promessa, e o trabalho ainda pode falhar depois que você respondeu.',
  },
  worker: {
    short: 'Processa o trabalho da fila em segundo plano',
    why: 'Os workers definem a velocidade com que a fila esvazia. Se forem mais lentos que as chegadas, o backlog cresce sem limite, não importa o tamanho da fila.',
    intro: {
      what: 'Um programa em segundo plano que tira tarefas de uma fila e executa uma depois da outra.',
      example: 'Um processo worker do Celery ou do Sidekiq.',
      useWhen:
        'Junto com uma fila, pra tarefas lentas que ninguém deveria ficar esperando, como redimensionar fotos.',
    },
  },
  'rate-limiter': {
    short: 'Limita quantas requisições passam por segundo',
    why: 'Protege o que está atrás recusando o excesso de tráfego de forma barata e imediata. Os erros sobem, mas a latência fica estável e o serviço sobrevive, que muitas vezes é a falha melhor.',
    intro: {
      what: 'Deixa passar só um número definido de requisições por segundo e recusa o resto na hora.',
      example: 'O limit_req do NGINX, ou os limites de requisição da API do GitHub.',
      useWhen:
        'Você precisa proteger um serviço de picos, ou impedir que um usuário mande muito mais do que a parte dele.',
    },
  },
  burst: {
    short: 'Quanto tráfego chega de uma vez antes do limite agir',
    why: 'Deixa um rate limiter absorver um pico curto sem punir o tráfego normal e irregular. Tráfego real chega em blocos, não num gotejamento constante.',
  },
  breaker: {
    short: 'Para de chamar uma dependência que já está falhando',
    why: 'Quando os erros passam de um limite ele abre e falha na hora sem chamar quem está abaixo, dando espaço pro serviço com problema se recuperar. Depois deixa passar algumas requisições de teste pra ver se já é seguro voltar.',
    intro: {
      what: 'Para de mandar requisições pra um serviço que continua falhando, e depois confere se ele se recuperou.',
      example: 'Resilience4j, ou o Hystrix da Netflix.',
      useWhen:
        'Uma dependência falhando faria todo mundo que a chama esperar por ela e falhar também.',
    },
  },
  autoscaler: {
    short: 'Adiciona e remove instances pra manter uma meta de uso',
    why: 'Observa um componente e escala pra manter a utilização perto de uma meta. Instances novas levam tempo pra subir, então a capacidade sempre vem atrás da carga. É por isso que um pico brusco ainda machuca mesmo com autoscaling ligado.',
    intro: {
      what: 'Observa o quanto um componente está ocupado e adiciona ou remove cópias dele sozinho.',
      example:
        'Auto Scaling groups da AWS, ou o Horizontal Pod Autoscaler do Kubernetes.',
      useWhen:
        'O tráfego sobe e desce ao longo do dia, e você só quer pagar pelas máquinas que precisa.',
    },
  },
  warmup: {
    short: 'O atraso até uma instance nova conseguir atender',
    why: 'Máquinas inicializam, caches enchem, conexões abrem. Escalar nunca é instantâneo, e essa janela é quando o sistema tem mais chance de falhar.',
  },
  shard: {
    short: 'Uma fatia dos dados, guardada na sua própria partição',
    why: 'Dividir os dados em shards multiplica a capacidade, desde que o tráfego se espalhe por igual. Uma chave popular quebra essa premissa: um único shard satura enquanto o resto fica parado, e o total parece saudável enquanto os usuários veem falhas.',
    intro: {
      what: 'Divide um grande conjunto de dados em pedaços, cada um na sua máquina, escolhidos por uma chave como o id do usuário.',
      example: 'Sharding do MongoDB, ou Vitess na frente do MySQL.',
      useWhen:
        'Uma máquina de banco não comporta todos os dados nem dá conta das escritas, mesmo com réplicas.',
    },
  },
  'hot-key': {
    short: 'Um dado que muito mais requisições querem',
    why: 'Derrota o sharding, porque uma chave só pode morar em um shard. A utilização média fica baixa enquanto aquele shard está pegando fogo.',
  },
  zipf: {
    short: 'Poucas chaves levam quase tudo, uma cauda longa o resto',
    why: 'Tráfego real é assim: alguns usuários, produtos ou vídeos populares e muitos raros. A carga média pode parecer ok enquanto quem guarda a chave do topo está cheio. Este simulador tem só 64 chaves, então a cauda dele é bem mais curta que a de um sistema real com milhões.',
  },
  'read-replica': {
    short: 'Uma cópia do banco que só atende leituras',
    why: 'A maioria das cargas lê muito mais do que escreve, então réplicas escalam o caso comum com pouco custo. O preço é que uma réplica pode estar um pouco atrás do primário.',
    intro: {
      what: 'Cópias de um banco que respondem leituras, mantidas atualizadas a partir da cópia principal.',
      example: 'Read replicas no Amazon RDS, ou streaming replication do PostgreSQL.',
      useWhen:
        'As leituras estão sobrecarregando o banco, e ler um dado com um instante de atraso é aceitável.',
    },
  },
  'replication-lag': {
    short: 'Quão atrás do primário uma réplica está',
    why: 'Uma escrita leva tempo pra chegar às réplicas. Lendo nessa janela você recebe o valor antigo, e é por isso que um usuário pode salvar uma alteração e depois não vê-la.',
  },
  'stale-read': {
    short: 'Receber uma resposta desatualizada de uma réplica',
    why: 'O custo visível de escalar leituras. Geralmente inofensivo, às vezes sério. Mostrar um saldo antigo ou uma edição que parece não ter sido salva é como isso vira um bug de verdade.',
  },
  region: {
    short: 'Um local separado onde o seu sistema roda',
    why: 'Rodar em mais de uma região permite que uma falhe sem derrubar tudo. Mas o failover não é instantâneo, e requisições que chegam no meio da troca ainda se perdem.',
    intro: {
      what: 'Uma cópia do seu sistema rodando em outra parte do mundo, pra que um lugar falhando não derrube tudo.',
      example: 'Regiões da AWS como us-east-1 e eu-west-1.',
      useWhen:
        'O sistema precisa continuar funcionando mesmo se um data center ou uma cidade inteira ficar sem energia.',
    },
  },
  client: {
    short: 'De onde vem o tráfego',
    why: 'Representa os seus usuários. É também onde a latência de ponta a ponta é medida, então os números que ele mostra são o que uma pessoa de verdade sentiria, incluindo cada salto e cada retry pelo caminho.',
    intro: {
      what: 'As pessoas ou programas mandando requisições pro seu sistema.',
      example:
        'Um navegador carregando uma página, ou um app de celular chamando a sua API.',
      useWhen:
        'Todo design começa com um. É de onde vem o tráfego e onde você lê o que os usuários realmente sentem.',
    },
  },
  service: {
    short: 'Um servidor que atende requisições e chama dependências',
    why: 'O bloco básico de um sistema. Ele espera cada dependência que chama antes de poder responder, então nunca é mais rápido que a mais lenta delas.',
    intro: {
      what: 'Um programa num servidor que atende requisições, muitas vezes chamando um banco ou outros serviços.',
      example: 'O backend em Node.js, Python ou Java por trás da API de um app.',
      useWhen:
        'Você precisa de código que faz o trabalho de verdade de uma requisição: checar um login, montar uma página, fechar um pedido.',
    },
  },
  database: {
    short: 'Guarda os dados. Normalmente o primeiro a saturar',
    why: 'Bancos são mais difíceis de escalar que servidores: você adiciona servidores de aplicação à vontade, mas todos tendem a falar com o mesmo banco, e é por isso que ele tantas vezes acaba sendo o bottleneck.',
    intro: {
      what: 'Guarda os seus dados com segurança em disco e responde consultas sobre eles.',
      example: 'PostgreSQL ou MySQL.',
      useWhen:
        'Você tem dados que precisam sobreviver a um reinício e ser consultados depois, como usuários, pedidos ou posts.',
    },
  },
  objectstore: {
    short: 'Storage de blobs: latência alta e fixa, pool enorme',
    why: 'Guarda arquivos e blobs em vez de linhas. Toda requisição paga uma latência fixa alta, mas o pool é tão grande que saturar dá trabalho. Deixe as leituras que o usuário vê atrás de um cache e ele vira o storage mais barato que você tem.',
    intro: {
      what: 'Guarda arquivos inteiros, como fotos e vídeos, por nome, em vez de linhas numa tabela.',
      example: 'Amazon S3 ou Google Cloud Storage.',
      useWhen:
        'Você precisa guardar arquivos grandes com pouco custo, como uploads de usuários, backups ou vídeo.',
    },
  },
  searchindex: {
    short: 'Cluster de busca: escritas custam mais e aparecem depois',
    why: 'Buscas são baratas, mas cada escrita paga uma taxa de indexação e só fica pesquisável depois de um refresh. Escritas em massa podem sufocar as consultas que nunca foram o problema, e uma busca dentro da janela de atraso devolve o resultado antigo.',
    intro: {
      what: 'Encontra registros pelas palavras dentro deles, do jeito que uma caixa de busca faz.',
      example: 'Elasticsearch ou OpenSearch.',
      useWhen:
        'As pessoas precisam buscar texto, como produtos ou mensagens, e uma consulta normal no banco é lenta demais.',
    },
  },
  timeseriesdb: {
    short: 'Feito pra appends; range queries custam centenas deles',
    why: 'Ele engole appends aos milhares, enquanto uma range query varre e agrega muitos pontos de uma vez. Uns poucos por cento de range queries podem dominar o store inteiro, e é por isso que métricas não moram no seu banco principal.',
    intro: {
      what: 'Um banco pra medições ao longo do tempo, como o uso de CPU a cada segundo.',
      example: 'Prometheus, InfluxDB ou TimescaleDB.',
      useWhen:
        'Você coleta muitos números com timestamp, como métricas ou leituras de sensores, e faz gráficos ao longo do tempo.',
    },
  },
  graphdb: {
    short: 'Guarda relações; consultas mais fundas multiplicam o custo',
    why: 'Cada salto a mais na travessia multiplica as arestas visitadas por uns três. Uma consulta de amigos de amigos custa várias vezes uma busca direta, e mais um salto multiplica de novo, então a profundidade é o controle pra observar.',
    intro: {
      what: 'Guarda coisas e as ligações entre elas, como pessoas e quem elas seguem.',
      example: 'Neo4j ou Amazon Neptune.',
      useWhen:
        'Suas perguntas seguem conexões, como amigos de amigos ou "quem comprou isto também comprou".',
    },
  },
  coldstorage: {
    short: 'O arquivo morto: barato pra guardar, segundos pra ler',
    why: 'Recuperar leva segundos por requisição, e essa é a identidade dele. Serve bem pra um fio de restaurações alimentado por uma fila e é inútil pra qualquer coisa que um usuário esteja esperando.',
    intro: {
      what: 'Storage muito barato pra dados que você quase nunca precisa, e que demora um pouco pra devolver.',
      example: 'Amazon S3 Glacier.',
      useWhen:
        'Você precisa guardar dados antigos, como logs ou backups, mas raramente lê e pode esperar quando lê.',
    },
  },
  vectordb: {
    short: 'Busca por similaridade sobre embeddings',
    why: 'Encontra os itens mais parecidos com a consulta, em vez de correspondências exatas. O custo cresce com o tamanho do índice e explode quando o recall se aproxima da perfeição, então a configuração de recall é, na verdade, uma configuração de latência lida ao contrário.',
    intro: {
      what: 'Encontra itens parecidos em significado, usando listas de números (embeddings) que descrevem cada item.',
      example: 'Pinecone, ou pgvector no PostgreSQL.',
      useWhen:
        'Você busca por significado e não por palavras exatas, como achar documentos pra passar a um chatbot de IA.',
    },
  },
  streambroker: {
    short: 'Um log particionado e reprocessável entre serviços',
    why: 'Os produtores recebem confirmação na hora e cada consumer group lê no seu ritmo, então um consumidor lento acumula lag em vez de atrasar os outros. O número de partições, não o de consumidores, limita a velocidade com que um grupo esvazia.',
    intro: {
      what: 'Mantém um log ordenado de eventos que vários serviços podem ler, cada um no seu ritmo, e ler de novo depois.',
      example: 'Apache Kafka ou Amazon Kinesis.',
      useWhen:
        'Vários serviços precisam do mesmo fluxo de eventos, como cliques ou pedidos, e podem precisar reprocessar os antigos.',
    },
  },
  pubsub: {
    short: 'Uma publicação vira uma entrega por assinante',
    why: 'A carga total é multiplicada pelo número de assinantes, você tendo notado ou não. Um assinante lento falha sozinho sem atrasar os outros, que é justamente o objetivo do desacoplamento.',
    intro: {
      what: 'Um tópico que entrega uma cópia de cada mensagem pra todo serviço que se inscreveu nele.',
      example: 'Google Cloud Pub/Sub ou Amazon SNS.',
      useWhen:
        'Um evento, como um pedido novo, deve disparar várias coisas separadas: um e-mail, uma nota fiscal, analytics.',
    },
  },
  websocket: {
    short: 'Segura conexões longas; o recurso escasso são os slots',
    why: 'Aqui capacidade é número de conexões abertas ao mesmo tempo, não requisições por segundo. Com 30 conexões novas por segundo, cada uma aberta por 8 segundos, 240 slots ficam simplesmente ocupados, e é por isso que sistemas de chat ficam sem sockets muito antes de ficar sem CPU.',
    intro: {
      what: 'Mantém uma conexão aberta com cada usuário pra que o servidor possa mandar mensagens na hora.',
      example: 'Um servidor Socket.IO, ou as WebSocket APIs do Amazon API Gateway.',
      useWhen:
        'Você precisa de atualizações ao vivo, como chat, jogos multiplayer ou placares em tempo real.',
    },
  },
  apigateway: {
    short: 'A porta de entrada: autentica, limita e roteia',
    why: 'Três tipos de recusa acontecem aqui, pra que os backends só vejam tráfego que vale a pena atender. Observe a divisão entre admitidas, throttled e falha de autenticação pra distinguir um ataque de uma queda.',
    intro: {
      what: 'A porta de entrada única das suas APIs. Confere quem está chamando, limita a frequência e manda cada requisição pro serviço certo.',
      example: 'Amazon API Gateway ou Kong.',
      useWhen:
        'Você tem vários serviços de backend e quer que login e limites sejam tratados uma vez só, num lugar.',
    },
  },
  sidecar: {
    short: 'Um proxy ao lado de um serviço: um custo pela resiliência',
    why: 'Ele cobra seu próprio service time em toda requisição e te paga de volta com retries, deadlines e removendo um upstream que continua falhando. Coloque um em cada salto e os custos se somam; isso é um service mesh.',
    intro: {
      what: 'Um pequeno proxy, um programa que repassa requisições, rodando ao lado de um serviço e cuidando das chamadas dele: retries, timeouts e roteamento.',
      example:
        'Envoy, que o Istio roda ao lado de cada serviço. Uma configuração assim se chama service mesh.',
      useWhen:
        'Você roda muitos serviços e quer as mesmas regras de retry e timeout em toda chamada sem mudar o código de cada serviço.',
    },
  },
  lambda: {
    short: 'Escala na hora até um limite, com custo de cold start',
    why: 'Não há fila: passando do limite de concorrência, as requisições são recusadas direto. Uma requisição que não acha instance aquecida paga o cold start, então períodos ociosos e picos repentinos são justamente quando ele fica mais lento.',
    intro: {
      what: 'Seu código roda só quando chega uma requisição, sem servidor pra você cuidar.',
      example: 'AWS Lambda ou Google Cloud Functions.',
      useWhen:
        'O tráfego é ocasional ou em picos e você prefere não manter servidores ligados o dia todo.',
    },
  },
  cron: {
    short: 'Dispara num horário e despeja o lote inteiro de uma vez',
    why: 'Entre uma execução e outra ele não faz nada. O banco que aguenta a carga do dia cai à meia-noite não porque o tráfego cresceu, mas porque o lote inteiro chegou no mesmo instante.',
    intro: {
      what: 'Executa uma tarefa sozinho em horários definidos, como toda noite à meia-noite.',
      example: 'A ferramenta cron do Unix, ou os CronJobs do Kubernetes.',
      useWhen:
        'Algo precisa acontecer num horário, como relatórios noturnos, limpezas ou cobranças.',
    },
  },
  bulkhead: {
    short: 'Limita as chamadas em andamento pra dependência atrás',
    why: 'Quando essa dependência fica lenta, o pool enche em uma ida e volta e o excesso falha rápido aqui em vez de enfileirar atrás de um serviço doente. Ver o pool enchendo é o seu primeiro alerta de uma dependência lenta.',
    intro: {
      what: 'Limita quantas chamadas podem esperar por uma dependência ao mesmo tempo, pra que uma lenta não trave todo o resto.',
      example:
        'O Bulkhead do Resilience4j, ou um connection pool separado pra cada dependência.',
      useWhen:
        'Uma dependência lenta poderia ocupar todos os slots e derrubar funcionalidades que não têm nada a ver com ela.',
    },
  },
  retryqueue: {
    short: 'Entrega mensagens, refaz as falhas, guarda as mortas',
    why: 'Confirma pro remetente na hora, entrega lá embaixo por conta própria e reentrega o que falhou. Mensagens que falham em todas as tentativas vão pra prateleira de dead letters: contadas, não sumidas.',
    intro: {
      what: 'Uma fila que continua tentando entregar cada mensagem e separa as que nunca chegam, numa dead letter queue.',
      example: 'Amazon SQS com uma dead-letter queue.',
      useWhen:
        'Uma mensagem não pode se perder mesmo que o destinatário fique fora do ar por um tempo, como uma notificação de pagamento.',
    },
  },
  transcoder: {
    short: 'Uma fazenda de lotes onde cada job leva segundos',
    why: 'O throughput é máquinas vezes jobs por máquina dividido pelo tempo do job, então dimensione pelas chegadas. Subdimensione nem que seja 10% e o backlog cresce pra sempre, porque o déficit é estrutural e não um pico.',
    intro: {
      what: 'Converte vídeo ou áudio pra outros formatos e tamanhos, o que leva segundos por arquivo.',
      example: 'AWS Elemental MediaConvert, ou FFmpeg numa frota de máquinas.',
      useWhen:
        'As pessoas sobem vídeos que precisam ser convertidos pros tamanhos e formatos que os players usam.',
    },
  },
  edgecompute: {
    short: 'Uma pequena função rodando perto do usuário',
    why: 'A parcela de requisições que ela responde por completo nunca toca a sua origem; o resto passa direto e paga o caminho inteiro. Diferente do hit rate de um cache, essa parcela é propriedade do seu código, não do seu tráfego.',
    intro: {
      what: 'Roda pequenos trechos do seu código em servidores perto do usuário, antes de a requisição chegar nos seus servidores.',
      example: 'Cloudflare Workers ou AWS Lambda@Edge.',
      useWhen:
        'Algumas requisições podem ser respondidas sem os seus servidores principais, como redirecionamentos, checagem de login ou escolha de idioma.',
    },
  },
  writebehind: {
    short: 'Confirma escritas da memória e grava depois',
    why: 'Quem chama vê uma escrita de um milissegundo enquanto o store recebe a mesma carga suavizada. Se ele cair, toda escrita ainda no buffer se perde depois de ter sido confirmada, e essa é a troca que você está fazendo.',
    intro: {
      what: 'Um cache que diz na hora que a escrita foi salva e grava no banco um pouco depois.',
      example:
        'Redis ou Hazelcast usados como buffer de escrita na frente de um banco.',
      useWhen:
        'As escritas chegam mais rápido do que o banco consegue receber, e perder as últimas numa queda é aceitável.',
    },
  },
  loadshedder: {
    short: 'Recusa tráfego por prioridade quando faltam tokens',
    why: 'Tráfego de baixa prioridade precisa deixar uma reserva de tokens intocada, então sob saturação ele é descartado primeiro enquanto o tráfego que importa continua entrando. Degradação como política, não como acidente.',
    intro: {
      what: 'Sob sobrecarga, recusa de propósito as requisições menos importantes pra que as importantes continuem passando.',
      example:
        'O overload manager do Envoy, ou o load shedding por prioridade que a Netflix roda no API gateway dela.',
      useWhen:
        'Sob carga pesada você prefere descartar tráfego de background ou analytics do que requisições de checkout.',
    },
  },

  /* ---- configurações ---- */
  'service-cv': {
    short: 'Se toda requisição custa igual, ou algumas custam muito',
    why: 'Um componente em que toda requisição leva exatamente 20ms se comporta muito diferente de um com média de 20ms e casos isolados de 200ms. Só a irregularidade já forma filas e empurra pra cima as requisições mais lentas, mesmo com a média igual.',
  },
  headroom: {
    short: 'Quantas vezes o tráfego atual isto aguentaria',
    why: 'O teto dividido pelo que está chegando de fato. Acima de 1× está dando conta, abaixo de 1× não está, e o componente com o menor número é o seu bottleneck. É o jeito mais rápido de achar um sem ler gráfico.',
  },
  'read-fraction': {
    short: 'Quanto do tráfego é leitura e não escrita',
    why: 'Decide o quanto uma réplica consegue ajudar. Com 95% de leituras, adicionar réplicas escala quase tudo; com 50%, metade do tráfego continua caindo no único primário, não importa quantas réplicas você adicione.',
  },
  'target-util': {
    short: 'O nível de ocupação que o autoscaler tenta manter',
    why: 'Baixo demais e você paga por capacidade ociosa; alto demais e não sobra folga pra absorver um pico enquanto a capacidade nova sobe. Entre 60 e 70% é o meio-termo de costume, e não é coincidência: passando de 70% o tempo de espera sobe rápido.',
  },
  partitions: {
    short: 'As faixas independentes em que um log é dividido',
    why: 'Um consumer group pega uma mensagem por partição de cada vez, então o número de partições, não o de consumidores, limita a velocidade com que um grupo esvazia. Adicionar consumidores além do número de partições não muda absolutamente nada.',
  },
  'consumer-lag': {
    short: 'Quão atrás do fim do log um grupo está',
    why: 'Cresce enquanto os consumidores de um grupo são mais lentos que os produtores e diminui quando eles alcançam. Um lag que não para de crescer vai acabar passando do limite de retenção, e aí as mensagens se perdem pra aquele grupo.',
  },
  retention: {
    short: 'Até quanto tempo atrás um log guarda as mensagens',
    why: 'Um consumer group que fica mais atrasado que o limite de retenção pula pra frente, e as mensagens puladas somem pra ele. O produtor nem percebe; só o grupo atrasado paga.',
  },
  'cold-start': {
    short: 'O atraso extra quando não há instance aquecida livre',
    why: 'A plataforma precisa provisionar e inicializar uma instance antes mesmo de a sua função rodar. Tempos curtos de manter aquecido e tráfego em picos são a receita pra uma taxa alta de cold start.',
  },
  'dead-letter': {
    short: 'Uma mensagem que falhou em todas as tentativas',
    why: 'Ela fica numa prateleira em vez de sumir, então as falhas continuam contáveis e dá pra reprocessar. Um número de dead letters crescendo significa que algo lá embaixo está quebrado de forma persistente, não só lento.',
  },
  redelivery: {
    short: 'Uma entrega que falhou sendo tentada de novo',
    why: 'Sobe antes das dead letters, então é o seu alerta antecipado. Reentregas também somam carga justamente quando quem está abaixo já está sofrendo, que é a troca do retry em miniatura.',
  },
  'dirty-write': {
    short: 'Uma escrita confirmada mas ainda não salva no store',
    why: 'Cada dirty write é um dado que quem chamou acredita estar seguro. Uma queda do buffer perde todos de uma vez, depois de terem sido confirmados, e é por isso que vale a pena observar essa contagem.',
  },
  'fan-out': {
    short: 'Em quantas entregas uma publicação se transforma',
    why: 'A carga total abaixo é a taxa de publicação multiplicada pelo fan-out. Adicionar um assinante soma em silêncio uma cópia inteira do tráfego, que é o jeito mais fácil de aumentar a carga sem perceber.',
  },
  tokens: {
    short: 'O saldo disponível no balde de um rate limiter',
    why: 'Um token é gasto por requisição admitida e o balde se reabastece na taxa configurada. Um balde vazio é um limiter trabalhando duro: tudo acima da taxa de reposição está sendo recusado.',
  },
  'connection-slot': {
    short: 'Espaço pra uma conexão aberta num gateway',
    why: 'Uma conexão ocupa seu slot durante toda a vida dela, não só enquanto há dados passando. As conexões abertas se estabilizam em taxa de conexão vezes tempo de vida, então o tempo de vida importa tanto quanto o tráfego.',
  },
  'outlier-ejection': {
    short: 'Um proxy deixando de lado um upstream que vive falhando',
    why: 'Depois de falhas consecutivas suficientes o proxy para de chamar o upstream por um tempo e falha rápido. É mais simples que uma taxa de erro por janela de propósito; é assim que o health checking de um sidecar funciona de verdade.',
  },
  'stale-search': {
    short: 'Uma busca respondida a partir do índice antigo',
    why: 'Uma escrita só fica pesquisável depois do refresh, então uma busca dentro dessa janela não a enxerga. A taxa de buscas desatualizadas sobe com o atraso e com o volume de escritas.',
  },
  'range-query': {
    short: 'Uma consulta que varre muitos pontos de uma vez',
    why: 'Custa o trabalho de centenas de appends, então uma pequena parcela de range queries pode dominar um store dimensionado só pra ingestão. Observe a mistura, não só a taxa total.',
  },
  'traversal-depth': {
    short: 'Quantos saltos uma consulta de grafo percorre',
    why: 'Cada salto a mais multiplica as arestas visitadas por uns três. Profundidade 3 custa umas nove vezes a profundidade 1, e é por isso que travessias fundas ficam caras tão rápido.',
  },
  recall: {
    short: 'O quão perto da perfeição a busca precisa chegar',
    why: 'O custo cresce com um dividido por um menos o recall: o último ponto percentual custa mais que tudo antes dele. Abrir mão de um pouco de recall compra muita latência de volta.',
  },
  'edge-share': {
    short: 'A fração de requisições respondida na borda',
    why: 'É propriedade do seu código, não do seu tráfego: aumentar isso é trabalho de engenharia, não sorte. Tudo fora dessa parcela paga a viagem inteira até a origem.',
  },
  'origin-fetch': {
    short: 'Um miss do CDN viajando até os seus servidores',
    why: 'A taxa de origin fetch é a carga que realmente chega em você; offered menos isso é o que o CDN absorveu. Pequenas quedas no hit rate multiplicam esse número rápido.',
  },
  'lock-contention': {
    short: 'Escritas esperando outras escritas terminarem',
    why: 'Um banco protege dados compartilhados com locks, então cada escrita que entra espera as que já estão segurando os locks. A espera cresce com o número de escritores simultâneos, não com o tamanho da frota; adicionar instances acelera as leituras e não faz nada aqui. Quando a espera por lock domina, as correções são menos escritas ou escritas mais rápidas, read replicas, ou fazer sharding dos próprios dados.',
  },
  'prefix-ceiling': {
    short: 'Um limite do blob store por prefixo, não pro store todo',
    why: 'O object storage particiona pelo prefixo da chave, e cada prefixo aguenta só um tanto de requisições por segundo. Um prefixo quente é recusado com um slowdown enquanto o resto do store fica parado, então a correção é espalhar as chaves, não comprar capacidade. Este é o 503 SlowDown do S3.',
  },
  rendition: {
    short: 'Uma qualidade de saída gerada a partir de um arquivo',
    why: 'Um job de encode produz a escada de qualidades inteira: vários arquivos de saída por entrada. O storage atrás da fazenda recebe a taxa de jobs multiplicada pelo tamanho da escada, e é essa amplificação de escrita, não a taxa de upload, que define o tamanho do store.',
  },
  'cpu-budget': {
    short: 'O limite rígido de execução por requisição na borda',
    why: 'Plataformas de borda matam a requisição cujo código passa do orçamento, e o seu tráfego cai na origem do mesmo jeito. Leve lógica mais pesada pra borda e o orçamento começa a comer justamente a parcela que você queria responder lá, então a parcela medida na borda é o número honesto, não a que o seu código promete.',
  },

  /* ---- motivos de falha ---- */
  'no-route': {
    short: 'A requisição não tinha pra onde ir',
    why: 'Um componente tentou passar trabalho adiante mas não havia nada ligado a ele. Normalmente é uma lacuna no diagrama, não um problema de capacidade: confira se o componente tem uma conexão de saída.',
  },
  'depth-limit': {
    short: 'A requisição ficou dando voltas, então foi parada',
    why: 'Uma rede de proteção contra loops. Se os seus componentes estão ligados em círculo, uma requisição viajaria pra sempre, então ela é parada depois de 32 saltos. Um loop com mais de um caminho de volta faz mais chamadas a cada volta, então uma requisição ali também é parada quando chega a 256 chamadas dentro do loop. Ver isso significa que o seu design tem um loop: siga as setas e remova a que volta.',
  },
  throttled: {
    short: 'Recusada por um rate limiter',
    why: 'O limiter estava sem tokens, então a requisição foi recusada na hora em vez de ficar acumulando. Proteção deliberada, não defeito.',
  },
  rejected: {
    short: 'Recusada por um circuit breaker aberto',
    why: 'O breaker já tinha decidido que a dependência não estava saudável, então falhou na hora sem chamá-la. É o breaker fazendo o trabalho dele: a dependência ganha um tempo de sossego pra se recuperar.',
  },
  crashed: {
    short: 'O componente caiu',
    why: 'Algo que você derrubou de propósito, ou uma falha injetada. As requisições em andamento se perdem e as novas falham na hora até ele voltar.',
  },
  partitioned: {
    short: 'A conexão entre dois componentes foi cortada',
    why: 'Os dois componentes estão rodando bem, mas não conseguem se alcançar. Partições de rede são a falha que as pessoas esquecem de planejar, porque nada parece quebrado olhando cada lado sozinho.',
  },
  'packet-loss': {
    short: 'A conexão perde parte das requisições que passam por ela',
    why: 'Os dois componentes estão rodando e a conexão está de pé, mas uma parte do que atravessa nunca chega. Retries escondem bem uma perda pequena, porque cada tentativa tem uma chance nova, mas cada retry é carga extra em quem chama.',
  },
  'conn-refused': {
    short: 'Recusada porque todo connection slot estava ocupado',
    why: 'O gateway estava cheio de conexões vivas, não ocupado com requisições. Mais slots, conexões com vida mais curta ou menos conexões são as alavancas que ajudam.',
  },
  unauthorized: {
    short: 'Recusada pela checagem de autenticação do gateway',
    why: 'A requisição gastou um token do rate limit e depois falhou na autenticação. Uma taxa subindo aqui com o tráfego estável normalmente significa credenciais erradas num client, ou um ataque, e não sobrecarga.',
  },
  'bulkhead-full': {
    short: 'Recusada porque o pool de concorrência estava ocupado',
    why: 'Toda chamada permitida pra dependência já estava em andamento, normalmente porque ela ficou lenta. Essa falha é proteção: a alternativa é enfileirar atrás de um serviço doente.',
  },
  'acquire-timeout': {
    short: 'Esperou demais por um connection slot',
    why: 'As chamadas abaixo ainda seguram todos os slots, então esta requisição nem chegou a começar a sua. Encurtar o trabalho lá embaixo, adicionar slots ou reduzir a pressão de retries pode resolver.',
  },
  deprioritized: {
    short: 'Descartada por um load shedder protegendo a prioridade',
    why: 'O token bucket estava na reserva, então o tráfego de baixa prioridade foi recusado primeiro. Se o tráfego de alta prioridade também está sendo descartado, a própria proteção se esgotou.',
  },
  'region-down': {
    short: 'Perdida durante um failover entre regiões',
    why: 'A região ativa falhou e o tráfego ainda não chegou na próxima. O failover leva tempo, e as requisições que chegam nessa janela não têm pra onde ir. Failover nunca é de graça.',
  },
};
