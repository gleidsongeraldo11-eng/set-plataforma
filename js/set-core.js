/* ============================================================
   SET — núcleo compartilhado (dados fictícios + chrome do site)
   Nada aqui acessa o app oficial, o Supabase ou qualquer banco.
   ============================================================ */
(function (w) {
  'use strict';

  const LOGO = '<svg viewBox="0 0 705 330" aria-hidden="true"><g fill="currentColor"><path d="M 207 78 L 133 78 L 133 70 C 133 59 125 55 107 55 C 89 55 77 60 77 72 C 77 84 92 88 128 96 C 182 108 210 128 210 174 C 210 225 176 250 105 250 C 33 250 0 225 0 175 L 0 158 L 74 158 L 74 175 C 74 188 84 194 105 194 C 126 194 137 188 137 176 C 137 164 122 158 86 150 C 32 138 0 117 0 73 C 0 23 34 0 105 0 C 177 0 207 23 207 64 Z"/><path d="M 222 0 L 402 0 L 402 64 L 296 64 L 296 96 L 386 96 L 386 158 L 296 158 L 296 194 L 402 194 L 402 250 L 222 250 Z"/><path d="M 412 0 L 705 0 L 705 64 L 596 64 L 596 250 L 521 250 L 521 64 L 412 64 Z"/></g></svg>';

  const NAV = [
    ['index.html', 'Início'],
    ['ecossistema.html', 'Ecossistema'],
    ['modulos.html', 'Experiências'],
    ['atleta.html', 'Atleta'],
    ['comissao.html', 'Comissão'],
    ['intelligence.html', 'Intelligence'],
    ['planos.html', 'Planos'],
    ['modalidades.html', 'Modalidades'],
  ];

  /* ---------------- status de produto ---------------- */
  const ST = {
    live: { t: 'Disponível', c: 'badge--live', d: 'Em uso no SET oficial.' },
    dev: { t: 'Em desenvolvimento', c: 'badge--dev', d: 'Existe em versão inicial ou experimental, sem garantia de lançamento nesta forma.' },
    plan: { t: 'Planejado', c: 'badge--plan', d: 'Conceito definido, ainda sem data de lançamento.' },
    tbd: { t: 'A confirmar', c: 'badge--tbd', d: 'Depende de validação antes de ser oferecido.' }
  };

  /* ---------------- ecossistema ---------------- */
  const MODULES = [
    { id: 'gestao', n: 'Gestão esportiva', st: 'live', grp: 'Gestão',
      d: 'Cadastro de atletas, grupos de treino, comissão técnica com permissões por função e histórico da equipe.',
      aud: 'Treinador, gestor, clube e associação',
      f: ['Atletas com faixa, categoria e grupo', 'Permissões por função', 'Histórico de mudanças de grupo'],
      b: 'Uma base só, sem planilha paralela.', plan: 'SET Geral Básico', demo: 'comissao.html' },
    { id: 'monitoramento', n: 'Monitoramento', st: 'live', grp: 'Performance',
      d: 'Relação entre carga aguda e crônica, strain semanal e alertas do que mudou no atleta.',
      aud: 'Preparador físico e treinador',
      f: ['Carga aguda:crônica', 'Strain semanal', 'Alertas por atleta'],
      b: 'Enxergar a sobrecarga antes que ela vire lesão.', plan: 'SET Geral Básico', demo: 'comissao.html' },
    { id: 'avaliacao', n: 'Avaliação física', st: 'live', grp: 'Performance',
      d: 'Bateria de avaliação com composição corporal, saltos, resistência de força, FSKTM e dobras cutâneas.',
      aud: 'Preparador físico e fisioterapeuta',
      f: ['Protocolos comparáveis', 'Histórico por atleta', 'Exportação de resultados'],
      b: 'Comparar o atleta com ele mesmo, não com a média.', plan: 'SET Geral Básico', demo: 'comissao.html' },
    { id: 'care', n: 'SET Care', st: 'live', grp: 'Saúde',
      d: 'O ambiente de cuidado do atleta: anamnese, avaliação clínica, plano individual, tarefas, consultas e orientações à comissão técnica, reunindo nutrição e fisioterapia.',
      aud: 'Nutricionista, fisioterapeuta e equipe técnica',
      f: ['Anamnese e avaliação clínica', 'Plano individual e tarefas', 'Orientações à equipe técnica'],
      b: 'O cuidado do atleta organizado em um só prontuário esportivo.', plan: 'SET Geral Básico', demo: 'comissao.html' },
    { id: 'nutricao', n: 'Nutrição', st: 'live', grp: 'Saúde',
      d: 'Pesagens, composição corporal, anotações nutricionais, plano alimentar e diário do atleta (SET Nutri).',
      aud: 'Nutricionista',
      f: ['Pesagens e controle de categoria', 'Plano individual', 'Diário do atleta'],
      b: 'Chegar na pesagem sem susto.', plan: 'SET Geral Básico', demo: 'comissao.html' },
    { id: 'fisioterapia', n: 'Fisioterapia', st: 'live', grp: 'Saúde',
      d: 'Registro de dor, lesão, reabilitação e liberação de treino (SET Physio).',
      aud: 'Fisioterapeuta',
      f: ['Mapa de dor por região', 'Plano de reabilitação', 'Liberação de treino'],
      b: 'A comissão sabe o que o atleta pode fazer hoje.', plan: 'SET Geral Básico', demo: 'comissao.html' },
    { id: 'jump', n: 'SET Jump', st: 'live', grp: 'Tecnologia',
      d: 'Registro de salto com contramovimento (CMJ) com comparação ao histórico do próprio atleta.',
      aud: 'Preparador físico',
      f: ['Melhor salto e média recente', 'Comparação com o normal do atleta', 'Uso como prontidão do dia'],
      b: 'Um número simples de acompanhar, todo dia.', plan: 'SET Geral Básico', demo: 'modulos.html#jump' },
    { id: 'scout', n: 'SET Scout', st: 'live', grp: 'Análise',
      d: 'Scout de luta com notas técnicas e táticas, perfil de adversário, ranking e comparação entre atletas.',
      aud: 'Analista de desempenho e treinador',
      f: ['Scout luta a luta', 'Ranking e comparação', 'Perfil do adversário'],
      b: 'Estudar o oponente com método.', plan: 'SET Geral Avançado', demo: 'modulos.html#scout' },
    { id: 'tv', n: 'SET TV', st: 'dev', grp: 'Conteúdo',
      d: 'Biblioteca de vídeos de lutas e competições da equipe, com permissão de envio por função.',
      aud: 'Equipe técnica e atletas',
      f: ['Acervo de lutas', 'Permissão de colaborador', 'Organização por atleta e evento'],
      b: 'O vídeo do time fica no time.', plan: 'A confirmar', demo: 'modulos.html#tv' },
    { id: 'play', n: 'SET Play', st: 'dev', grp: 'Conteúdo',
      d: 'Plataforma de conteúdos com trilhas, videoaulas e clipes, com liberação por regra e progresso do atleta.',
      aud: 'Atleta e equipe técnica',
      f: ['Trilhas e capítulos', 'Liberação imediata, manual ou agendada', 'Anotações e dúvidas do atleta'],
      b: 'Treino fora do tatame também é treino.', plan: 'A confirmar', demo: 'modulos.html#play' },
    { id: 'connect', n: 'SET Connect', st: 'live', grp: 'Comunicação',
      d: 'Comunicação entre comissão e atletas: lembretes, fila de envio, consentimento e registro do que foi combinado.',
      aud: 'Comissão técnica',
      f: ['Lembretes de treino e check-in', 'Fila com confirmação de envio', 'Bloqueio de temas de saúde'],
      b: 'Avisar o time sem perder o fio.', plan: 'SET Geral Avançado', demo: 'modulos.html#connect' },
    { id: 'motion', n: 'SET Motion', st: 'live', grp: 'Tecnologia', exp: true,
      d: 'Análise de movimento por vídeo: marcações corporais, ângulos articulares e gráficos. A análise fica no dispositivo do usuário na versão experimental.',
      aud: 'Preparador físico e fisioterapeuta',
      f: ['Marcação de pontos corporais', 'Ângulos articulares por quadro', 'Gráfico do movimento'],
      b: 'Ver o movimento, não só o resultado.', plan: 'Distribuição a confirmar', demo: 'modulos.html#motion' },
    { id: 'ai', n: 'SET AI', st: 'dev', grp: 'Inteligência',
      d: 'Apoio à organização de informação: leitura de dados já registrados, sugestões de comunicação e relatórios.',
      aud: 'Comissão técnica',
      f: ['Sugestão de mensagens por atleta', 'Resumo de dados registrados', 'Bloqueio de temas sensíveis'],
      b: 'Menos tempo montando relatório.', plan: 'Elegível conforme o plano', demo: 'modulos.html#ai' },
    { id: 'reaction', n: 'SET Reaction', st: 'dev', grp: 'Tecnologia',
      d: 'Teste de tempo de reação a um estímulo visual. Experimento de interface, sem validação científica.',
      aud: 'Preparador físico (uso experimental)',
      f: ['Estímulo visual aleatório', 'Tempo de resposta em ms', 'Histórico da sessão'],
      b: 'Explorar resposta simples em segundos.', plan: 'Não definido', demo: 'modulos.html#reaction' },
    { id: 'student', n: 'SET Student', st: 'dev', grp: 'Educação',
      d: 'Ambiente de estudo com biblioteca científica, anatomia interativa, laboratório virtual e trilhas por área de conhecimento.',
      aud: 'Estudantes com vínculo acadêmico',
      f: ['Biblioteca e glossário', 'Anatomia e biomecânica', 'Trilhas e questionários'],
      b: 'Estudar com o vocabulário do esporte.', plan: 'SET Student (gratuito)', demo: 'student.html' },
    { id: 'jump-pro', n: 'SET Jump Pro 2', st: 'plan', grp: 'Tecnologia',
      d: 'Evolução do SET Jump com plataforma de contato e leitura mais precisa, prevista para depois da validação do equipamento.',
      aud: 'Preparador físico',
      f: ['Plataforma de contato', 'Leitura com maior precisão', 'Séries de saltos'],
      b: 'Medir com menos margem de erro.', plan: 'Previsto no Geral Básico e Avançado, após validação', demo: 'intelligence.html' },
    { id: 'api', n: 'SET API', st: 'plan', grp: 'Inteligência',
      d: 'Acesso programático aos dados da equipe para integrar com sistemas próprios do clube.',
      aud: 'Clubes e centros de treinamento',
      f: ['Leitura de dados autorizados', 'Integração com sistemas do clube', 'Controle de permissão por chave'],
      b: 'O SET conversa com o que você já usa.', plan: 'SET Geral Avançado, após disponibilização', demo: null },
    { id: 'profissional', n: 'SET Profissional', st: 'plan', grp: 'Gestão',
      d: 'Projeto de marketplace esportivo: perfil profissional, divulgação de serviços, agenda e comunicação.',
      aud: 'Profissional de saúde e desempenho',
      f: ['Perfil e serviços', 'Agenda', 'Relatórios'],
      b: 'Aproximar profissional e atleta.', plan: 'SET Profissional', demo: null }
  ];

  /* ---------------- planos ---------------- */
  const PLANS = [
    { id: 'atleta-base', n: 'SET Atleta Base', p: 39.90, pa: 31.92, unit: '/mês', who: 'Atleta nível nacional',
      d: 'Para o atleta que quer organizar o próprio perfil e histórico competitivo nacional.',
      f: ['Perfil esportivo', 'Histórico competitivo nacional', 'Rankings nacionais', 'IA conforme funcionalidades elegíveis'],
      not: ['Rankings internacionais', 'Histórico de lutas internacional'] },
    { id: 'atleta-pro', n: 'SET Atleta Pro', p: 79.90, pa: 63.92, unit: '/mês', who: 'Atleta nível internacional',
      d: 'Para quem compete fora do país e precisa do histórico completo.',
      f: ['Tudo do Atleta Base', 'Rankings internacionais', 'Histórico de lutas', 'Acompanhamento de competições', 'Simulação de chaves e inscritos, quando disponíveis', 'Inteligência artificial'],
      not: [] },
    { id: 'geral-basico', n: 'SET Geral Básico', p: 249, pa: 199.20, unit: '/mês', who: 'Equipe até 25 atletas', incl: 25,
      d: 'A gestão da equipe com performance, saúde e avaliação no mesmo lugar.',
      f: ['Gestão esportiva e da comissão', 'Planejamento e treinamentos', 'Check-ins', 'Monitoramento', 'Avaliações', 'SET Jump', 'SET Jump Pro 2 previsto, após validação'],
      not: ['SET Connect', 'SET API'] },
    { id: 'geral-avancado', n: 'SET Geral Avançado', p: 449, pa: 359.20, unit: '/mês', who: 'Equipe até 60 atletas', incl: 60,
      d: 'Tudo do Básico, mais comunicação com o atleta e integração.',
      f: ['Tudo do Geral Básico', 'SET Connect', 'SET API, após disponibilização', 'Recursos avançados de gestão', 'Automações autorizadas', 'SET Jump Pro 2 previsto, após validação'],
      not: [] },
    { id: 'profissional', n: 'SET Profissional', p: 49.90, pa: 39.92, unit: '/mês', who: 'Preparador, fisio, nutri, analista',
      d: 'Projeto de marketplace esportivo para o profissional divulgar serviços e atender atletas.',
      f: ['Perfil profissional', 'Divulgação de serviços', 'Gestão de atletas', 'Agenda', 'Comunicação', 'Relatórios', 'Inteligência artificial'],
      not: [], note: 'Comissão futura de 10% sobre serviços intermediados, não aplicável até aprovação e implantação.' },
    { id: 'student', n: 'SET Student', p: 0, unit: 'gratuito', who: 'Estudante e educador',
      d: 'Ambiente educacional gratuito para estudantes com vínculo comprovado.',
      f: ['Biblioteca científica', 'Anatomia interativa', 'Trilhas de aprendizagem', 'Questionários e glossário'],
      not: ['Recursos de gestão de equipe'] }
  ];

  /* ---------------- atletas fictícios ---------------- */
  const ATHLETES = [
    { n: 'Aline Souza', g: 'Adulto', c: '-57 kg', f: 'Pena', a: 21, load: 1.18, ready: 88, sleep: 4, pain: 0, jump: 34.2, grp: 'Competição' },
    { n: 'Bruno Lima', g: 'Adulto', c: '-68 kg', f: 'Leve', a: 24, load: 1.42, ready: 71, sleep: 2, pain: 2, jump: 41.0, grp: 'Competição' },
    { n: 'Carla Nunes', g: 'Adulto', c: '-49 kg', f: 'Mosca', a: 19, load: 1.05, ready: 92, sleep: 5, pain: 0, jump: 30.8, grp: 'Competição' },
    { n: 'Diego Alves', g: 'Adulto', c: '-80 kg', f: 'Médio', a: 26, load: 1.55, ready: 63, sleep: 2, pain: 3, jump: 44.6, grp: 'Competição' },
    { n: 'Elisa Prado', g: 'Juvenil', c: '-55 kg', f: 'Pena', a: 17, load: 1.12, ready: 84, sleep: 4, pain: 1, jump: 31.4, grp: 'Base' },
    { n: 'Felipe Rocha', g: 'Juvenil', c: '-63 kg', f: 'Leve', a: 16, load: 0.96, ready: 90, sleep: 5, pain: 0, jump: 36.1, grp: 'Base' },
    { n: 'Gabriela Reis', g: 'Adulto', c: '-67 kg', f: 'Médio', a: 22, load: 1.31, ready: 77, sleep: 3, pain: 1, jump: 33.0, grp: 'Competição' },
    { n: 'Henrique Dias', g: 'Juvenil', c: '-73 kg', f: 'Médio', a: 17, load: 1.24, ready: 80, sleep: 4, pain: 0, jump: 39.7, grp: 'Base' },
    { n: 'Isabela Mota', g: 'Adulto', c: '-46 kg', f: 'Mosca', a: 20, load: 1.09, ready: 86, sleep: 4, pain: 0, jump: 29.5, grp: 'Competição' },
    { n: 'João Victor', g: 'Adulto', c: '-87 kg', f: 'Pesado', a: 25, load: 1.47, ready: 68, sleep: 3, pain: 2, jump: 42.3, grp: 'Competição' },
    { n: 'Karina Lopes', g: 'Juvenil', c: '-52 kg', f: 'Pena', a: 15, load: 0.88, ready: 94, sleep: 5, pain: 0, jump: 28.7, grp: 'Base' },
    { n: 'Lucas Freire', g: 'Adulto', c: '-58 kg', f: 'Pena', a: 23, load: 1.36, ready: 74, sleep: 3, pain: 1, jump: 35.8, grp: 'Competição' }
  ];

  /* ---------------- modalidades ---------------- */
  const SPORTS = [
    { id: 'taekwondo', n: 'Taekwondo', img: 'https://set-plataforma-teste.vercel.app/img/hero.jpg', st: 'live',
      d: 'A modalidade em que o SET nasceu e onde o produto está em uso.',
      uses: ['Check-in e prontidão antes do treino', 'Controle de peso de categoria', 'Scout de luta e análise de adversário'] },
    { id: 'judo', n: 'Judô', img: 'https://set-plataforma-teste.vercel.app/img/judo.jpg', st: 'plan',
      d: 'Projeções, pegada e controle de solo pedem leitura de carga e vídeo com ângulos diferentes do combate em pé.',
      uses: ['Scout de pegada e transição para o solo', 'Monitoramento de carga em treino de uchikomi', 'Avaliação de potência de quadril'] },
    { id: 'karate', n: 'Karatê', img: 'https://set-plataforma-teste.vercel.app/img/karate.jpg', st: 'plan',
      d: 'Kata e kumite têm demandas distintas: precisão de movimento em uma, tempo de reação na outra.',
      uses: ['Análise de movimento para kata', 'Tempo de reação para kumite', 'Planejamento por fase de temporada'] },
    { id: 'futebol', n: 'Futebol', img: 'https://set-plataforma-teste.vercel.app/img/futebol.jpg', st: 'plan',
      d: 'Volume alto de jogos e viagens exige controle de carga individual dentro do coletivo.',
      uses: ['Carga por atleta na semana de jogo', 'Prontidão no dia seguinte à partida', 'Retorno ao jogo após lesão'] },
    { id: 'futsal', n: 'Futsal', img: 'https://set-plataforma-teste.vercel.app/img/arena.jpg', st: 'plan',
      d: 'Muitas mudanças de direção e aceleração curta: a carga neuromuscular pesa mais que a distância.',
      uses: ['Salto e aterrissagem', 'Carga em semana de dois jogos', 'Avaliação de assimetria'] },
    { id: 'voleibol', n: 'Voleibol', img: 'https://set-plataforma-teste.vercel.app/img/volei.jpg', st: 'plan',
      d: 'Salto é o gesto central: acompanhar CMJ e aterrissagem diz muito sobre o risco de sobrecarga.',
      uses: ['SET Jump no ciclo semanal', 'Volume de saltos por treino', 'Prontidão antes de jogo'] }
  ];

  /* ---------------- utilitários ---------------- */
  const $ = (s, r) => (r || document).querySelector(s);
  const $$ = (s, r) => Array.from((r || document).querySelectorAll(s));
  const brl = n => n.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
  const num = (n, d = 1) => n.toLocaleString('pt-BR', { minimumFractionDigits: d, maximumFractionDigits: d });
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const store = {
    get(k, d) { try { const v = localStorage.getItem('set.' + k); return v ? JSON.parse(v) : d } catch (e) { return d } },
    set(k, v) { try { localStorage.setItem('set.' + k, JSON.stringify(v)) } catch (e) {} }
  };

  /* ---------------- chrome ---------------- */
  const current = (location.pathname.split('/').pop() || 'index.html');

  function topbar(theme) {
    const light = theme === 'light';
    return `<a class="skip" href="#main">Ir para o conteúdo</a>
<header class="top ${light ? 'top--light' : ''}" id="top">
  <div class="wrap">
    <a class="logo" href="index.html" aria-label="SET, página inicial">
      ${LOGO}<span class="tagline">A evolução do esporte</span>
    </a>
    <nav class="navlinks" aria-label="Navegação principal">
      ${NAV.map(([h, t]) => `<a href="${h}"${h === current ? ' aria-current="page"' : ''}>${t}</a>`).join('')}
      <a href="admin.html" style="opacity:.45">Admin</a>
    </nav>
    <div class="actions">
      <a class="btn btn--sm ${light ? 'btn--ink' : 'btn--white'}" href="planos.html#interest">Quero o SET</a>
      <button class="burger" id="burger" aria-label="Abrir menu" aria-expanded="false" aria-controls="sheet"><span></span></button>
    </div>
  </div>
</header>
<div class="sheet" id="sheet" role="dialog" aria-modal="true" aria-label="Menu">
  ${NAV.map(([h, t]) => `<a href="${h}">${t}</a>`).join('')}
  <a href="admin.html">Admin</a>
  <div class="sheet-foot">
    <a class="btn btn--white btn--block" href="planos.html#interest">Quero o SET</a>
    <a class="btn btn--ghost btn--block" href="https://kihap-tpf.vercel.app/site/">Entrar no app</a>
  </div>
</div>`;
  }

  function footer() {
    return `<footer>
  <div class="wrap">
    <div class="foot">
      <div>
        <a class="logo" href="index.html" aria-label="SET">${LOGO}</a>
        <p>Inteligência esportiva para atletas, treinadores e equipes. A evolução do esporte.</p>
      </div>
      <div>
        <h5>Produto</h5>
        <ul>
          <li><a href="ecossistema.html">Ecossistema</a></li>
          <li><a href="modulos.html">Experiências</a></li>
          <li><a href="intelligence.html">SET Intelligence</a></li>
          <li><a href="student.html">SET Student</a></li>
        </ul>
      </div>
      <div>
        <h5>Comercial</h5>
        <ul>
          <li><a href="planos.html">Planos</a></li>
          <li><a href="planos.html#calc">Calculadora</a></li>
          <li><a href="planos.html#compare">Comparador</a></li>
          <li><a href="planos.html#interest">Solicitar acesso</a></li>
        </ul>
      </div>
      <div>
        <h5>SET</h5>
        <ul>
          <li><a href="embaixador.html">Seja embaixador</a></li>
          <li><a href="modalidades.html">Modalidades</a></li>
          <li><a href="https://kihap-tpf.vercel.app/site/">Entrar no app</a></li>
          <li><a href="admin.html">Área administrativa</a></li>
        </ul>
      </div>
    </div>
    <div class="foot__bottom">
      <span>SET · Sports · Evolution · Technology</span>
      <span>WhatsApp <a href="https://wa.me/5584920079552" target="_blank" rel="noopener">(84) 92007-9552</a> · <a href="mailto:setinteligenciaesportiva@gmail.com">setinteligenciaesportiva@gmail.com</a></span>
      <span>Projeto de apresentação. Demonstrações com dados fictícios.</span>
    </div>
  </div>
</footer>`;
  }

  function mountChrome() {
    const theme = document.body.dataset.theme;
    const headerSlot = $('#site-top');
    if (headerSlot) headerSlot.outerHTML = topbar(theme);
    const footSlot = $('#site-foot');
    if (footSlot) footSlot.outerHTML = footer();

    const top = $('.top');
    if (top && !top.classList.contains('top--light')) {
      const onScroll = () => top.classList.toggle('scrolled', w.scrollY > 40);
      onScroll(); w.addEventListener('scroll', onScroll, { passive: true });
    }

    const burger = $('#burger'), sheet = $('#sheet');
    if (burger && sheet) {
      const close = () => { sheet.classList.remove('open'); burger.setAttribute('aria-expanded', 'false'); document.body.style.overflow = ''; };
      burger.addEventListener('click', () => {
        const open = sheet.classList.toggle('open');
        burger.setAttribute('aria-expanded', String(open));
        document.body.style.overflow = open ? 'hidden' : '';
      });
      sheet.addEventListener('click', e => { if (e.target.closest('a')) close(); });
      document.addEventListener('keydown', e => { if (e.key === 'Escape' && sheet.classList.contains('open')) { close(); burger.focus(); } });
    }

    // reveal
    const io = 'IntersectionObserver' in w ? new IntersectionObserver(entries => {
      entries.forEach(en => { if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target) } });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.12 }) : null;
    $$('.rv').forEach(el => io ? io.observe(el) : el.classList.add('in'));

    // ano
    $$('[data-year]').forEach(el => el.textContent = new Date().getFullYear());
  }

  /* ---------------- toast ---------------- */
  let toastEl;
  function toast(msg) {
    if (!toastEl) { toastEl = document.createElement('div'); toastEl.className = 'toast'; toastEl.setAttribute('role', 'status'); document.body.appendChild(toastEl) }
    toastEl.textContent = msg; toastEl.classList.add('on');
    clearTimeout(toast._t);
    toast._t = setTimeout(() => toastEl.classList.remove('on'), 3400);
  }

  /* ---------------- modal ---------------- */
  function modal(title, bodyHTML) {
    let m = $('#site-modal');
    if (!m) {
      m = document.createElement('div');
      m.id = 'site-modal'; m.className = 'modal'; m.setAttribute('role', 'dialog'); m.setAttribute('aria-modal', 'true');
      m.innerHTML = '<div class="modal__box"><div class="modal__head"><h3 id="m-title" style="font-size:clamp(19px,2vw,24px)"></h3><button class="modal__x" aria-label="Fechar">×</button></div><div id="m-body"></div></div>';
      document.body.appendChild(m);
      m.addEventListener('click', e => { if (e.target === m || e.target.closest('.modal__x')) close() });
      document.addEventListener('keydown', e => { if (e.key === 'Escape' && m.classList.contains('open')) close() });
    }
    function close() { m.classList.remove('open'); document.body.style.overflow = ''; }
    $('#m-title').textContent = title;
    $('#m-body').innerHTML = bodyHTML;
    m.classList.add('open'); document.body.style.overflow = 'hidden';
    return m;
  }

  /* ---------------- forms (lista de interesse, local) ---------------- */
  function saveInterest(payload) {
    const all = store.get('interests', []);
    payload.at = new Date().toISOString();
    all.push(payload);
    store.set('interests', all);
    return all.length;
  }

  /* ---------------- API ---------------- */
  w.SET = { LOGO, ST, MODULES, PLANS, ATHLETES, SPORTS, $, $$, brl, num, esc, store, toast, modal, saveInterest, mountChrome };

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', mountChrome);
  else mountChrome();
})(window);
