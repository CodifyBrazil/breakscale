import type { IncidentOverlay } from '../types';

/**
 * Os incidentes reais em português.
 *
 * O título da fonte fica em inglês, porque é o nome do artigo publicado que o
 * link abre. Uma linha por parágrafo da história e por legenda, na mesma ordem
 * do original; os horários das legendas vêm do inglês. Todo número do texto
 * em inglês precisa aparecer aqui também (i18n.test.ts confere).
 */
export const INCIDENTS_PT_BR: Readonly<Record<string, IncidentOverlay>> = {
  'incident-s3-2017': {
    name: 'O S3 cai em uma região',
    date: '28 de fevereiro de 2017',
    tagline: 'Um comando digitado errado tira o storage do ar',
    story: [
      'Um engenheiro rodou um comando de um playbook padrão pra remover alguns servidores usados pelo processo de cobrança do S3.',
      'Um parâmetro foi digitado errado, e muito mais servidores foram removidos, incluindo alguns dos quais dois sistemas centrais do S3 dependiam.',
      'Os dois precisaram reiniciar por completo, e o S3 na região não conseguiu atender requisições até eles voltarem.',
      'O reinício demorou mais do que o esperado, em parte porque esses sistemas não eram reiniciados por completo nas regiões maiores havia anos.',
      'Os serviços construídos sobre o S3 também falharam, e a AWS não conseguiu atualizar a própria status page, porque o console dela dependia do S3.',
      'A AWS mudou a ferramenta pra remover capacidade mais devagar e nunca abaixo de um mínimo seguro, e passou a rodar o console de status em várias regiões.',
    ],
    simNote: 'A queda real durou horas. Aqui o S3 fica fora do ar de 20s a 50s.',
    captions: [
      'Um dia normal. Os apps e o console de status guardam os dados no S3.',
      'O comando digitado errado remove os servidores que o S3 precisa, e o S3 para de responder.',
      'Tudo que guarda dados aqui falha, inclusive a status page.',
      'O S3 voltou. Na queda real, o reinício levou horas.',
    ],
    brief: {
      name: 'Mantenha a status page no ar',
      brief:
        'Aos 20s, o S3 nesta região cai por 30 segundos. Os apps que guardam dados lá vão falhar, e isso não é seu pra corrigir. A status page é como todo mundo descobre o que está errado, então ela precisa continuar funcionando. Perca no máximo 15 em cada 100 atualizações de status, e mantenha as mais lentas, 1 em cada 100, em até 500ms.',
      hints: [
        'Um S3 maior não ajuda quando o S3 é a parte que caiu.',
        'O console de status só conhece um lugar pra guardar os dados. Enquanto esse lugar está fora, pra onde mais ele poderia ir?',
        'Procure um componente que manda as requisições pra outra região quando a primeira para de responder.',
      ],
      lesson:
        'O console de status falhou pelo mesmo motivo que todo o resto: ele dependia da coisa que estava quebrada. Uma segunda região só ajuda se algo trocar pra ela, e a troca leva alguns segundos, que é de onde vieram as atualizações perdidas. A AWS fez a mesma mudança depois da queda real e passou a rodar o console de status em várias regiões.',
    },
  },
  'incident-cloudflare-2019': {
    name: 'Uma regra de firewall derruba a borda',
    date: '2 de julho de 2019',
    tagline: 'Uma regra ruim chega a todos os servidores em segundos',
    story: [
      'A Cloudflare publicou uma regra nova de firewall num modo feito só pra observar o tráfego, mas a regra rodava mesmo assim em toda requisição.',
      'A expressão regular dela podia fazer backtracking enorme, e consumiu os processadores de todos os núcleos que atendiam tráfego web, no mundo inteiro, em segundos.',
      'Os visitantes de todos os sites da Cloudflare receberam erros 502, e os clientes não conseguiam acessar o Dashboard nem a API, porque eles também passam pela borda.',
      'Os engenheiros desligaram o firewall em todo lugar, e o tráfego voltou ao normal dois minutos depois, 27 minutos após o início da queda.',
      'A Cloudflare restaurou uma proteção de processador que uma refatoração tinha removido e passou a liberar mudanças de regras em etapas.',
    ],
    simNote:
      'A queda real durou 27 minutos. Aqui a regra roda de 20s a 45s, e o quanto ela deixa cada requisição mais lenta é um número escolhido pro modelo.',
    captions: [
      'Um dia normal. Toda requisição, inclusive a do dashboard, passa pelos servidores de borda.',
      'A regra nova chega a todos os servidores de borda de uma vez. Neste modelo cada requisição passa a levar 50 vezes mais.',
      'Os servidores de borda estão cheios. Visitantes e usuários do dashboard recebem erros.',
      'O firewall é desligado em todo lugar. A borda vai atendendo a fila que se formou.',
      'De volta ao normal.',
    ],
    brief: {
      name: 'Libere em etapas',
      brief:
        'Aos 20s, a regra ruim chega aos Edge servers e deixa cada requisição ali 50 vezes mais lenta até os 45s. A correção da Cloudflare foi liberar as regras em etapas, pra que uma ruim chegue primeiro só a uma parte da rede. Aqui a regra cai só no grupo chamado Edge servers, seja lá o que mais você adicionar. Perca no máximo 2 em cada 100 requisições, e mantenha as mais lentas, 1 em cada 100, em até 400ms. Você pode adicionar até 24 slots.',
      hints: [
        'Agora toda requisição passa pelo único grupo em que a regra cai.',
        'O roteador de tráfego consegue espalhar as requisições por mais de um grupo de servidores.',
        'Olhe os Edge servers. E se eles fossem só a primeira etapa, e o resto da borda ainda não tivesse a regra?',
      ],
      lesson:
        'Com a borda dividida em grupos, a regra ruim só chegou ao primeiro, e o roteador de tráfego mandou as requisições pros grupos que ainda tinham espaço. Isso é uma liberação em etapas: uma mudança vai primeiro pra uma parte pequena, pra que uma ruim prejudique algumas requisições em vez de todas. Quanto menor a primeira etapa, menos ela consegue quebrar.',
    },
  },
  'incident-aws-2021': {
    name: 'Retries mantêm uma rede fora do ar',
    date: '7 de dezembro de 2021',
    tagline: 'Clients que não recuaram',
    story: [
      'Uma tarefa automática que adiciona capacidade disparou uma onda de conexões dentro da rede da AWS.',
      'Os dispositivos que ligam a rede interna da AWS à rede principal ficaram sobrecarregados, e as chamadas por eles ficaram lentas e falharam.',
      'Os clients responderam com ainda mais tentativas de conexão e retries, o que manteve os dispositivos congestionados por horas.',
      'Um bug latente fez com que esses clients não recuassem do jeito que tinham sido projetados pra recuar.',
      'A AWS desligou a tarefa de escala e se comprometeu a corrigir os clients pra que recuem direito.',
    ],
    simNote:
      'No evento real o gatilho foi uma onda de atividade de conexões. Aqui são os dispositivos caindo pra metade da velocidade de 15s a 20s, e os números são do modelo.',
    captions: [
      'Um dia normal. Os serviços chamam pelos dispositivos de rede, e tentam de novo duas vezes quando uma chamada passa de 250ms.',
      'Uma onda deixa os dispositivos na metade da velocidade. As chamadas começam a demorar demais, e cada uma é tentada de novo.',
      'Os dispositivos voltaram à velocidade normal, mas agora toda chamada chega três vezes.',
      'Ainda fora do ar. O gatilho já passou, e só os retries mantêm os dispositivos cheios.',
    ],
    brief: {
      name: 'Faça voltar',
      brief:
        'Aos 15s, os dispositivos de rede caem pra metade da velocidade por 5 segundos. As chamadas vão falhar enquanto eles estão lentos, e tudo bem. Da última vez, tudo continuou fora do ar muito depois de os dispositivos se recuperarem. Garanta que volte: a partir de 30 segundos, perca no máximo 1 em cada 100 requisições, e mantenha as mais lentas, 1 em cada 100, em até 250ms. Você não pode adicionar slots, e as filas continuam do tamanho que estão.',
      hints: [
        'Os dispositivos voltam à velocidade normal aos 20s. Observe o que os serviços que fazem as chamadas fazem depois disso.',
        'Compare quantas requisições por segundo os clients mandam com quantas chegam aos dispositivos.',
        'Olhe o que os serviços que fazem as chamadas fazem quando uma chamada demora demais.',
      ],
      lesson:
        'Cada chamada lenta foi tentada três vezes, então a carga nos dispositivos triplicou no momento em que eles ficaram lentos, e continuou assim depois que se recuperaram. Fazer menos retries, ou esperar mais do que uma resposta lenta leva, deixa os dispositivos alcançarem. A correção real foi a mesma ideia: clients que recuam direito, pra que os retries diminuam em vez de se acumular.',
    },
  },
  'incident-coinbase-2026': {
    name: 'Uma exchange perde a única zona',
    date: '7 de maio de 2026',
    tagline: 'Nenhum jeito automático de fazer failover',
    story: [
      'Várias unidades de resfriamento falharam ao mesmo tempo num data hall da AWS, e os servidores ali desligaram pra se proteger.',
      'O matching engine da Coinbase rodava como um cluster de cinco nós mantido junto nessa única zona, de propósito, porque os nós não podiam pagar o atraso de conversar entre zonas.',
      'Quase todo o trading parou. Depois três dos cinco nós caíram, e o cluster perdeu o quórum, então os dois que sobraram não conseguiram continuar.',
      'Não havia um jeito automatizado de fazer failover pra outra zona, e reiniciar exigiu uma mudança de código emergencial, porque o engine assumia ao iniciar que encontraria todos os cinco nós.',
      'Os mercados reabriram em etapas, primeiro só pra cancelar ordens, e o trading completo voltou às 3:49 AM.',
      'A Coinbase está melhorando os warm standbys em outras zonas e vai fazer exercícios de failover em produção regularmente.',
    ],
    simNote:
      'Aqui os cinco nós são uma caixa só, e perder o quórum aparece como ela parando aos 20s. O trading ficou parado das 7:48 PM às 3:49 AM. Um problema separado no Kafka que bloqueou cotações ficou de fora.',
    captions: [
      'Um dia normal. Toda ordem vai pra um único matching engine, numa única zona.',
      'O prédio perde o resfriamento, e o engine para.',
      'Toda ordem falha. Nada manda elas pra outro lugar.',
      'O modelo traz o engine de volta. O real levou horas.',
    ],
    brief: {
      name: 'Failover sozinho',
      brief:
        'Aos 20s, a zona com o matching engine apaga, e desta vez continua apagada. Mantenha o trading funcionando sem ninguém intervir. Perca no máximo 15 em cada 100 ordens, e mantenha as mais lentas, 1 em cada 100, em até 300ms. Você pode adicionar até 20 slots.',
      hints: [
        'Um engine maior, ou mais cópias dele, não ajuda quando a zona inteira em que ele roda está apagada.',
        'Procure o componente que manda as requisições pra outra região quando a primeira para de responder. Uma zona funciona do mesmo jeito aqui.',
        'Quando a troca acontece, a reserva recebe todas as ordens que o engine estava recebendo. Ela é grande o bastante pra isso?',
      ],
      lesson:
        'As ordens chegaram à reserva porque algo trocou pra ela sozinho, e ela deu conta porque era tão grande quanto o engine que substituiu. Uma reserva pequena demais, ou que alguém precisa ligar na mão, falha justo quando é necessária. As ordens perdidas foram os poucos segundos que a troca leva. O único jeito de saber se um failover funciona é causar a falha e observar, que é o que esta checagem fez, e o que a Coinbase agora planeja fazer em produção regularmente.',
    },
  },
  'incident-discord-2023': {
    name: 'Digitação atropela o login',
    date: '6 de novembro de 2023',
    tagline: 'Pouco espaço, e nada escolheu quem ficava com ele',
    story: [
      'O Discord guardava informações das sessões dos usuários num único cluster de banco, usado pra fazer login.',
      'Durante um upgrade de rotina, uma zona desse cluster foi tirada do ar, enquanto um nó em outra zona estava com um disco falhando.',
      'O cluster era pequeno demais pra aguentar. A disponibilidade do Discord caiu pra uns 25%, e as pessoas não conseguiam logar, conectar nem mandar mensagens.',
      'Os logins que falhavam eram refeitos, e os retries jogavam mais carga no cluster.',
      'Treze minutos depois, os engenheiros desligaram os eventos de digitação e as marcações de leitura pra tirar carga do cluster, e cerca de metade dos usuários conseguiu voltar.',
      'O cluster se recuperou às 11:43 AM, uns 50 minutos depois do início. O Discord então dobrou o tamanho dele e reconstruiu o nó com o disco ruim.',
    ],
    simNote:
      'A queda real durou uns 50 minutos. Aqui um dos três nós do store fica fora de 20s a 45s, e o disco falhando ficou de fora.',
    captions: [
      'Um dia normal. Logins e eventos de digitação passam pelo auth até o session store.',
      'Um dos três nós do store sai do ar. Os dois que sobram não bastam.',
      'Os logins falham quase tanto quanto os eventos de digitação. Nada decide o que importa mais.',
      'O nó voltou, e o store vai atendendo a fila.',
    ],
    brief: {
      name: 'Escolha quem fica com o espaço',
      brief:
        'Aos 20s, um dos três nós do session store sai do ar até os 45s. Não dá tempo de aumentar o store no meio de uma queda, então você não pode adicionar slots. Fazer login é o que importa. Perca no máximo 5 em cada 100 logins, e mantenha os mais lentos, 1 em cada 100, em até 500ms. Os eventos de digitação podem esperar.',
      hints: [
        'Aumentar o store não é uma opção hoje. Olhe o que está pedindo trabalho pra ele.',
        'Logins e eventos de digitação dividem o serviço de auth e o store. Sem qual deles as pessoas conseguiriam viver por um tempo?',
        'Procure um componente que recusa tráfego antes de ele chegar ao auth, e coloque só no caminho da digitação.',
      ],
      lesson:
        'Com os eventos de digitação segurados, o store voltou a ter espaço pros logins. Quando não tem capacidade pra tudo, escolher quem fica com ela faz parte do design, e não escolher nada significa tudo falhar junto. Um limiter na frente de todo mundo falha aqui, porque ele recusa logins tão facilmente quanto digitação. O Discord fez o mesmo na queda real: desligar os eventos de digitação e as marcações de leitura trouxe cerca de metade dos usuários de volta, e o cluster foi dobrado depois.',
    },
  },
  'incident-coinbase-2021': {
    name: 'Um reboot do cache afoga o banco',
    date: '29 de janeiro de 2021',
    tagline: 'Dimensionado pros misses, não pra tudo',
    story: [
      'A Coinbase guardava as cotações que usa pra conversão de moedas no Redis, e lia por meio do Memcached.',
      'Um nó do Memcached reiniciou, e por um momento muitas leituras erraram o cache e caíram no Redis.',
      'Atendê-las exigiu umas 50 vezes mais conexões no Redis. O Redis chegou ao máximo de CPU e parou de responder dentro do timeout de 1 segundo, e cerca de 90% das requisições de preço falharam.',
      'Os timeouts impediram o Memcached de se repreencher, então a carga no Redis nunca diminuiu. Por umas cinco horas, comprar, vender e negociar no app funcionou só às vezes.',
      'A Coinbase subiu um cluster Redis novo e bem maior e apontou um deploy novo pra ele.',
      'O postmortem diz que o cluster antigo estava subdimensionado e não usava réplicas só de leitura, e a Coinbase está avaliando ler de réplicas de forma mais ampla.',
    ],
    simNote:
      'A queda real durou umas cinco horas, porque o cache não conseguia se repreencher. O cache deste modelo não consegue ficar frio, então aqui o Memcached fica inacessível de 20s a 30s, e tudo se recupera quando ele volta. O price lookup só usa a ligação com o Redis enquanto o Memcached está inacessível.',
    captions: [
      'Um dia normal. As leituras vão pro Memcached, e só as poucas que ele erra chegam ao Redis.',
      'Um nó do Memcached reinicia. Toda leitura agora cai no Redis.',
      'O Redis não dá conta. As leituras se acumulam nos servidores do app, que começam a recusar as novas.',
      'O Memcached voltou aqui, e o Redis vai atendendo a fila. Na queda real o cache não conseguiu se repreencher, e durou horas.',
    ],
    brief: {
      name: 'Pronto pra um cache vazio',
      brief:
        'Aos 20s, um nó do Memcached reinicia, e por 10 segundos toda leitura vai direto pro Redis. Mantenha o app funcionando durante isso. Perca no máximo 2 em cada 100 leituras, e mantenha as mais lentas, 1 em cada 100, em até 300ms. Você pode adicionar até 16 slots.',
      hints: [
        'Um hit rate melhor não ajuda enquanto o Memcached está inacessível.',
        'Compare quantas leituras por segundo chegam ao Redis enquanto o Memcached está fora com quantas o Redis consegue responder.',
        'Olhe o Redis. Quantas leituras ele consegue atender ao mesmo tempo, e cópias dele poderiam dividi-las?',
      ],
      lesson:
        'O Redis tinha espaço pras leituras que o Memcached errava, não pra todas. Quando o cache sumiu, a carga inteira caiu nele de uma vez. Um Redis maior, ou cópias que dividem as leituras, dá espaço pro momento em que o cache não está lá. A Coinbase substituiu o cluster por um bem maior e está avaliando ler das réplicas. Na queda real os timeouts também impediram o cache de se repreencher, e é por isso que durou horas, e este modelo não mostra essa parte.',
    },
  },
};
