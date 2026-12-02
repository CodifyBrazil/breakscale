import type { ChallengeOverlay } from '../types';

/**
 * Desafios em português: nome, enunciado, dicas e lição.
 *
 * Metas, cargas, falhas e orçamento continuam vindo de src/sim/challenges.ts;
 * aqui só ficam as palavras. Todo número do enunciado em inglês precisa
 * aparecer aqui também (i18n.test.ts confere), porque o enunciado promete o
 * que a checagem mede. Nomes de componentes e termos técnicos ficam como
 * aparecem na tela.
 */
export const CHALLENGES_PT_BR: Readonly<Record<string, ChallengeOverlay>> = {
  'hold-the-line': {
    name: 'Segure a fila',
    brief:
      'Seu servidor e o banco dele recebem 200 requisições por segundo, e o site parece lento. O time prometeu que as requisições mais lentas, 1 em cada 100, voltam em até 200ms. Essa medida se chama p99. Também prometeram que no máximo 1 em cada 100 requisições se perde. Agora as mais lentas levam bem mais de um terço de segundo. Descubra o que está segurando elas.',
    hints: [
      'Lento normalmente significa esperando. Rode e descubra onde as requisições estão paradas na fila.',
      'O API server quase não está trabalhando. A maioria dos slots dele está esperando uma resposta de outro lugar. Um slot é uma requisição que uma parte consegue atender ao mesmo tempo.',
      'Olhe o banco. Quantas requisições ele atende ao mesmo tempo? Quanto tempo leva cada uma?',
    ],
    lesson:
      'O banco não era lento: cada consulta levava 30ms, por mais ocupado que ele estivesse. Ele só conseguia atender 6 ao mesmo tempo, umas 200 por segundo, e estavam chegando 200 por segundo, então as requisições esperavam na fila. Quando um sistema está lento, ache a fila primeiro, porque a parte com fila é a parte a corrigir.',
  },
  'keep-it-warm': {
    name: 'Mantenha o cache quente',
    brief:
      'Um cache fica na frente do banco. Ele responde 85 de cada 100 leituras, então essas nunca chegam ao banco. Essa parcela se chama hit rate. O tráfego cresceu para 1.600 por segundo. Agora as requisições estão lentas, e umas 7 em cada 100 se perdem. Você só pode adicionar 2 slots, então o banco só pode crescer um pouco. Mantenha as requisições mais lentas, 1 em cada 100, em até 200ms, e perca no máximo 1 em cada 100.',
    hints: [
      'O cache não é a parte que está cheia. Olhe o que está atrás dele.',
      'Calcule quantas das 1.600 por segundo passam pelo cache. Compare com o que o banco aguenta.',
      'Olhe o hit rate do cache. Quão alto ele precisa ser pra que o que passa caiba no banco?',
    ],
    lesson:
      'O banco só vê as leituras que o cache erra, então ele é dimensionado pelos misses, não pelo tráfego. Ir de 85 para 95 hits em 100 corta os misses de 240 por segundo para 80, e este banco aguenta umas 133. O porém é que agora o banco depende do cache: se o cache reiniciar vazio, a carga inteira cai num banco dimensionado para os misses.',
  },
  'nothing-looks-busy': {
    name: 'Nada parece ocupado',
    brief:
      'Com 250 requisições por segundo, o API server fica recusando requisições. Mesmo assim ele marca menos da metade de ocupação, e o banco também está mais ou menos pela metade. Cada consulta ao banco leva 30ms. Mantenha as requisições mais lentas, 1 em cada 100, em até 200ms, e perca no máximo 1 em cada 100.',
    hints: [
      'Comece por onde as requisições estão sendo recusadas, diga o que disser o número de ocupação.',
      'A ocupação só conta o trabalho que a parte faz ela mesma. Um slot pode estar tomado sem fazer trabalho nenhum.',
      'Olhe o API server. Por quanto tempo ele segura um slot pra cada requisição? Quantos slots 250 por segundo precisam ao mesmo tempo?',
    ],
    lesson:
      'O API server segurava cada slot até o banco responder, uns 55ms, embora só 25ms disso fossem trabalho dele. Os slots que você precisa ao mesmo tempo são as chegadas vezes o tempo que cada uma fica segurada: 250 por segundo por 55ms dá umas 14, todos os slots que ele tinha. O número de ocupação só contava o trabalho dele, então quando uma parte espera algo mais lento, dê slots pra espera também.',
  },
  'five-seconds': {
    name: 'Cinco segundos',
    brief:
      'Esta API e o banco dela vão bem com 80 requisições por segundo. Dez segundos depois do início, o banco tem cinco segundos ruins, e toda consulta leva o dobro do tempo. Algumas requisições vão falhar enquanto ele está lento, e tudo bem. Mas da última vez, o site continuou fora do ar muito depois de o banco voltar ao normal. Garanta que ele volte. A partir de 25 segundos, perca no máximo 1 em cada 100 requisições, e mantenha as mais lentas, 1 em cada 100, em até 250ms. Você não pode adicionar slots.',
    hints: [
      'O banco volta à velocidade normal depois de cinco segundos. Observe o que o resto do sistema faz depois disso.',
      'Quando as coisas dão errado, compare quantas requisições por segundo o client manda com quantas são pedidas ao banco.',
      'Olhe o que a API faz quando uma chamada ao banco demora demais. O que acontece com a carga no banco quando toda chamada volta atrasada?',
    ],
    lesson:
      'A lentidão começou tudo, e os retries mantiveram: quando as consultas passaram a demorar mais do que a API esperava, cada requisição virou três. Isso manteve o banco sobrecarregado muito depois de ele se recuperar, o que se chama falha metaestável, um sistema que continua quebrado depois que a causa já foi embora. A correção é parar de multiplicar a carga: fazer menos retries, esperar mais do que uma resposta lenta leva, ou recusar trabalho cedo com uma fila curta.',
  },
  'not-everyones-problem': {
    name: 'Não é problema de todo mundo',
    brief:
      'A maioria das páginas aqui vem direto do cache e nunca toca o banco. Nesta execução, o banco tem dez segundos ruins, e toda consulta leva três vezes mais. Da última vez, isso deixou o site inteiro lento e recusou muitas requisições, inclusive páginas em cache. As requisições que precisam do banco podem falhar enquanto ele está lento, mas o resto não. Perca no máximo 2 em cada 100 no total, e mantenha as mais lentas, 1 em cada 100, em até 300ms. Você não pode adicionar slots.',
    hints: [
      'A maioria das requisições nunca chega ao banco, mas elas falham também. Observe pelo que elas estão esperando enquanto ele está lento.',
      'Observe os slots da API durante os dez segundos lentos. O que cada um está fazendo?',
      'Olhe o caminho do cache até o banco. Quantas requisições podem estar esperando lá embaixo ao mesmo tempo? Quantos slots da API isso prende?',
    ],
    lesson:
      'Um slot da API esperando uma chamada lenta não consegue fazer mais nada, então um banco lento se espalhou pra todas as requisições, até as que nunca o tocaram. Limitar quantas chamadas podem esperar pelo banco deixou os outros slots livres pras páginas em cache, e as chamadas extras falharam rápido em vez de se acumular. Dê a cada coisa da qual você depende uma fatia fixa dos seus slots, pra que, quando uma ficar lenta, só sofram as requisições que precisam dela.',
  },
  'say-no-fast': {
    name: 'Diga não rápido',
    brief:
      'O tráfego cresceu para 300 requisições por segundo, e quase ninguém recebe resposta. Os usuários esperam dois segundos e desistem. Não tem dinheiro pra mais servidores. Atenda o máximo de pessoas que conseguir, rápido. Mantenha as mais lentas, 1 em cada 100, em até 200ms, e recuse no máximo 3 em cada 10.',
    hints: [
      'Todos os slots da API estão ocupados o tempo todo, mas quase nada dá certo. Siga uma requisição desde a chegada até ser atendida.',
      'Observe a fila da API, as requisições esperando um slot. Quanto tempo espera a última da fila? Quanto tempo o usuário vai esperar?',
      'Olhe o rate limiter na frente. Quantas requisições por segundo a API consegue terminar de fato? Quantas o limiter deixa entrar?',
    ],
    lesson:
      'Passando do limite, um servidor só faz as pessoas esperarem mais, e a fila funda deixou essa espera crescer até toda resposta chegar depois que o usuário já tinha ido embora. Recusar o que ele não conseguia atender, na hora e na porta, manteve a fila curta o bastante pra todo o resto ser respondido a tempo. Um limite só ajuda se ficar abaixo do que o sistema realmente consegue terminar, e é por isso que um limite pensado pra um dia maior não fez nada.',
  },
  'buying-time': {
    name: 'Ganhando tempo',
    brief:
      'Os uploads recebem um "recebido" rápido na hora, e o trabalho de verdade acontece depois, em segundo plano. Agora eles chegam a 300 por segundo. Nos primeiros segundos tudo parece bem, depois os uploads começam a ser recusados. Recuse no máximo 1 em cada 100, e não deixe nenhum upload aceito falhar depois. Mantenha as respostas mais lentas, 1 em cada 100, em até 100ms. Você tem 10 slots extras pra gastar.',
    hints: [
      'Nada falha no começo. Observe qual número não para de subir antes do primeiro erro.',
      'Compare a velocidade com que os uploads entram na fila com a velocidade com que saem.',
      'Olhe os workers. Quantos jobs por segundo eles conseguem terminar? O que cada um está esperando?',
    ],
    lesson:
      'Uma fila não resolve falta de capacidade; ela só adia o problema. Aqui chegavam 100 jobs por segundo a mais do que os workers conseguiam terminar, então a fila de 1.000 encheu em uns dez segundos e começou a recusar uploads. O tamanho da fila decide por quanto tempo você pode estar errado, mas são os workers que decidem se você está, então observe a profundidade da fila, não só os erros.',
  },
  'lose-a-machine': {
    name: 'Sobreviva a uma máquina morta',
    brief:
      'Seu banco roda numa máquina grande, e com 220 requisições por segundo ele dá conta tranquilo. Mas máquinas falham. Esta vai morrer aos 25 segundos e ficar fora por 20 segundos enquanto é substituída. Durante tudo isso, perca no máximo 1 em cada 100 requisições, e mantenha as mais lentas, 1 em cada 100, em até 300ms. Você pode adicionar até 6 slots.',
    hints: [
      'Rode e observe a marca dos 25 segundos. Qual parte derruba tudo junto com ela?',
      'Uma cópia maior da mesma máquina continua parando quando aquela máquina para.',
      'Olhe o banco. Se uma das máquinas dele morresse, as que sobram teriam espaço pra 220 por segundo?',
    ],
    lesson:
      'Uma máquina está a uma falha de zero, por maior que seja. Espalhe os mesmos slots por várias máquinas, e perder uma custa só uma parte do seu espaço, desde que as que sobram aguentem a carga inteira. Isso se chama dimensionamento N+1: planeje perder a sua maior máquina, e é por isso que duas metades não bastam.',
  },
  'lose-a-region': {
    name: 'Perca uma região',
    brief:
      'Você atende a partir dos EUA, com a Europa de reserva. A Europa é mantida pequena pra economizar. Aos 25 segundos a região dos EUA apaga e continua apagada. O router leva 5 segundos pra perceber e trocar, e nada passa enquanto isso, então alguma perda é esperada. Ao longo do minuto, perca no máximo 10 em cada 100 requisições, e mantenha as mais lentas, 1 em cada 100, em até 250ms. Você pode adicionar até 12 slots.',
    hints: [
      'Observe o que a Europa faz nos segundos depois da troca.',
      'Deixar os EUA maiores não ajuda depois que os EUA saíram do ar.',
      'Olhe a API e o banco da Europa. Cada um deles aguentaria sozinho as 250 por segundo?',
    ],
    lesson:
      'Uma região reserva só vale a carga que ela aguenta no dia em que você precisa dela. Mantenha pequena pra economizar, e uma queda vira duas: a primeira região falha, depois a reserva cai com um tráfego pro qual nunca foi dimensionada. Dimensione a reserva pra carga inteira, e lembre que a troca em si ainda custa segundos que nenhum espaço extra compra de volta.',
  },
  'checkout-rush': {
    name: 'Corrida no checkout',
    brief:
      'No mês passado as páginas estavam lentas, então o time adicionou uma quarta cópia de leitura do banco, chamada réplica. Agora tem uma promoção rolando, e 4 em cada 10 requisições são pedidos, ou seja, escritas. Com 500 por segundo, o checkout está se arrastando enquanto as cópias ficam meio ociosas. Mantenha as mais lentas, 1 em cada 100, em até 250ms, e perca no máximo 1 em cada 100. Você não pode adicionar nem um slot.',
    hints: [
      'Tem algo cheio aqui e algo ocioso. Ache os dois.',
      'Selecione o replica set. A primeira máquina é o primário e as outras são cópias. Compare o quanto estão ocupadas.',
      'Olhe o replica set. Pra onde vai toda escrita? Quanto te custa uma cópia que as leituras não precisam?',
    ],
    lesson:
      'Cópias de leitura só abrem espaço pra leituras, porque toda escrita continua caindo no único primário. A correção foi parar de pagar por uma cópia que as leituras não precisavam e colocar esses slots em máquinas maiores, o que aumentou o que o primário aguentava. Quando as escritas passam do que um primário aguenta, o próximo passo é dividir os dados entre vários primários, o que se chama sharding, e não adicionar mais cópias.',
  },
  'one-hot-key': {
    name: 'Uma chave quente',
    brief:
      'Uma celebridade acabou de postar, e metade de todas as leituras agora é desse post. O store está dividido em quatro, em partes chamadas shards. O painel diz que ele está mais ou menos pela metade, mas 1 em cada 5 requisições está falhando. Perca no máximo 1 em cada 100, e mantenha as mais lentas, 1 em cada 100, em até 150ms. Você tem 8 slots extras.',
    hints: [
      'O store diz que está mais ou menos pela metade. Olhe as quatro partes uma por uma, não a média.',
      'Um shard está recebendo muito mais do que a parte dele. Você não pode mudar qual post as pessoas querem ler.',
      'Aumentar todos os shards custa quatro slots pra cada um que você adiciona. Olhe a ligação da API até o store. Quanto desse tráfego o store realmente precisa ver?',
    ],
    lesson:
      'O sharding divide os dados, mas não consegue dividir uma única chave, então toda leitura daquele post caiu no mesmo shard. Um cache na frente do store respondeu a maioria dessas leituras antes de chegarem nele, o que trouxe o shard quente pra baixo do limite por poucos slots. Quando um store está dividido, observe cada parte separadamente, porque a média pode parecer calma enquanto uma parte está caindo.',
  },
  'saved-then-lost': {
    name: 'Salvo, depois perdido',
    brief:
      'Todo salvamento vai pra um cache write-behind. Ele diz "salvo" em mais ou menos um milissegundo e grava no banco um instante depois. Aos 20 segundos, o banco cai pra um quarto da velocidade por 10 segundos. Ninguém vê erro, mas algumas centenas de salvamentos nunca chegam ao banco. Não perca nenhum. Mantenha também as respostas mais lentas, 1 em cada 100, em até 150ms, e perca no máximo 1 em cada 100 requisições. Não tem orçamento pra máquinas novas.',
    hints: [
      'O painel está verde, então pare de olhar o client. Siga um salvamento até o banco.',
      'Durante a lentidão, o banco não dá conta dos salvamentos mandados pra ele. Olhe o que ele faz com os que não têm espaço.',
      'Tirar o cache write-behind faz todo salvamento esperar um banco lento. Olhe o banco. Um salvamento mandado depois precisa de resposta rápida, ou só precisa chegar lá?',
    ],
    lesson:
      'Um cache write-behind diz "salvo" antes de o dado estar seguro, então tudo que dá errado depois disso é silencioso, e a taxa de erro continua limpa enquanto dados somem. Ninguém estava esperando essas escritas, então a correção foi deixar elas esperarem o banco em vez de serem recusadas quando a fila dele encheu. Sempre que você diz sim antes do trabalho estar feito, o trabalho por trás precisa do seu próprio espaço pra esperar e do seu próprio alarme.',
  },
  'loud-and-quiet': {
    name: 'Barulhento e silencioso',
    brief:
      'Noite de lançamento: 1.000 requisições por segundo, e 60 de cada 100 das requisições que chegam ao store são sobre um produto. As páginas estão lentas. Nos bastidores, a fila de jobs chega a milhares no final. Mantenha as mais lentas, 1 em cada 100, em até 200ms, e perca no máximo 1 em cada 100. Tenha também 100 jobs ou menos esperando na fila no fim da checagem. Você tem 6 slots extras.',
    hints: [
      'Tem dois problemas aqui, e só um deles aparece como páginas lentas.',
      'Um shard do store está fazendo a maior parte do trabalho. Separadamente, conte quantos jobs chegam na fila por segundo e quantos os workers terminam.',
      'Seis slots não resolvem nenhum dos problemas do jeito caro. Olhe o store e os workers. Qual a menor mudança que deixa cada um abaixo da carga que realmente recebe?',
    ],
    lesson:
      'Um sistema pode falhar de forma barulhenta e silenciosa ao mesmo tempo: o shard quente deixou as páginas lentas, enquanto os workers ficavam um pouco mais pra trás a cada segundo e a fila escondia isso. Corrigir só o problema barulhento cumpriria as metas de velocidade e ainda deixaria um backlog que nunca esvazia. Dimensione cada caminho pela carga que ele realmente recebe, e observe a profundidade da fila, porque os usuários não vão reclamar dela.',
  },
  'charged-twice': {
    name: 'Cobrado duas vezes',
    brief:
      'O checkout recebe 100 pedidos por segundo. A API dá 300ms pro Payments responder e depois tenta mais duas vezes. O Payments também falha 3 em cada 100 chamadas sozinho, então esses retries importam. Aos 30 segundos, o Payments trava por um segundo: ele mantém o trabalho mas não faz nada. Depois, alguns clientes encontram duas cobranças no cartão. Não cobre ninguém duas vezes, e perca no máximo 3 em cada 100 pedidos. Você não pode mudar quanto tempo a API espera.',
    hints: [
      'O gráfico de erros quase não se mexe. Conte quantas vezes o Payments fez o trabalho de um pedido, não quantos pedidos falharam.',
      'Quando a API para de esperar, a primeira tentativa ainda está dentro do Payments. Ela não falhou. Só está atrasada.',
      'Desligar os retries impede a segunda cobrança, mas aí toda instabilidade no Payments perde um pedido. Olhe o Payments. Como ele poderia saber que uma chamada é uma que ele já fez?',
    ],
    lesson:
      'Um timeout não diz nada a quem chamou sobre se o trabalho aconteceu. A primeira tentativa estava travada, não perdida, então quando o Payments continuou ele cobrou o cartão, e o retry também cobrou. Chaves na API não ajudam, porque a cobrança acontece atrás dela. Idempotency keys no Payments permitem que ele veja que o retry é o mesmo pedido e não cobre de novo, então os retries podem ficar. Um retry só é seguro onde a parte que faz o trabalho consegue reconhecer uma repetição.',
  },
  'lost-on-the-way-back': {
    name: 'Perdido na volta',
    brief:
      'O mesmo checkout, 100 pedidos por segundo. Aos 30 segundos, por 0,8 segundo, a rede descarta toda resposta voltando do Payments. As requisições continuam chegando lá, e os cartões continuam sendo cobrados. A API não ouve nada, desiste depois de 300ms e tenta de novo. Não cobre ninguém duas vezes, e perca no máximo 1 em cada 100 pedidos. Você não pode mudar quanto tempo a API espera.',
    hints: [
      'O Payments fez todas as cobranças que pediram pra ele. Olhe o que a API acha que aconteceu.',
      'Sem os retries, a API reporta esses pedidos como falhos mesmo com o cliente tendo pago. Conte quantos são.',
      'O retry é o mesmo pedido da primeira tentativa. Olhe o Payments. Do que ele precisaria pra responder um retry sem cobrar de novo?',
    ],
    lesson:
      'Quando uma resposta se perde, quem chamou não consegue diferenciar uma chamada que falhou de uma que funcionou. Fazer retry cobra duas vezes, e não fazer diz a clientes que pagaram que o pedido falhou. Idempotency keys no Payments acabam com esse dilema: o retry leva a mesma chave, então o Payments responde com o primeiro resultado e a API ouve que deu certo. É por isso que APIs de pagamento pedem uma chave em toda requisição.',
  },
  'sent-twice': {
    name: 'Enviado duas vezes',
    brief:
      'A partir dos 20 segundos, a rede entre a API e o Payments entrega 5 em cada 100 requisições duas vezes, do jeito que uma rede que reenvia um pacote pode fazer. Cada cópia faz o trabalho, então o cartão é cobrado de novo, e ninguém ouve a segunda resposta. Nada falha e nada fica lento. Não cobre ninguém duas vezes, e perca no máximo 1 em cada 100 pedidos.',
    hints: [
      'Nada falhou e nada deu timeout. Conte as cobranças no Payments em vez dos erros.',
      'A API mandou cada requisição uma vez. Desligar os retries dela não muda nada aqui.',
      'Olhe o Payments. As duas cópias levam a mesma requisição. Como o Payments poderia diferenciar a segunda?',
    ],
    lesson:
      'Uma duplicata não precisa de retry: redes e filas de mensagens entregam algumas mensagens mais de uma vez, e só a parte que faz o trabalho vê as duas cópias. A API não pode ajudar, já que mandou uma requisição só. Idempotency keys no Payments pegam a cópia, porque ela leva a mesma chave da primeira. Entrega "pelo menos uma vez" é comum, então o trabalho no fim da linha precisa ser seguro pra repetir.',
  },
  'saved-then-gone': {
    name: 'Salvo, depois sumiu',
    brief:
      'O Orders DB diz "salvo" assim que um pedido está em memória e grava no disco em até um segundo. Aos 30 segundos ele reinicia e fica fora por 2 segundos. Pedidos que falham enquanto ele está fora não tem problema: a loja mostra um erro e o cliente tenta de novo depois. Mas dezenas de pedidos que a loja ouviu que estavam salvos simplesmente somem depois. Não perca nenhum desses, e perca no máximo 6 em cada 100 pedidos no total.',
    hints: [
      'Os pedidos perdidos nunca mostraram erro. Procure escritas que foram salvas e depois sumiram.',
      'Mais slots ou mais máquinas pro Orders DB não mudam o que ainda está em memória quando o store inteiro cai.',
      'Olhe o Orders DB. Quando um pedido chega ao disco, comparado com quando ele diz "salvo"?',
    ],
    lesson:
      'Um store que diz "salvo" antes de a escrita estar no disco responde rápido, e uma queda perde tudo que ainda estava esperando, sem nenhum erro que alguém veja. Mesmo gravando no disco em até 10ms, um pedido se perdeu em algumas execuções, porque uma queda pode acontecer a qualquer momento. Só gravar cada pedido no disco antes de responder manteve todos. Bancos reais fazem a mesma escolha, e num disco real esperar a gravação custa tempo, o que este modelo não cobra.',
  },
  'read-your-own-write': {
    name: 'Leia o que você escreveu',
    brief:
      'As pessoas alteram o perfil e depois olham. As leituras vão pra três cópias dos dados, e cada cópia fica sabendo de uma escrita 60ms depois de o primário salvar. Então mais de 400 vezes nos 45 segundos verificados, alguém vê o perfil antigo logo depois de ouvir que a alteração foi salva. Faça toda leitura mostrar a alteração salva pela própria pessoa. Mantenha as requisições mais lentas, 1 em cada 100, em até 150ms, e perca no máximo 1 em cada 100. As cópias não conseguem se atualizar mais rápido.',
    hints: [
      'Nada falhou. Conte as leituras que voltaram mais antigas do que uma escrita que a mesma pessoa já tinha ouvido que estava salva.',
      'Mais cópias ficam todas 60ms atrás do primário, então desatualizam do mesmo jeito.',
      'Só uma parte sempre tem a escrita mais recente. Olhe o replica set. Quais leituras poderiam ir pra lá?',
    ],
    lesson:
      'Cópias atrasadas em relação ao primário dão capacidade de leitura ao preço de às vezes ler o passado. Mandar uma leitura pro primário só enquanto as cópias estão atrasadas naquele registro devolve a cada pessoa as próprias escritas, e deixa todas as outras leituras nas cópias. O custo é carga no primário, que também recebe todas as escritas, então isso funciona enquanto poucas leituras precisam disso.',
  },
};
