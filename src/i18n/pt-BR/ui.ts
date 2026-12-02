/**
 * Textos da interface em português, indexados pelo texto em inglês.
 *
 * A chave é exatamente a string passada para `t()` ou `tn()` no componente.
 * Os `{nomes}` entre chaves são preenchidos na hora e podem mudar de lugar na
 * frase. i18n.test.ts confere que toda chamada literal a `t()` nos arquivos
 * traduzidos tem uma entrada aqui, e que nenhuma entrada sobrou sem uso.
 */
export const UI_PT_BR: Readonly<Record<string, string>> = {
  /* ---- comum ---- */
  It: 'Ele',
  Done: 'Concluído',
  'Done.': 'Concluído.',
  'Open the learning path': 'Abrir a trilha de aprendizado',
  'Set it to {rps}': 'Colocar em {rps}',
  'Select {label}': 'Selecionar {label}',

  /* ---- tour ---- */
  'Tour step {step} of {count}: {title}': 'Passo {step} de {count} do tour: {title}',
  'Step {step} of {count}': 'Passo {step} de {count}',
  'Skip the tour (Esc)': 'Pular o tour (Esc)',
  'Skip tour': 'Pular tour',
  'Break it on purpose': 'Quebre de propósito',
  'This slider sets how many requests your users send each second. Drag it up to about {rps} and watch what happens.':
    'Este controle define quantas requisições os seus usuários mandam por segundo. Arraste até uns {rps} e veja o que acontece.',
  '{label} filled up': '{label} encheu',
  'Requests now wait in line for a free slot. Once the line is full, the rest are turned away.':
    'Agora as requisições esperam na fila por um slot livre. Quando a fila enche, o resto é recusado.',
  'Every request now waits its turn in line for a free slot.':
    'Agora toda requisição espera a sua vez na fila por um slot livre.',
  'Show me the fix': 'Me mostra a correção',
  'Give it more room': 'Dê mais espaço',
  'Select {label} to see its settings.': 'Selecione {label} pra ver as configurações.',
  'Each slot is one request {label} can work on at once. Raise {field} from {from} to {to}.':
    'Cada slot é uma requisição que {label} consegue atender ao mesmo tempo. Aumente {field} de {from} para {to}.',
  '{label} has {now} slots now. Give the line a few seconds to clear.':
    '{label} tem {now} slots agora. Dê alguns segundos pra fila esvaziar.',
  '{label} has {now} slots now, but it is still full at this load. Try more.':
    '{label} tem {now} slots agora, mas continua cheio com essa carga. Tente mais.',
  'That did it. Watch p99 come back down as the line clears.':
    'Resolveu. Veja o p99 descer de novo enquanto a fila esvazia.',
  Fixed: 'Corrigido',
  'That is the whole loop: add load, find what breaks, fix it. The learning path has what to try next.':
    'Esse é o ciclo inteiro: aumentar a carga, achar o que quebra, corrigir. A trilha de aprendizado tem o que tentar em seguida.',
  '{label} right now': '{label} agora',

  /* ---- tarefa do exemplo ---- */
  done: 'concluída',
  'not checking': 'sem verificar',
  '{at} of {total}': '{at} de {total}',
  'Show your task, {count}': 'Mostrar sua tarefa, {count}',
  'Your task, {count}': 'Sua tarefa, {count}',
  Hide: 'Ocultar',
  'What you learned': 'O que você aprendeu',
  'Next: {name}': 'Próximo: {name}',
  'You changed the diagram, so this task has stopped checking. Load the example again to start it over.':
    'Você mudou o diagrama, então esta tarefa parou de verificar. Carregue o exemplo de novo pra recomeçar.',
  'Reload {name}': 'Recarregar {name}',
  Skipped: 'Pulado',
  'Right now': 'Agora',
  'Holding: {held} of {total} seconds': 'Mantendo: {held} de {total} segundos',

  /* ---- trilha de aprendizado ---- */
  'Learning path': 'Trilha de aprendizado',
  'Every example, challenge and real outage, in an order that builds up.':
    'Todos os exemplos, desafios e quedas reais, numa ordem que vai construindo o conhecimento.',
  '{done} of {total} done': '{done} de {total} concluídos',
  'An example is done when you finish its task. A challenge or an outage is done when your design passes.':
    'Um exemplo é concluído quando você termina a tarefa dele. Um desafio ou uma queda é concluído quando o seu design passa.',
  'Up next': 'A seguir',
  Example: 'Exemplo',
  Challenge: 'Desafio',
  'Real outage': 'Queda real',
  'It counts as done once you pass it.':
    'Conta como concluído quando você passar nele.',
  'Watch it happen, then fix it. It counts as done once your fix passes.':
    'Veja acontecer e depois corrija. Conta como concluído quando a sua correção passar.',
  'A short task opens with it. It counts as done once you finish the task.':
    'Uma tarefa curta abre junto. Conta como concluído quando você terminar a tarefa.',
  'It is open behind this dialog.': 'Está aberto atrás desta janela.',
  'You have done every step. Try a challenge again without hints, or build a design of your own and break it.':
    'Você concluiu todos os passos. Tente um desafio de novo sem dicas, ou monte um design seu e quebre.',
  Current: 'Atual',
  'In progress': 'Em andamento',
  Start: 'Começar',
  Continue: 'Continuar',
  Again: 'De novo',
  Open: 'Abrir',
  'Start {name}': 'Começar {name}',
  'Continue {name}': 'Continuar {name}',
  'Again {name}': 'De novo: {name}',
  'Open {name}': 'Abrir {name}',
  'Start step {n}, {name}': 'Começar o passo {n}, {name}',
  'Continue step {n}, {name}': 'Continuar o passo {n}, {name}',
  'Do step {n} again, {name}': 'Fazer o passo {n} de novo, {name}',
  'Open step {n}, {name}, passed': 'Abrir o passo {n}, {name}, aprovado',
  'You passed {name}.': 'Você passou em {name}.',
  'See what you learned': 'Ver o que você aprendeu',

  /* ---- glossário ---- */
  Glossary: 'Glossário',
  'Every term this app puts on screen, and why it matters.':
    'Todo termo que este app mostra na tela, e por que ele importa.',
  'Search terms': 'Buscar termos',
  'Search glossary terms': 'Buscar termos no glossário',
  'Clear search': 'Limpar busca',
  '{shown} of {total} term': '{shown} de {total} termo',
  '{shown} of {total} terms': '{shown} de {total} termos',
  '{total} terms': '{total} termos',
  'No term matches “{query}”.': 'Nenhum termo corresponde a “{query}”.',
  'Try a shorter word, or clear the search to browse them all.':
    'Tente uma palavra mais curta, ou limpe a busca pra ver todos.',
  Latency: 'Latência',
  Throughput: 'Throughput',
  Failures: 'Falhas',
  Capacity: 'Capacidade',
  Components: 'Componentes',
  Units: 'Unidades',
  'What it is': 'O que é',
  'Real example': 'Exemplo real',
  'When to use it': 'Quando usar',
  'See also': 'Veja também',
  'Example: ': 'Exemplo: ',
  'When to use it: ': 'Quando usar: ',
  'Learn more about {name}': 'Saiba mais sobre {name}',
  'Learn more': 'Saiba mais',

  /* ---- lista de desafios ---- */
  Challenges: 'Desafios',
  'A system that does not meet its requirement. Work out why, and fix it.':
    'Um sistema que não cumpre o que precisa. Descubra por quê e corrija.',
  'Level {tier}': 'Nível {tier}',
  Passed: 'Aprovado',

  /* ---- painel do desafio: metas ---- */
  'Slowest 1 in 100 requests (p99)': 'A mais lenta de cada 100 requisições (p99)',
  'Slowest 1 in 20 requests (p95)': 'A mais lenta de cada 20 requisições (p95)',
  'Requests lost': 'Requisições perdidas',
  'Saves that never reached the database': 'Salvamentos que nunca chegaram ao banco',
  'Accepted jobs that failed later': 'Jobs aceitos que falharam depois',
  'Jobs still waiting in the queue': 'Jobs ainda esperando na fila',
  'Payments charged more than once': 'Pagamentos cobrados mais de uma vez',
  'Saved writes that never reached storage':
    'Escritas salvas que nunca chegaram ao storage',
  'Reads that missed their own saved write':
    'Leituras que não viram a própria escrita salva',
  none: 'zero',
  '{n} or fewer': '{n} ou menos',
  '{n} or less': '{n} ou menos',
  'Goal: {limit}': 'Meta: {limit}',
  Met: 'Cumprida',
  'Not met': 'Não cumprida',
  'Right now {value}': 'Agora {value}',
  'In the {n} test runs ({from}s to {to}s)':
    'Nas {n} execuções de teste (de {from}s a {to}s)',

  /* ---- painel do desafio: veredito ---- */
  'and the goal is {limit}.': 'e a meta é {limit}.',
  requests: 'requisições',
  'requests from {name}': 'requisições de {name}',
  'The slowest 1 in 100 {requests} took {a}, {end}':
    'A mais lenta de cada 100 {requests} levou {a}, {end}',
  'The slowest 1 in 20 {requests} took {a}, {end}':
    'A mais lenta de cada 20 {requests} levou {a}, {end}',
  '{a} of {requests} were lost, {end}': '{a} das {requests} se perderam, {end}',
  '{a} save never reached the database, {end}':
    '{a} salvamento nunca chegou ao banco, {end}',
  '{a} saves never reached the database, {end}':
    '{a} salvamentos nunca chegaram ao banco, {end}',
  '{a} accepted job failed later, {end}': '{a} job aceito falhou depois, {end}',
  '{a} accepted jobs failed later, {end}': '{a} jobs aceitos falharam depois, {end}',
  '{a} job was still waiting in the queue at the end, {end}':
    '{a} job ainda estava esperando na fila no fim, {end}',
  '{a} jobs were still waiting in the queue at the end, {end}':
    '{a} jobs ainda estavam esperando na fila no fim, {end}',
  '{a} payment was charged more than once, {end}':
    '{a} pagamento foi cobrado mais de uma vez, {end}',
  '{a} payments were charged more than once, {end}':
    '{a} pagamentos foram cobrados mais de uma vez, {end}',
  '{a} save the client heard succeed never reached storage, {end}':
    '{a} salvamento que o client ouviu ter dado certo nunca chegou ao storage, {end}',
  '{a} saves the client heard succeed never reached storage, {end}':
    '{a} salvamentos que o client ouviu terem dado certo nunca chegaram ao storage, {end}',
  '{a} read missed a write the same client heard succeed, {end}':
    '{a} leitura não viu uma escrita que o mesmo client ouviu ter dado certo, {end}',
  '{a} reads missed a write the same client heard succeed, {end}':
    '{a} leituras não viram uma escrita que o mesmo client ouviu ter dado certo, {end}',
  'turned away because every slot was taken and the line was full':
    'recusada porque todo slot estava ocupado e a fila estava cheia',
  'given up on because the caller stopped waiting':
    'abandonada porque quem chamou parou de esperar',
  'answered with an error': 'respondida com um erro',
  'lost when a component crashed': 'perdida quando um componente caiu',
  'sent somewhere with nothing connected to take them':
    'mandada pra um lugar sem nada ligado pra recebê-la',
  'passed along too many hops': 'passada adiante por saltos demais',
  'refused by a rate limiter': 'recusada por um rate limiter',
  'refused by an open circuit breaker': 'recusada por um circuit breaker aberto',
  'stopped by a cut connection': 'barrada por uma conexão cortada',
  'dropped by a connection losing packets':
    'descartada por uma conexão perdendo pacotes',
  'sent while no region was serving':
    'mandada enquanto nenhuma região estava atendendo',
  'refused because every connection was taken':
    'recusada porque toda conexão estava ocupada',
  'refused because they failed authentication':
    'recusada porque falhou na autenticação',
  'refused by a full bulkhead': 'recusada por um bulkhead cheio',
  'dropped after waiting too long for a bulkhead slot':
    'descartada depois de esperar demais por um slot do bulkhead',
  'dropped to make room for more important traffic':
    'descartada pra abrir espaço pra tráfego mais importante',
  'Every lost request was {phrase}.': 'Toda requisição perdida foi {phrase}.',
  'Most lost requests ({share}) were {phrase}.':
    'A maioria das requisições perdidas ({share}) foi {phrase}.',
  'The largest share of lost requests ({share}) were {phrase}.':
    'A maior parte das requisições perdidas ({share}) foi {phrase}.',
  'run {n}': 'execução {n}',
  'Your design met every goal in all {n} test runs.':
    'Seu design cumpriu todas as metas nas {n} execuções de teste.',
  'Not yet': 'Ainda não',
  'A goal was missed.': 'Uma meta não foi cumprida.',
  'No request got an answer at all.': 'Nenhuma requisição recebeu resposta.',
  'Only {share} of the requests sent got an answer by the end, and the rest were still waiting.':
    'Só {share} das requisições enviadas receberam resposta até o fim, e o resto ainda estava esperando.',
  'Over budget': 'Acima do orçamento',
  'This design adds {used} slot and the brief allows {allowed}.':
    'Este design adiciona {used} slot e o desafio permite {allowed}.',
  'This design adds {used} slots and the brief allows {allowed}.':
    'Este design adiciona {used} slots e o desafio permite {allowed}.',
  'Cannot check yet': 'Ainda não dá pra checar',
  'As it starts': 'Como começa',
  'When {what} at {s}s, {why}': 'Quando {what} aos {s}s, {why}',
  'There is no client left to send traffic. Put one back.':
    'Não sobrou nenhum client pra mandar tráfego. Coloque um de volta.',
  'The brief breaks {name} on purpose, and this design no longer has one it can break that way. Put it back.':
    'O desafio derruba {name} de propósito, e este design não tem mais um que dê pra derrubar desse jeito. Coloque de volta.',
  'This design has a client the brief does not. Take the new one out.':
    'Este design tem um client que o desafio não tem. Tire o novo.',
  'Requests no longer reach every {kind} the brief started with. Put it back or connect it again.':
    'As requisições não chegam mais a todo {kind} com que o desafio começou. Coloque de volta ou conecte de novo.',
  'Requests no longer get from {from} to {to}. Connect them again; you can put new parts in between.':
    'As requisições não vão mais de {from} até {to}. Conecte de novo; você pode colocar partes novas no meio.',
  '{from} now sends requests straight to {to}, which skips part of the system. Take that connection out.':
    '{from} agora manda requisições direto pra {to}, pulando parte do sistema. Tire essa conexão.',
  'This brief allows one new {kind}, and this design adds more. A row of them hides the problem instead of fixing it, so take the extra ones out.':
    'Este desafio permite um {kind} novo, e este design adiciona mais. Uma fileira deles esconde o problema em vez de corrigir, então tire os extras.',
  'A new {kind} would answer requests before the work behind it is done, and this brief does not allow one. Take it out.':
    'Um {kind} novo responderia as requisições antes de o trabalho por trás terminar, e este desafio não permite isso. Tire.',
  '{name} answers requests without passing them on, so they never reach the rest of the system. Connect it onward or take it out.':
    '{name} responde as requisições sem passar adiante, então elas nunca chegam ao resto do sistema. Conecte adiante ou tire.',
  '{region} serves from {active} from the start, so its requests skip {node} and the fault in the brief never touches them. Have {region} serve from {node} first.':
    '{region} atende a partir de {active} desde o começo, então as requisições pulam {node} e a falha do desafio nunca as atinge. Faça {region} atender primeiro a partir de {node}.',

  /* ---- painel do desafio: estado da checagem ---- */
  Changed: 'Alterado',
  'Not checked yet': 'Ainda não checado',
  Checking: 'Checando',
  'Checking…': 'Checando…',
  'Falling behind': 'Ficando pra trás',
  'Show the brief': 'Mostrar o desafio',
  'Hide the brief': 'Ocultar o desafio',
  'Live numbers still include requests from before your change.':
    'Os números ao vivo ainda incluem requisições de antes da sua mudança.',
  'Live numbers move with the run on screen. The test runs decide the pass.':
    'Os números ao vivo acompanham a execução na tela. Quem decide a aprovação são as execuções de teste.',
  'You changed the design. It gets checked again a second after you stop.':
    'Você mudou o design. Ele é checado de novo um segundo depois que você parar.',
  'Your design gets checked a second after it stops changing.':
    'Seu design é checado um segundo depois que ele parar de mudar.',
  '{noun} in {seconds}': '{noun} em {seconds}',
  'You cannot add any slots here.': 'Você não pode adicionar nenhum slot aqui.',
  'You can add up to {n} more slot.': 'Você pode adicionar até mais {n} slot.',
  'You can add up to {n} more slots.': 'Você pode adicionar até mais {n} slots.',
  'Used: {n}.': 'Usados: {n}.',
  'Give me a hint': 'Me dá uma dica',
  'Another hint': 'Outra dica',
  Details: 'Detalhes',
  'Right now on screen': 'Agora na tela',
  'Nothing is getting through right now.': 'Nada está passando agora.',
  'These numbers move with the run on screen. Only the check decides a pass.':
    'Estes números acompanham a execução na tela. Só a checagem decide a aprovação.',
  'The check': 'A checagem',
  'The check plays your design {n} times, each with slightly different random traffic. It counts from {from}s to {to}s of each run.':
    'A checagem roda o seu design {n} vezes, cada uma com um tráfego aleatório um pouco diferente. Ela conta de {from}s a {to}s de cada execução.',
  'Then it plays {s}s more, so a try still running can finish before it checks the data.':
    'Depois roda mais {s}s, pra que uma tentativa ainda em andamento possa terminar antes de ela checar os dados.',
  'Checking your design': 'Checando o seu design',
  'Checking run {n} of {total}': 'Checando a execução {n} de {total}',
  'Closest call: {run}, with {count} requests counted.':
    'Mais apertada: {run}, com {count} requisições contadas.',
  'Decided by: {run}, with {count} requests counted.':
    'Decidido por: {run}, com {count} requisições contadas.',
  'A slot is one request a component can work on at once. Take some away and it gets checked.':
    'Um slot é uma requisição que um componente consegue atender ao mesmo tempo. Tire alguns e ele é checado.',
  'Watch {run}': 'Assistir {run}',
  'Check again': 'Checar de novo',
  'Back to my design': 'Voltar pro meu design',
  'Copy link': 'Copiar link',
  'Start over': 'Recomeçar',
  'Next challenge': 'Próximo desafio',
  'Next challenge: {name}': 'Próximo desafio: {name}',

  /* ---- o que acontece no desafio ---- */
  'a connection is cut': 'uma conexão é cortada',
  'a connection starts delivering some calls twice':
    'uma conexão começa a entregar algumas chamadas duas vezes',
  'a connection starts losing its answers': 'uma conexão começa a perder as respostas',
  '{name} goes down': '{name} cai',
  'one {name} machine crashes': 'uma máquina de {name} cai',
  '{name} slows down': '{name} fica lento',
  '{name} starts failing requests': '{name} começa a falhar requisições',
  '{name} is cut off': '{name} fica isolado',
  '{name} stalls': '{name} trava',
  '{name} restarts': '{name} reinicia',
  Cut: 'Corte',
  Duplicates: 'Duplicatas',
  'Lost answers': 'Respostas perdidas',
  Outage: 'Queda',
  Crash: 'Queda de máquina',
  Slowdown: 'Lentidão',
  Errors: 'Erros',
  Stall: 'Travamento',
  Restart: 'Reinício',

  /* ---- What just happened ---- */
  'A removed part': 'Uma parte removida',
  'You added {name}.': 'Você adicionou {name}.',
  "You changed {name}'s {field} from {from} to {to}.":
    'Você mudou {field} de {name} de {from} para {to}.',
  "You changed {name}'s settings.": 'Você mudou as configurações de {name}.',
  'You removed {name}.': 'Você removeu {name}.',
  'a part': 'uma parte',
  'room in its line': 'o espaço na fila',
  '{name} is back up.': '{name} voltou.',
  '{name} carries on.': '{name} continua.',
  'The fault on {name} was cleared.': 'A falha em {name} foi removida.',
  'The link {link} was cut.': 'A ligação {link} foi cortada.',
  'The link {link} was restored.': 'A ligação {link} foi restaurada.',
  'The link {link} started delivering {share} of requests twice.':
    'A ligação {link} começou a entregar {share} das requisições duas vezes.',
  'The link {link} delivers each request once again.':
    'A ligação {link} voltou a entregar cada requisição uma vez só.',
  'The link {link} started losing the answers coming back.':
    'A ligação {link} começou a perder as respostas na volta.',
  '1 call is': '1 chamada ainda está',
  '{n} calls are': '{n} chamadas ainda estão',
  'The link {link} carries answers back again, but {calls} still waiting for answers it lost.':
    'A ligação {link} voltou a trazer as respostas, mas {calls} esperando respostas que ela perdeu.',
  'The link {link} carries answers back again.':
    'A ligação {link} voltou a trazer as respostas.',
  'from {from} to {to}': 'de {from} até {to}',
  'between two parts': 'entre duas partes',
  'the connection from {from} to {to}': 'a conexão de {from} até {to}',
  '{label}: {slots} waiting on its calls.':
    '{label}: {slots} esperando as próprias chamadas.',
  '{label} started turning away {rate} a second.':
    '{label} começou a recusar {rate} por segundo.',
  '{label} started giving up on slow calls, {rate} a second.':
    '{label} começou a desistir de chamadas lentas, {rate} por segundo.',
  '{label} is keeping up again.': '{label} voltou a dar conta.',
  'This design reached {n} calls in flight, the most the simulator can track. New requests are turned away and counted as failed until some finish.':
    'Este design chegou a {n} chamadas em andamento, o máximo que o simulador acompanha. Requisições novas são recusadas e contadas como falhas até algumas terminarem.',
  '{share} of requests started failing.': '{share} das requisições começaram a falhar.',
  'Worst so far: {share} of requests failing.':
    'Pior até agora: {share} das requisições falhando.',
  'Requests are getting through again, only {share} failing.':
    'As requisições voltaram a passar, só {share} falhando.',
  'Requests are getting through again, none failing.':
    'As requisições voltaram a passar, nenhuma falhando.',
  'p99 passed 1s: the slowest 1 in 100 requests took {ms}.':
    'O p99 passou de 1s: a mais lenta de cada 100 requisições levou {ms}.',
  'p99 is back under 1s, at {ms}.': 'O p99 voltou pra baixo de 1s, em {ms}.',
  'Requests are going round in a loop, back into {name}.':
    'As requisições estão dando voltas num loop, voltando pra {name}.',
  'Requests are going round in a loop between {names}.':
    'As requisições estão dando voltas num loop entre {names}.',
  'Any that keep going round are stopped within {n} hops and counted as failed where they started.':
    'As que continuam dando voltas são paradas em até {n} saltos e contadas como falha onde começaram.',
  'You raised the load from {from} to {to} a second.':
    'Você aumentou a carga de {from} para {to} por segundo.',
  'You lowered the load from {from} to {to} a second.':
    'Você baixou a carga de {from} para {to} por segundo.',
  '{n} slots': '{n} slots',
  '{n} of its {total} slots': '{n} dos seus {total} slots',
  '{name} crashed.': '{name} caiu.',
  "One of {name}'s machines crashed.": 'Uma das máquinas de {name} caiu.',
  '{name} restarted.': '{name} reiniciou.',
  '{name} stalled for {time}.': '{name} travou por {time}.',
  '{name} slowed down {factor}.': '{name} ficou {factor} mais lento.',
  '{name} started failing {share} of its requests.':
    '{name} começou a falhar {share} das requisições.',
  '{name} was cut off from one of its links.':
    '{name} foi isolado de uma das ligações.',
  '{name} was cut off from {n} of its links.':
    '{name} foi isolado de {n} das ligações.',

  /* ---- diagnóstico (Find the problem, tour, What just happened) ---- */
  'No traffic is flowing, so nothing can struggle yet.':
    'Não tem tráfego passando, então nada pode estar sofrendo ainda.',
  '{label}: its slowest reader is {n} messages behind, and {rate} a second expire before they are read.':
    '{label}: o leitor mais lento está {n} mensagens atrás, e {rate} por segundo expiram antes de serem lidas.',
  '{label} is giving up on it, {rate} timeouts a second.':
    '{label} está desistindo dele, {rate} timeouts por segundo.',
  '{label} has every slot waiting on it.':
    '{label} tem todos os slots esperando por ele.',
  '{label} is slow to answer, p99 {ms}.': '{label} está lento pra responder, p99 {ms}.',
  'Nothing is full. {label} is turning away {rate} a second on purpose, which is its job.':
    'Nada está cheio. {label} está recusando {rate} por segundo de propósito, que é o trabalho dele.',
  'Nothing is struggling right now. The busiest part is {label} at {share}.':
    'Nada está sofrendo agora. A parte mais ocupada é {label}, com {share}.',
  'Nothing is struggling right now.': 'Nada está sofrendo agora.',
  'Nothing is full, but {label} is failing {share} of its requests.':
    'Nada está cheio, mas {label} está falhando {share} das requisições.',
  'all {slots} slots taken, {working} working and {held} waiting on its calls':
    'todos os {slots} slots ocupados, {working} trabalhando e {held} esperando as próprias chamadas',
  'all {n} slots busy': 'todos os {n} slots ocupados',
  'its busiest partition is at {share}': 'a partição mais ocupada está em {share}',
  'all {n} copies running': 'todas as {n} cópias rodando',
  'all {n} connections in use': 'todas as {n} conexões em uso',
  '{share} busy': '{share} ocupado',
  '{n} waiting in {label}': '{n} esperando em {label}',
  '{n} waiting in line': '{n} esperando na fila',
  'turning away {rate} a second': 'recusando {rate} por segundo',
  '{label} is full and turning away {rate} a second.':
    '{label} está cheio e recusando {rate} por segundo.',
  '{label} takes in {in} a second but only {out} a second get done, so the line keeps growing.':
    '{label} recebe {in} por segundo mas só {out} por segundo são concluídas, então a fila não para de crescer.',
  '{label} is stuck behind it, with {n} requests waiting on its calls.':
    '{label} está preso atrás dele, com {n} requisições esperando as próprias chamadas.',
  '{name}: you crashed it, so everything sent to it fails.':
    '{name}: você derrubou, então tudo que é mandado pra ele falha.',
  '{name}: you restarted it, so everything sent to it fails until it is back.':
    '{name}: você reiniciou, então tudo que é mandado pra ele falha até ele voltar.',
  '{name}: you stalled it, so its work waits, and callers that give up may send it again.':
    '{name}: você travou, então o trabalho dele espera, e quem desiste de esperar pode mandar de novo.',
  '{name}: you made it fail {share} of requests.':
    '{name}: você fez ele falhar {share} das requisições.',
  '{name}: you cut one of its links, so requests across them fail.':
    '{name}: você cortou uma das ligações, então as requisições por ela falham.',
  '{name}: you cut {n} of its links, so requests across them fail.':
    '{name}: você cortou {n} das ligações, então as requisições por elas falham.',
  'you slowed it {factor}': 'você deixou ele {factor} mais lento',
  'you crashed one of its machines': 'você derrubou uma das máquinas dele',
  '{name}: {did}, and it is keeping up for now.':
    '{name}: {did}, e ele está dando conta por enquanto.',
  '{name}: {did}. Now {state}.': '{name}: {did}. Agora: {state}.',
  '{names} and {n} more parts': '{names} e mais {n} partes',
  '{names} and {last}': '{names} e {last}',

  /* ---- Can you break it? ---- */
  'crash {name}': 'derrubar {name}',
  'take down one machine of {name}': 'derrubar uma máquina de {name}',
  'slow {name} {factor}x': 'deixar {name} {factor}x mais lento',
  'make {name} fail {share} of requests': 'fazer {name} falhar {share} das requisições',
  'cut {edge}': 'cortar {edge}',
  'make {edge} deliver {share} of requests twice':
    'fazer {edge} entregar {share} das requisições duas vezes',
  'stall {name}': 'travar {name}',
  'make {edge} lose its answers': 'fazer {edge} perder as respostas',
  '{fault} at {at}': '{fault} aos {at}',
  '{fault} at {at} for {for}': '{fault} aos {at} por {for}',
  ' and ': ' e ',
  ', then ': ', depois ',
  'Between {from} and {to}': 'Entre {from} e {to}',
  'A backlog that keeps growing fails everything in the end, so this counts as broken whatever the goal.':
    'Um backlog que não para de crescer acaba fazendo tudo falhar, então isso conta como quebrado seja qual for a meta.',
  'The goal was {n} or less.': 'A meta era {n} ou menos.',
  'The goal was none.': 'A meta era zero.',
  'The goal was {n} or fewer.': 'A meta era {n} ou menos.',
  '{w}, none of the {who} got through.': '{w}, nenhuma das {who} passou.',
  'only {share}': 'só {share}',
  '{w}, {who} piled up faster than they finished: {answered} got an answer and the rest were still waiting.':
    '{w}, as {who} se acumularam mais rápido do que terminavam: {answered} receberam resposta e o resto ainda estava esperando.',
  '{w}, none of the {who} got an answer.': '{w}, nenhuma das {who} recebeu resposta.',
  '{w}, {share} of {who} failed.': '{w}, {share} das {who} falharam.',
  '{w}, the slowest 1 in 100 {who} took {ms} or longer.':
    '{w}, a mais lenta de cada 100 {who} levou {ms} ou mais.',
  '{w}, the slowest 1 in 20 {who} took {ms} or longer.':
    '{w}, a mais lenta de cada 20 {who} levou {ms} ou mais.',
  '{n} saved write never reached the database.':
    '{n} escrita salva nunca chegou ao banco.',
  '{n} saved writes never reached the database.':
    '{n} escritas salvas nunca chegaram ao banco.',
  '{n} accepted job failed later.': '{n} job aceito falhou depois.',
  '{n} accepted jobs failed later.': '{n} jobs aceitos falharam depois.',
  '{w}, {n} payment was charged more than once.':
    '{w}, {n} pagamento foi cobrado mais de uma vez.',
  '{w}, {n} payments were charged more than once.':
    '{w}, {n} pagamentos foram cobrados mais de uma vez.',
  '{w}, {n} write the client was told was saved never reached storage.':
    '{w}, {n} escrita que o client ouviu estar salva nunca chegou ao storage.',
  '{w}, {n} writes the client was told were saved never reached storage.':
    '{w}, {n} escritas que o client ouviu estarem salvas nunca chegaram ao storage.',
  '{w}, {n} read missed a write the same client had been told was saved.':
    '{w}, {n} leitura não viu uma escrita que o mesmo client tinha ouvido estar salva.',
  '{w}, {n} reads missed a write the same client had been told was saved.':
    '{w}, {n} leituras não viram uma escrita que o mesmo client tinha ouvido estar salva.',
  'With no faults, none of the {who} get through.':
    'Sem falhas, nenhuma das {who} passa.',
  'With no faults, {who} already pile up faster than they finish.':
    'Sem falhas, as {who} já se acumulam mais rápido do que terminam.',
  'With no faults, {share} of {who} fail.': 'Sem falhas, {share} das {who} falham.',
  'With no faults, 99 in 100 {who} finish within {ms}.':
    'Sem falhas, 99 de cada 100 {who} terminam em até {ms}.',
  'With no faults, 19 in 20 {who} finish within {ms}.':
    'Sem falhas, 19 de cada 20 {who} terminam em até {ms}.',
  'With no faults, {n} saved writes are lost.':
    'Sem falhas, {n} escritas salvas se perdem.',
  'With no faults, {n} accepted jobs fail.': 'Sem falhas, {n} jobs aceitos falham.',
  'With no faults, no payment is charged twice.':
    'Sem falhas, nenhum pagamento é cobrado duas vezes.',
  'With no faults, {n} payment is charged more than once.':
    'Sem falhas, {n} pagamento é cobrado mais de uma vez.',
  'With no faults, {n} payments are charged more than once.':
    'Sem falhas, {n} pagamentos são cobrados mais de uma vez.',
  'With no faults, every write the client is told was saved reaches storage.':
    'Sem falhas, toda escrita que o client ouve estar salva chega ao storage.',
  'With no faults, {n} write the client is told was saved never reaches storage.':
    'Sem falhas, {n} escrita que o client ouve estar salva nunca chega ao storage.',
  'With no faults, {n} writes the client is told were saved never reach storage.':
    'Sem falhas, {n} escritas que o client ouve estarem salvas nunca chegam ao storage.',
  'With no faults, every read shows the writes its client was told were saved.':
    'Sem falhas, toda leitura mostra as escritas que o client dela ouviu estarem salvas.',
  'With no faults, {n} read misses a write the same client was told was saved.':
    'Sem falhas, {n} leitura não vê uma escrita que o mesmo client ouviu estar salva.',
  'With no faults, {n} reads miss a write the same client was told was saved.':
    'Sem falhas, {n} leituras não veem uma escrita que o mesmo client ouviu estar salva.',
  'Measuring it with no faults': 'Medindo sem falhas',
  'Trying the faults that broke it last time':
    'Tentando as falhas que quebraram da última vez',
  'Trying one fault at a time': 'Tentando uma falha por vez',
  'Trying two at once': 'Tentando duas ao mesmo tempo',
  'Trying three at once': 'Tentando três ao mesmo tempo',
  'Found a way in. Making it smaller': 'Achei um jeito de quebrar. Diminuindo',
  'Nothing has come close yet.': 'Nada chegou perto ainda.',
  'Closest call: {what}. Requests started to pile up.':
    'Mais perto de quebrar: {what}. As requisições começaram a se acumular.',
  'Closest call: {what}. {share} failed.':
    'Mais perto de quebrar: {what}. {share} falharam.',
  'Closest call: {what}. The slowest took {ms}.':
    'Mais perto de quebrar: {what}. A mais lenta levou {ms}.',
  'Closest call: {what}.': 'Mais perto de quebrar: {what}.',
  'One fault: {n}.': 'Uma falha: {n}.',
  'Two at once: {n}.': 'Duas ao mesmo tempo: {n}.',
  'Three at once: {n}.': 'Três ao mesmo tempo: {n}.',
  'the connection': 'a conexão',
  'Every request from {name} has to pass through {parts}.':
    'Toda requisição de {name} precisa passar por {parts}.',
  'when {at} crashed': 'quando {at} caiu',
  'on a cut connection from {at}': 'numa conexão cortada a partir de {at}',
  'on a lossy link from {at}': 'numa ligação com perda a partir de {at}',
  'when {at} timed out saving it': 'quando {at} deu timeout ao salvar',
  'when {at} failed to save it': 'quando {at} falhou ao salvar',
  twice: 'duas vezes',
  '{n} times': '{n} vezes',
  'The client was told it went through.': 'O client ouviu que deu certo.',
  'The client was told it failed.': 'O client ouviu que falhou.',
  'The client never heard back.': 'O client nunca recebeu resposta.',
  'at {name} at {time}': 'em {name} aos {time}',
  'Request {rid} was charged {times}, {where}.':
    'A requisição {rid} foi cobrada {times}, {where}.',
  'Request {rid} was charged {times} at {name}, at {when}.':
    'A requisição {rid} foi cobrada {times} em {name}, aos {when}.',
  'Request {rid} read a record at {name} at {read}. The same client had been told at {saved} that request {wrote} saved a change to it, but the change only showed up in reads at {visible}, so the read got the old value.':
    'A requisição {rid} leu um registro em {name} aos {read}. O mesmo client tinha ouvido aos {saved} que a requisição {wrote} salvou uma alteração nele, mas a alteração só apareceu nas leituras aos {visible}, então a leitura pegou o valor antigo.',
  'Request {rid} was saved by {name} at {at}, and the client was told so, but it was still in memory. It was lost when {lost} went down at {lostAt}, before it reached disk.':
    'A requisição {rid} foi salva por {name} aos {at}, e o client ouviu isso, mas ela ainda estava em memória. Ela se perdeu quando {lost} caiu aos {lostAt}, antes de chegar ao disco.',
  'Request {rid} was held in {name} at {at}, and the client was told it was saved. It was lost {how} at {lostAt}, before it reached storage.':
    'A requisição {rid} ficou guardada em {name} aos {at}, e o client ouviu que estava salva. Ela se perdeu {how} aos {lostAt}, antes de chegar ao storage.',
  '{name} sends it.': '{name} manda.',
  '{from} calls {to} again, try {n}.': '{from} chama {to} de novo, tentativa {n}.',
  '{from} calls {to}.': '{from} chama {to}.',
  "{from}'s call to {to} never arrives.": 'A chamada de {from} para {to} nunca chega.',
  '{name} answers, but the answer is lost on the way back to {to}.':
    '{name} responde, mas a resposta se perde no caminho de volta para {to}.',
  '{name} answers that it failed, but the answer is lost on the way back to {to}.':
    '{name} responde que falhou, mas a resposta se perde no caminho de volta para {to}.',
  "The connection delivers {from}'s call to {to} a second time.":
    'A conexão entrega a chamada de {from} para {to} uma segunda vez.',
  '{name} stops waiting for {to}. That try keeps running there.':
    '{name} para de esperar {to}. Essa tentativa continua rodando lá.',
  '{name} will try {to} again.': '{name} vai tentar {to} de novo.',
  "{name} answers the read from before request {rid}'s write showed up.":
    '{name} responde a leitura de antes de a escrita da requisição {rid} aparecer.',
  '{name} does its part.': '{name} faz a parte dele.',
  '{name} charges the card again.': '{name} cobra o cartão de novo.',
  '{name} charges the card.': '{name} cobra o cartão.',
  '{name} refuses it: the same request is still being worked on.':
    '{name} recusa: a mesma requisição ainda está sendo processada.',
  '{name} has done this request already, so it answers with the first result.':
    '{name} já fez esta requisição, então responde com o primeiro resultado.',
  '{name} saves it and says so, but has not written it to disk yet.':
    '{name} salva e diz que salvou, mas ainda não gravou no disco.',
  '{name} says it is saved, but only holds it in memory.':
    '{name} diz que está salvo, mas só guarda em memória.',
  '{name} writes it to disk.': '{name} grava no disco.',
  "{name}'s copy reaches storage.": 'A cópia em {name} chega ao storage.',
  '{name} goes down before writing it to disk, so it is lost.':
    '{name} cai antes de gravar no disco, então se perde.',
  "{name}'s copy is lost {how}.": 'A cópia em {name} se perde {how}.',
  'The client hears it worked.': 'O client ouve que deu certo.',
  'The client hears it failed.': 'O client ouve que falhou.',
  '{name} finishes, but nobody is waiting for the answer.':
    '{name} termina, mas ninguém está esperando a resposta.',
  '{name} fails, but nobody is waiting for the answer.':
    '{name} falha, mas ninguém está esperando a resposta.',
  '{name} answers.': '{name} responde.',
  '{name} answers that it failed.': '{name} responde que falhou.',
  '{name} stops waiting for {to}, never having heard back.':
    '{name} para de esperar {to}, sem nunca ter recebido resposta.',
  'Every fault schedule was checked; with no faults that is {n} payment. Not checked: a payment the client was told failed that was charged anyway.':
    'Todas as combinações de falhas foram checadas; sem falhas isso dá {n} pagamento. Não checado: um pagamento que o client ouviu ter falhado mas que foi cobrado mesmo assim.',
  'Every fault schedule was checked; with no faults that is {n} payments. Not checked: a payment the client was told failed that was charged anyway.':
    'Todas as combinações de falhas foram checadas; sem falhas isso dá {n} pagamentos. Não checado: um pagamento que o client ouviu ter falhado mas que foi cobrado mesmo assim.',
  'Every fault schedule was checked; with no faults that is {n} write the client was told was saved.':
    'Todas as combinações de falhas foram checadas; sem falhas isso dá {n} escrita que o client ouviu estar salva.',
  'Every fault schedule was checked; with no faults that is {n} writes the client was told were saved.':
    'Todas as combinações de falhas foram checadas; sem falhas isso dá {n} escritas que o client ouviu estarem salvas.',
  'Every fault schedule was checked; with no faults that is {n} read from stores whose reads trail their writes.':
    'Todas as combinações de falhas foram checadas; sem falhas isso dá {n} leitura de stores cujas leituras ficam atrás das escritas.',
  'Every fault schedule was checked; with no faults that is {n} reads from stores whose reads trail their writes.':
    'Todas as combinações de falhas foram checadas; sem falhas isso dá {n} leituras de stores cujas leituras ficam atrás das escritas.',
  'Not every request was checked: this design sends more than the 1,048,576 requests one check can follow, and the ones after that were left out.':
    'Nem toda requisição foi checada: este design manda mais do que as 1.048.576 requisições que uma checagem consegue acompanhar, e as que vieram depois ficaram de fora.',
  'Nothing on the way to {parts} sends a call again, and no connection was tried delivering a call twice, so nothing tried could charge twice. Turn on retries before it, or let the search deliver requests twice, to test it.':
    'Nada no caminho até {parts} manda uma chamada de novo, e nenhuma conexão foi testada entregando uma chamada duas vezes, então nada do que foi tentado poderia cobrar duas vezes. Ligue retries antes dele, ou deixe a busca entregar requisições duas vezes, pra testar.',
  'Nothing in the design says a write is saved before it is any more, so no saved write can be lost this way.':
    'Nada no design diz mais que uma escrita está salva antes de estar, então nenhuma escrita salva pode se perder desse jeito.',
  'Nothing in the design holds jobs for workers any more, so no job can be lost this way.':
    'Nada no design guarda mais jobs pros workers, então nenhum job pode se perder desse jeito.',
  'No store in the design serves reads that trail its writes any more, so no read can miss a write this way.':
    'Nenhum store do design serve mais leituras atrasadas em relação às escritas, então nenhuma leitura pode perder uma escrita desse jeito.',
  'No part of the design can charge money any more.':
    'Nenhuma parte do design cobra dinheiro mais.',
  'That traffic source is gone.': 'Essa origem de tráfego não existe mais.',

  /* ---- dicas do inspector ---- */
  'More about {name}': 'Mais sobre {name}',
  'Same average, but requests come in {clumps}.':
    'A mesma média, mas as requisições chegam em {clumps}.',
  clumps: 'blocos',
  'Once a cycle, a {herd} of callers piles in on top of the normal rate.':
    'Uma vez por ciclo, uma {herd} de chamadores chega por cima da taxa normal.',
  herd: 'manada',
  'That is {s} seconds of normal traffic arriving within {ms}.':
    'Isso é {s} segundos de tráfego normal chegando em até {ms}.',
  'That is {s} seconds of normal traffic arriving in one instant.':
    'Isso é {s} segundos de tráfego normal chegando num único instante.',
  'The hottest of the 64 keys gets {share} of requests, and a sharded store sends all of them to one partition.':
    'A chave mais quente das 64 recebe {share} das requisições, e um store com shards manda todas elas pra uma partição.',
  'Each caller first waits a random delay of up to {ms}, so the herd arrives spread out.':
    'Cada chamador espera antes um atraso aleatório de até {ms}, então a manada chega espalhada.',
  'Every one of the 64 keys is equally likely, about 1.6% of requests each.':
    'Todas as 64 chaves são igualmente prováveis, cerca de 1,6% das requisições cada.',
  'Every caller fires in the same millisecond.':
    'Todo chamador dispara no mesmo milissegundo.',
  'The same rate the whole time.': 'A mesma taxa o tempo todo.',
  'Climbs from nothing to the full rate over one cycle, then holds.':
    'Sobe do zero até a taxa cheia ao longo de um ciclo, e depois se mantém.',
  'Quiet, then 4× for a moment. The average is about half the offered load.':
    'Calmo, depois 4× por um momento. A média fica em torno da metade da carga oferecida.',
  'A quiet night and a busy afternoon, from a quarter of the rate to twice it.':
    'Uma noite calma e uma tarde movimentada, de um quarto da taxa até o dobro dela.',
  'How long the climb to the full rate takes.':
    'Quanto tempo leva a subida até a taxa cheia.',
  'Time from one spike to the next.': 'Tempo de um pico até o próximo.',
  'One whole simulated day.': 'Um dia simulado inteiro.',
  'Time from one herd to the next. The first lands one cycle in.':
    'Tempo de uma manada até a próxima. A primeira chega depois de um ciclo.',
  'How many copies of this component are running. An autoscaler adds and removes these.':
    'Quantas cópias deste componente estão rodando. Um autoscaler adiciona e remove essas cópias.',
  'How many requests one instance works on at once. Total slots = instances × this.':
    'Quantas requisições uma instance atende ao mesmo tempo. Total de slots = instances × isto.',
  'Each cache or CDN rolls this chance on its own. Two at 80% leave about 4% of traffic for whatever is behind them, because the chances multiply.':
    'Cada cache ou CDN sorteia essa chance por conta própria. Dois a 80% deixam uns 4% do tráfego pro que está atrás deles, porque as chances se multiplicam.',
  'Read-only copies behind the primary. They add read capacity only; every write still goes through the one primary.':
    'Cópias só de leitura atrás do primário. Elas só adicionam capacidade de leitura; toda escrita continua passando pelo único primário.',
  'How many partitions the data is split across. A key goes to exactly one of them.':
    'Em quantas partições os dados são divididos. Uma chave vai pra exatamente uma delas.',
  'How many requests one partition works on at once. A hot key can only ever use its own shard’s slots.':
    'Quantas requisições uma partição atende ao mesmo tempo. Uma hot key só consegue usar os slots do próprio shard.',
  'Clumps come further apart, so the average rate stays the same.':
    'Os blocos chegam mais espaçados, então a taxa média continua a mesma.',
  'How many regions exist in total. Only one of them serves traffic at a time; which one is a separate number, below.':
    'Quantas regiões existem no total. Só uma delas atende tráfego por vez; qual delas é outro número, abaixo.',
  'Which region is serving right now, not how many exist. Change it to move service without crashing anything.':
    'Qual região está atendendo agora, não quantas existem. Mude pra trocar o atendimento sem derrubar nada.',
  'How long requests fail while traffic moves to the next region. Nothing is served in that window, however many healthy regions are left.':
    'Por quanto tempo as requisições falham enquanto o tráfego vai pra próxima região. Nada é atendido nessa janela, não importa quantas regiões saudáveis sobrem.',
  'Extra time a write pays to update the index. Searches never pay it.':
    'Tempo extra que uma escrita paga pra atualizar o índice. As buscas nunca pagam isso.',
  'How long before a new write shows up in searches. This is the refresh interval; searches inside it read the old index.':
    'Quanto tempo até uma escrita nova aparecer nas buscas. É o intervalo de refresh; as buscas dentro dele leem o índice antigo.',
  'Extra time a range query pays to scan and aggregate. Appends never pay it.':
    'Tempo extra que uma range query paga pra varrer e agregar. Os appends nunca pagam isso.',
  'How many hops each query walks. Every extra hop multiplies the work by about 3, so depth 3 costs 9× depth 1.':
    'Quantos saltos cada consulta percorre. Cada salto a mais multiplica o trabalho por uns 3, então profundidade 3 custa 9× a profundidade 1.',
  'How close to perfect the search must be. Cost scales with 1 / (1 - recall): the last percent costs more than everything before it.':
    'O quão perto da perfeição a busca precisa chegar. O custo cresce com 1 / (1 - recall): o último ponto percentual custa mais que tudo antes dele.',
  'The most one consumer group can work on in parallel. A message lands in one partition by key, and a group takes one message per partition at a time.':
    'O máximo que um consumer group consegue processar em paralelo. Uma mensagem cai numa partição pela chave, e um grupo pega uma mensagem por partição de cada vez.',
  'How long each accepted connection occupies a slot. Held connections settle at rate × lifetime, which is the number that fills up.':
    'Por quanto tempo cada conexão aceita ocupa um slot. As conexões abertas se estabilizam em taxa × tempo de vida, que é o número que enche.',
  'Failures in a row before the proxy stops calling it for a while. Simpler than the breaker on purpose; this is how sidecar outlier detection works.':
    'Falhas seguidas antes de o proxy parar de chamá-lo por um tempo. Mais simples que o breaker de propósito; é assim que o outlier detection de um sidecar funciona.',
  'How long a finished instance waits, warm, before the platform reclaims it. Shorter keep-warm means more cold starts on the next burst.':
    'Quanto tempo uma instance que terminou espera, aquecida, antes de a plataforma recolher. Um keep-warm mais curto significa mais cold starts na próxima rajada.',
  'Past it requests are refused at once; a lambda has no line to wait in.':
    'Passando disso as requisições são recusadas na hora; uma lambda não tem fila pra esperar.',
  'The size of the pool. Roughly this divided by the dependency’s latency in seconds is the most it admits each second.':
    'O tamanho do pool. Mais ou menos isto dividido pela latência da dependência em segundos é o máximo que ele admite por segundo.',
  'Reject fails immediately. Wait holds a request until a connection opens, or its acquire timeout expires.':
    'Reject falha na hora. Wait segura a requisição até abrir uma conexão, ou até o acquire timeout expirar.',
  'Time between the ack and the flush landing. Everything inside this window is lost if the node crashes.':
    'Tempo entre a confirmação e a gravação de fato. Tudo dentro dessa janela se perde se o nó cair.',
  'Derived from the request key, so the same caller is always the same priority. If a client skews its keys, its busiest caller sits in one tier and this share drifts.':
    'Vem da chave da requisição, então o mesmo chamador tem sempre a mesma prioridade. Se um client concentra as chaves, o chamador mais ativo fica numa faixa só e essa parcela se desloca.',
  'Low-priority requests must leave this share of tokens untouched. That is why they are cut first.':
    'Requisições de baixa prioridade precisam deixar essa parcela de tokens intocada. É por isso que elas são cortadas primeiro.',
  'Each write waits this long for every write already in progress. Adding instances does not shorten this wait.':
    'Cada escrita espera esse tempo por cada escrita já em andamento. Adicionar instances não encurta essa espera.',
  'Keys map onto 8 prefixes. Evenly spread traffic sustains 8× this; a hot prefix gets exactly 1× and then slowdowns, however idle the pool is.':
    'As chaves caem em 8 prefixos. Um tráfego bem espalhado aguenta 8× isto; um prefixo quente recebe exatamente 1× e depois slowdowns, por mais ocioso que o pool esteja.',
  'The quality ladder. Storage behind the farm sees this many uploads per job, so its write load is this times the job rate.':
    'A escada de qualidades. O storage atrás da fazenda recebe esse número de uploads por job, então a carga de escrita dele é isto vezes a taxa de jobs.',
  'A request that runs past this is killed at the edge and sent to the origin anyway. Heavier edge code blows the budget more often.':
    'Uma requisição que passa disso é encerrada na borda e mandada pra origem mesmo assim. Código mais pesado na borda estoura o orçamento com mais frequência.',
  'A slot here is a held connection, not a request in service. Held connections settle at connect rate × lifetime, which is the number that fills up.':
    'Um slot aqui é uma conexão aberta, não uma requisição sendo atendida. As conexões abertas se estabilizam em taxa de conexão × tempo de vida, que é o número que enche.',
  'The buffer is memory: how many acknowledged writes may sit dirty at once. It is not a thread count.':
    'O buffer é memória: quantas escritas confirmadas podem ficar pendentes ao mesmo tempo. Não é um número de threads.',
  'How far back the log keeps messages. A consumer group that falls further behind than this skips ahead, and the skipped messages are lost to it.':
    'Até quanto tempo atrás o log guarda mensagens. Um consumer group que fica mais atrasado que isso pula pra frente, e as mensagens puladas se perdem pra ele.',

  /* ---- falhas no inspector ---- */
  'Stops it completely until you press Fix. Work it was holding is lost.':
    'Para completamente até você apertar Fix. O trabalho que ele segurava se perde.',
  'Stops it, then it starts again by itself. Work in progress is lost.':
    'Para, e depois volta sozinho. O trabalho em andamento se perde.',
  'So are the writes it said were saved but had not written to disk yet.':
    'As escritas que ele disse estarem salvas mas que ainda não tinham ido pro disco também.',
  'Stops one of its {n} machines. The work on that machine is lost, and the other {rest} keep serving with fewer slots between them.':
    'Para uma das {n} máquinas. O trabalho nessa máquina se perde, e as outras {rest} continuam atendendo com menos slots entre elas.',
  'Every request takes that many times longer to handle.':
    'Toda requisição leva essa quantidade de vezes mais pra ser atendida.',
  'It does no work of its own that takes time, so there is nothing here to slow down. Try it on a component that handles requests.':
    'Ele não faz nenhum trabalho próprio que leve tempo, então não tem nada aqui pra deixar mais lento. Tente num componente que atende requisições.',
  'It freezes for that long, then carries on by itself. A long garbage collection pause stalls a program the same way. It returns no errors itself, but callers that give up waiting fail or send the same request again.':
    'Ele congela por esse tempo e depois continua sozinho. Uma pausa longa de garbage collection trava um programa do mesmo jeito. Ele mesmo não devolve erros, mas quem desiste de esperar falha ou manda a mesma requisição de novo.',
  'It stays up, but that share of its answers are errors.':
    'Ele continua no ar, mas essa parcela das respostas é erro.',

  /* ---- configurações ---- */
  Language: 'Idioma',
  'Translates the explanations. Technical terms stay as they are on screen. Changing it reloads the page.':
    'Traduz as explicações. Os termos técnicos ficam como aparecem na tela. Mudar o idioma recarrega a página.',
};
