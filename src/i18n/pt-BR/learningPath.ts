import type { LearningPathOverlay } from '../types';

/**
 * Trilha de aprendizado em português.
 *
 * Os nomes dos exemplos, desafios e incidentes vêm de outros arquivos e
 * continuam em inglês nesta fase. Aqui ficam o título e o resumo de cada
 * trilha e a linha "o que você vai aprender" de cada passo, que precisa
 * continuar sendo uma frase só (learningPath.test.ts).
 */
export const LEARNING_PATH_PT_BR: LearningPathOverlay = {
  tracks: {
    bottlenecks: {
      title: 'Primeiros bottlenecks',
      about: 'Um sistema é tão rápido quanto a parte que enche primeiro.',
    },
    caching: {
      title: 'Caching',
      about: 'Responda a maioria das requisições antes que cheguem na parte lenta.',
    },
    async: {
      title: 'Filas e async',
      about: 'Diga "recebido" agora e faça o trabalho depois.',
    },
    'saying-no': {
      title: 'Dizer não sob carga',
      about: 'Recusar parte do trabalho cedo pode atender mais gente.',
    },
    failures: {
      title: 'Sobrevivendo a falhas',
      about:
        'Máquinas e regiões inteiras morrem. Planeje pro dia em que isso acontecer.',
    },
    data: {
      title: 'Dados em escala',
      about: 'O que fazer quando um banco só não basta.',
    },
    verification: {
      title: 'Checando a corretude',
      about: 'Estar no ar e rápido não basta. Confira o que aconteceu com os dados.',
    },
    'real-systems': {
      title: 'Sistemas reais',
      about: 'Junte tudo e depois desmonte sistemas que você conhece.',
    },
    outages: {
      title: 'Quedas reais',
      about:
        'Seis quedas reais, reconstruídas em miniatura. Veja cada uma e depois corrija.',
    },
  },
  steps: {
    'example:single-server': 'Encontre a parte que enche primeiro.',
    'example:load-balanced':
      'Veja por que mais servidores não ajudam quando dividem o mesmo banco.',
    'challenge:hold-the-line':
      'Encontre a fila onde as requisições esperam e abra espaço nela.',
    'challenge:nothing-looks-busy':
      'Perceba uma parte que está cheia enquanto parece meio ociosa.',

    'example:cache-aside': 'Veja como o banco só sente as leituras que o cache erra.',
    'example:cdn-origin': 'Veja quanto tráfego um cache de borda mantém longe de você.',
    'challenge:keep-it-warm':
      'Dimensione um banco pelos misses do cache, não pela carga inteira.',
    'challenge:not-everyones-problem':
      'Impeça que uma dependência lenta deixe toda requisição lenta.',

    'example:async-workers':
      'Veja um backlog crescer quando os workers ficam pra trás.',
    'challenge:buying-time':
      'Entenda por que uma fila só ganha tempo, e o que resolve a falta de capacidade.',
    'example:event-driven':
      'Leia consumer lag, fan-out e cold starts num mesmo sistema.',
    'example:whatsapp': 'Veja mensagens esperando na fila em vez de falhar.',

    'example:retry-storm': 'Veja retries multiplicando a sobrecarga que os causou.',
    'challenge:five-seconds':
      'Faça um sistema se recuperar quando uma lentidão curta acaba.',
    'example:rate-limited-api':
      'Veja como um limite na porta mantém as respostas rápidas.',
    'challenge:say-no-fast': 'Atenda mais gente recusando parte dela na hora.',

    'example:circuit-breaker':
      'Veja um breaker parar de chamar uma dependência que está falhando.',
    'challenge:lose-a-machine':
      'Espalhe os slots entre máquinas pra que uma queda não vire uma indisponibilidade.',
    'example:multi-region':
      'Meça quanto custa de verdade trocar pra uma região reserva.',
    'challenge:lose-a-region':
      'Dimensione uma região reserva pro dia em que você precisar dela.',
    'example:resilient-delivery':
      'Escolha qual trabalho falha, e pra onde vai o trabalho que falhou.',
    'challenge:saved-then-lost':
      'Encontre salvamentos que somem enquanto a taxa de erro continua limpa.',

    'example:read-replicas':
      'Veja como cópias abrem espaço pra leituras, mas não pra escritas.',
    'challenge:checkout-rush':
      'Resolva uma enxurrada de escritas que cópias extras não conseguem ajudar.',
    'example:sharded-database': 'Veja uma chave popular sobrecarregar um único shard.',
    'challenge:one-hot-key': 'Esfrie um shard quente enquanto a média parece calma.',
    'example:specialised-stores':
      'Veja qual store enche primeiro quando cada um faz um trabalho só.',

    'example:checkout': 'Rode o Can you break it? e veja ele achar uma cobrança dupla.',
    'challenge:charged-twice':
      'Entenda por que um retry depois de um timeout pode cobrar um cartão duas vezes.',
    'challenge:lost-on-the-way-back':
      'Deixe um retry seguro quando só a resposta se perdeu.',
    'challenge:sent-twice': 'Pegue uma requisição que a rede entregou duas vezes.',
    'challenge:saved-then-gone':
      'Entenda o que "salvo" significa quando um store responde antes do disco.',
    'challenge:read-your-own-write':
      'Devolva às pessoas o que elas escreveram, mesmo com cópias atrasadas.',

    'example:autoscaling-service':
      'Veja por que servidores novos chegam depois de serem necessários.',
    'example:full-stack':
      'Encontre a primeira parte a quebrar quando todas as camadas rodam juntas.',
    'challenge:loud-and-quiet':
      'Corrija um caminho lento e um backlog silencioso ao mesmo tempo.',
    'example:discord': 'Veja as conexões, e não as requisições, acabarem primeiro.',
    'example:uber': 'Veja um stream ficar pra trás sem nenhum erro que o usuário veja.',
    'example:netflix':
      'Entenda por que o streaming quase não toca a nuvem, e o que quebra de fato.',
    'example:spotify':
      'Veja um job em lote fazer as requisições mais lentas subirem e descerem.',
    'example:twitter':
      'Veja um post de uma celebridade virar uma enxurrada de escritas.',
    'example:stripe':
      'Entenda por que um sistema de pagamento recusa trabalho em vez de cobrar duas vezes.',

    'incident:incident-s3-2017':
      'Veja uma status page cair junto com aquilo que ela monitora.',
    'incident:incident-cloudflare-2019':
      'Libere uma mudança em etapas, pra que uma ruim atinja só uma parte.',
    'incident:incident-aws-2021':
      'Veja retries que nunca recuam manterem uma rede fora do ar.',
    'incident:incident-coinbase-2021':
      'Veja o que um banco dimensionado pros misses faz quando o cache esvazia.',
    'incident:incident-discord-2023':
      'Escolha qual trabalho ganha espaço quando não há espaço pra todos.',
    'incident:incident-coinbase-2026':
      'Faça um failover acontecer sem ninguém lá pra apertar o botão.',
  },
};
