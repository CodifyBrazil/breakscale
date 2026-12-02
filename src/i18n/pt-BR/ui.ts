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

  /* ---- configurações ---- */
  Language: 'Idioma',
  'Translates the explanations. Technical terms stay as they are on screen. Changing it reloads the page.':
    'Traduz as explicações. Os termos técnicos ficam como aparecem na tela. Mudar o idioma recarrega a página.',
};
