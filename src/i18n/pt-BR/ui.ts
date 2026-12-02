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

  /* ---- configurações ---- */
  Language: 'Idioma',
  'Translates the explanations. Technical terms stay as they are on screen. Changing it reloads the page.':
    'Traduz as explicações. Os termos técnicos ficam como aparecem na tela. Mudar o idioma recarrega a página.',
};
