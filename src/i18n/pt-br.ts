import { platform } from '../lib/platform';
import type { en } from './en';
import { navPtBr } from './nav';
import { zaptidePtBr } from './zaptide';
import { deskunionPtBr } from './deskunion';

export const ptBr: typeof en = {
  zaptidePage: zaptidePtBr,
  deskunionPage: deskunionPtBr,
  meta: {
    title: 'LuminusOS: um Linux que simplesmente funciona, em qualquer tela',
    description:
      'LuminusOS é uma distribuição Linux imutável baseada no Fedora bootc, com atualizações atômicas, rollback, GNOME e Aurora Shell. A edição Workstation está disponível para PCs, com outras edições planejadas.',
  },
  nav: navPtBr,
  hero: {
    eyebrow: 'Imutável · Atômico · Fedora bootc',
    title: 'Um sistema.',
    titleAccent: 'Todas as telas.',
    subtitle:
      'O LuminusOS baixa atualizações do sistema em segundo plano e mantém a implantação anterior disponível para rollback. A Workstation atende PCs hoje, com edições para outros dispositivos no roadmap.',
    cta: 'Baixar',
    ctaCommunity: 'Entrar na comunidade',
    deviceNote: 'A edição Workstation já está disponível. Os outros aparelhos mostram para onde estamos indo.',
    soon: 'Em breve',
    available: 'Disponível agora',
    facts: [
      { label: 'Base', value: `Fedora ${platform.fedora} · bootc` },
      { label: 'Desktop', value: `GNOME ${platform.gnome} · Aurora Shell` },
      { label: 'Licença', value: 'MIT · LGPL' },
    ],
  },
  pillars: {
    title: 'Por que LuminusOS?',
    subtitle: 'Atualizações atômicas, rollback e padrões sensatos reduzem a manutenção rotineira do sistema.',
    items: [
      {
        title: 'Sistema baseado em imagens',
        body: 'O núcleo do sistema é somente leitura e cada atualização chega como uma imagem completa. A nova implantação é preparada separadamente do sistema em uso.',
      },
      {
        title: 'Rollback inicializável',
        body: 'A implantação anterior continua disponível no menu de boot, permitindo voltar a ela sem reinstalar o sistema.',
      },
      {
        title: 'Pronto para usar',
        body: 'A edição Workstation combina GNOME, Aurora Shell e configuração automática com padrões voltados ao uso diário.',
      },
      {
        title: 'Aberto e feito em comunidade',
        body: 'O desenvolvimento acontece publicamente no GitHub. Issues, discussões e pull requests são abertos à comunidade.',
      },
    ],
  },
  story: {
    eyebrow: 'Nossa história',
    since: 'Desde',
    title: 'Feito para acolher quem está chegando ao Linux.',
    body: 'O LuminusOS nasceu de uma ideia na faculdade, em meados de 2020: dar um primeiro passo seguro a quem nunca havia usado Linux. O projeto reúne um sistema operacional bonito, nativo e guiado pela filosofia KISS com softwares facilitadores que reduzem o atrito da instalação ao uso diário, sem esconder o que torna o Linux poderoso.',
  },
  how: {
    title: 'Como funciona',
    subtitle:
      'O sistema base é distribuído como uma imagem versionada, em vez de ser atualizado pacote por pacote.',
    steps: [
      {
        num: '01',
        title: 'O SO é uma imagem de contêiner',
        body: 'O sistema é construído e distribuído como uma imagem OCI usando Fedora bootc. Cada versão é testada como uma imagem completa.',
      },
      {
        num: '02',
        title: 'Atualizações são atômicas',
        body: 'A próxima imagem é baixada e preparada separadamente, depois selecionada no reboot, sem modificar o sistema em uso pacote por pacote.',
      },
      {
        num: '03',
        title: 'Rollback já vem de fábrica',
        body: 'A imagem anterior continua no disco. Se uma atualização não te agradar, o menu de boot te leva direto de volta. Seus arquivos e aplicativos ficam intactos de qualquer jeito.',
      },
      {
        num: '04',
        title: 'Aplicativos vivem em Flatpak',
        body: 'Os aplicativos vêm do Flathub e ficam separados do sistema base, então atualizações de apps não modificam a imagem do sistema operacional.',
      },
    ],
    terminalTitle: 'por baixo do capô',
  },
  editions: {
    title: 'Baixe o LuminusOS',
    subtitle:
      'Baixe a edição Workstation para PCs. As edições para outros dispositivos estão listadas no roadmap.',
    roadmapTitle: 'No roadmap',
    viewAll: 'Todas as versões no SourceForge',
    items: {
      workstation: {
        name: 'Workstation',
        device: 'PCs e notebooks',
        body: 'A edição para PCs combina GNOME com Aurora Shell em notebooks e computadores desktop.',
      },
      education: {
        name: 'Education',
        device: 'Salas de aula e laboratórios',
        body: 'Uma edição derivada da Workstation para escolas e dispositivos de estudantes, com apps educacionais selecionados e gestão fácil de frota.',
      },
      play: {
        name: 'Play',
        device: 'Portáteis de jogos',
        body: 'Uma experiência feita para controle, em portáteis como o Steam Deck. Pegue e jogue.',
      },
      mobile: {
        name: 'Mobile',
        device: 'Celulares',
        body: 'O mesmo núcleo confiável no seu bolso, com uma interface pensada para toque.',
      },
      tablet: {
        name: 'Tablet',
        device: 'Tablets e 2-em-1',
        body: 'GNOME amigável ao toque para tablets e conversíveis, com a base do Mobile.',
      },
      cast: {
        name: 'Cast',
        device: 'TVs e sala de estar',
        body: 'Uma experiência de tela grande para mídia e casting na sua TV.',
      },
    },
  },
  aurora: {
    eyebrow: 'Feito pelo LuminusOS',
    title: 'Aurora Shell',
    subtitle:
      'Uma extensão modular do GNOME Shell que adiciona os recursos de qualidade de vida que faltam no GNOME puro. Vem junto com o LuminusOS Workstation e funciona em qualquer distro com GNOME.',
    cta: 'Explorar o Aurora Shell',
  },
  download: {
    button: 'Baixar',
    format: 'Escolher formato',
    notes: 'Notas da versão',
    note: 'Os downloads vêm de mirrors do SourceForge no mundo todo. O botão sempre aponta para a versão mais recente.',
  },
  blog: {
    eyebrow: 'Do blog',
    title: 'Últimas novidades do projeto',
    subtitle: 'Notas de versão e atualizações de desenvolvimento de quem constrói o LuminusOS. Os posts são escritos em inglês.',
    all: 'Todos os posts',
    minutes: 'min de leitura',
  },
  support: {
    title: 'Curtiu o que estamos construindo?',
    subtitle:
      'O LuminusOS é mantido por voluntários. Doações pelo Open Collective ajudam a cobrir os custos do projeto e o desenvolvimento futuro.',
    button: 'Apoiar o projeto',
  },
  community: {
    title: 'Encontre seu espaço na comunidade',
    subtitle:
      'Acompanhe o projeto, tire dúvidas, compartilhe o que você está construindo ou ajude o LuminusOS a seguir em frente.',
    items: {
      discord: { label: 'Discord' },
      matrix: { label: 'Matrix' },
      reddit: { label: 'Reddit' },
      mastodon: { label: 'Mastodon' },
      x: { label: 'X' },
      openCollective: { label: 'Open Collective' },
    },
  },
  contributePage: {
    meta: {
      title: 'Participe do LuminusOS',
      description:
        'Ajude a construir o LuminusOS relatando bugs, testando versões, escrevendo código, melhorando a documentação, traduzindo ou contribuindo com design.',
    },
    eyebrow: 'Construído abertamente',
    title: 'Construa o LuminusOS com a gente.',
    subtitle:
      'Você não precisa programar. Um bug bem descrito, uma correção testada, uma tradução melhor ou uma documentação mais clara já fazem o projeto avançar.',
    browseProjects: 'Ver projetos no GitHub',
    talkToUs: 'Falar com a gente no Matrix',
    waysTitle: 'Escolha como você quer ajudar',
    waysSubtitle: 'Comece pelo trabalho que você conhece ou pela parte do LuminusOS que já usa.',
    ways: [
      {
        title: 'Relate um bug',
        body: 'Pesquise primeiro nas issues do projeto. Se o bug for novo, informe a versão, como reproduzi-lo e o que deveria ter acontecido.',
      },
      {
        title: 'Teste e confirme',
        body: 'Experimente versões em hardware real, reproduza bugs relatados e informe o ambiente e o resultado exatos. Testar também é contribuir.',
      },
      {
        title: 'Escreva código',
        body: 'Escolha uma issue ou um problema concreto. Leia o guia do repositório, compile localmente e mantenha a mudança focada.',
      },
      {
        title: 'Melhore textos e design',
        body: 'Corrija a documentação, traduza interfaces, melhore a acessibilidade, refine ícones ou deixe um fluxo mais fácil de entender.',
      },
    ],
    stepsTitle: 'Da ideia à contribuição',
    stepsSubtitle: 'Um caminho curto que funciona em todos os nossos projetos.',
    steps: [
      {
        title: 'Escolha um projeto',
        body: 'Comece por algo que você usa ou quer aprender. Cada repositório tem sua própria preparação e seus próprios testes.',
      },
      {
        title: 'Confira antes de construir',
        body: 'Pesquise issues e pull requests existentes. Para mudanças maiores, abra uma issue ou converse com a gente no Matrix antes.',
      },
      {
        title: 'Resolva um problema',
        body: 'Mantenha o patch pequeno o bastante para explicar e revisar. Descreva o problema e o resultado visível para quem usa.',
      },
      {
        title: 'Teste o que mudou',
        body: 'Rode as verificações do repositório e registre o que foi testado. Screenshots ajudam quando o comportamento ou a aparência mudam.',
      },
      {
        title: 'Abra o pull request',
        body: 'Explique a mudança, inclua as evidências dos testes e responda à revisão. A revisão melhora o trabalho; quem revisa quer ver o seu patch aprovado.',
      },
    ],
    projectsTitle: 'Encontre o repositório certo',
    projectsSubtitle: 'O guia de cada projeto explica a preparação, a arquitetura e as verificações necessárias.',
    projects: {
      images: {
        title: 'Imagens do LuminusOS',
        body: 'Imagens do sistema, edições, seleção de pacotes e validação de versões.',
      },
      aurora: {
        title: 'Aurora Shell',
        body: 'Módulos do GNOME Shell, comportamento do desktop, acessibilidade e JavaScript.',
      },
      sirius: {
        title: 'Sirius',
        body: 'O instalador, fluxos de armazenamento, traduções e testes de hardware.',
      },
      aetheris: {
        title: 'Aetheris',
        body: 'Fluxos de Kubernetes construídos com Rust, GTK4 e Libadwaita.',
      },
      deskunion: {
        title: 'DeskUnion',
        body: 'Compartilhamento de mouse e teclado entre computadores, com interface GTK4 e Libadwaita.',
      },
      website: {
        title: 'Site e documentação',
        body: 'Páginas dos projetos, posts de versões, documentação, traduções e acessibilidade web.',
      },
    },
    readGuide: 'Ler o guia de contribuição',
    openRepository: 'Abrir o repositório',
    unsureTitle: 'Não sabe por onde começar?',
    unsureBody:
      'Conte o que você usa e o que gostaria de melhorar. Podemos indicar o repositório certo ou uma primeira tarefa pequena.',
    matrix: 'Entrar no Matrix',
    discord: 'Entrar no Discord',
  },
  footer: {
    tagline: 'Um Linux que simplesmente funciona, em qualquer tela.',
    project: 'Projeto',
    community: 'Comunidade',
    legal: 'O LuminusOS é construído sobre Fedora bootc. Fedora é uma marca registrada da Red Hat, Inc. Steam Deck é uma marca registrada da Valve Corporation.',
    rights: 'Comunidade LuminusOS. Código sob licenças MIT / LGPL no GitHub.',
  },
  auroraPage: {
    meta: {
      title: 'Aurora Shell: módulos de qualidade de vida para o GNOME',
      description:
        'Aurora Shell é uma extensão modular do GNOME Shell: dock, vidro fosco, mixer de volume por aplicativo, ícones de bandeja, histórico da área de transferência, lembretes do calendário e mais. Cada módulo é independente, então você ativa só o que quiser.',
    },
    eyebrow: `Um projeto LuminusOS · GNOME ${platform.gnome}`,
    title: 'GNOME, estendido.',
    subtitle:
      'O Aurora Shell adiciona módulos opcionais ao GNOME Shell, incluindo dock, vidro fosco, ícones de bandeja, histórico da área de transferência e controles de volume por aplicativo.',
    install: 'Instalar pelo GNOME Extensions',
    source: 'Código no GitHub',
    version: 'Versão mais recente',
    philosophyTitle: 'Projetado para upstream',
    philosophy:
      'Os módulos do Aurora são desenvolvidos de forma independente enquanto amadurecem. Recursos compatíveis com o GNOME Shell podem ser propostos ao upstream.',
    spotlightTitle: 'Em destaque',
    spotlightSubtitle: 'Gravações curtas do Aurora Shell 51 rodando no GNOME Shell.',
    spotlights: [
      {
        tag: 'Dock',
        title: 'Dock adaptativo',
        body: 'Um dock em cada monitor que pode se ocultar perto de janelas, aparecer pela borda da tela ou permanecer fixo, com prévias das janelas, Lixeira e unidades removíveis.',
        video: 'dock',
        alt: 'O ponteiro arrasta uma janela pela barra de título. O dock se recolhe quando a janela desce e volta quando ela sobe.',
      },
      {
        tag: 'Clipboard History',
        title: 'Histórico pesquisável da área de transferência',
        body: 'Pesquise textos e imagens copiados, fixe entradas e navegue pelo teclado. O histórico permanece na máquina local.',
        video: 'clipboard',
        alt: 'O histórico da área de transferência abre com quatro itens copiados. Digitar “design” reduz a lista aos dois itens correspondentes.',
      },
      {
        tag: 'Volume Mixer',
        title: 'Cada app no seu próprio volume',
        body: 'Controles por aplicativo direto nas Configurações Rápidas. Abaixe o jogo sem mexer na música, e pule para as Configurações de Som quando precisar de mais.',
        video: 'mixer',
        alt: 'As Configurações Rápidas abrem o Volume Mixer, e os controles de dois aplicativos são arrastados para níveis diferentes.',
      },
      {
        tag: 'Calendar Reminders',
        title: 'Seu próximo evento ao lado do relógio',
        body: 'Os próximos eventos das suas agendas aparecem ao lado do relógio, com notificações de lembrete que você pode adiar ou usar para abrir a agenda.',
        video: 'calendar',
        alt: 'Um próximo evento surge ao lado do relógio. Passar o ponteiro sobre o lembrete expande a notificação e revela as opções Abrir Agenda e Adiar.',
      },
      {
        tag: 'Tray Icons',
        title: 'Ícones de bandeja e apps em segundo plano',
        body: 'Exibe ícones SNI e apps em segundo plano do GNOME no painel, removendo entradas duplicadas.',
        video: 'tray',
        alt: 'O ponteiro clica na seta para expandir, recolher e reabrir a bandeja. Passar o ponteiro sobre um ícone revela o nome do aplicativo.',
      },
    ],
    watchDemo: 'Ver demonstração',
    modulesTitle: 'Explore os módulos',
    modulesSubtitle: 'Escolha o que adicionar ao seu desktop GNOME. As categorias seguem as páginas das preferências do Aurora Shell, onde você ativa ou desativa cada módulo.',
    moduleIndex: 'Categorias de módulos',
    moduleGroups: [
      {
        id: 'dock',
        icon: 'dock' as const,
        name: 'Dock',
        modules: [
          { name: 'Dock', body: 'Substitui o dash padrão por um dock embaixo ou em uma das laterais, em cada monitor com uma borda livre. Ele pode se ocultar quando uma janela o cobre, ficar sempre visível sem que as janelas o cubram ou continuar na visão geral, com prévias das janelas, Lixeira e unidades removíveis.', demo: 'dock' },
        ],
      },
      {
        id: 'top-bar',
        icon: 'panel' as const,
        name: 'Barra superior',
        modules: [
          { name: 'Menu Aurora', body: 'Um menu no painel com itens recentes, pastas, Configurações, Programas, Extensões e comandos seus. Escolha o ícone e oculte o botão Atividades.' },
          { name: 'Ícones da bandeja', body: 'Exibe ícones SNI e apps em segundo plano do GNOME, remove entradas duplicadas e recolore ícones monocromáticos para combinar com o painel.', demo: 'tray' },
          { name: 'Relógio meteorológico', body: 'As condições atuais do GNOME Clima antes ou depois do relógio do painel.' },
          { name: 'Lembretes do calendário', body: 'Próximos eventos e lembretes ao lado do relógio, com notificações que podem ser adiadas e antecedência configurável.', demo: 'calendar' },
          { name: 'Indicadores de teclas de bloqueio', body: 'Indicadores de Caps Lock e Num Lock na barra superior.' },
          { name: 'Porcentagem de bateria baixa', body: 'Mostra a porcentagem da bateria na barra superior enquanto a carga está abaixo de 30%.' },
        ],
      },
      {
        id: 'quick-settings',
        icon: 'sliders' as const,
        name: 'Configurações rápidas',
        modules: [
          { name: 'Mixer de volume', body: 'Controle de volume por aplicativo direto nas Configurações Rápidas, com atalho para as Configurações de Som.', demo: 'mixer' },
          { name: 'Brilho de monitores externos', body: 'Um único controle de brilho para a tela integrada e os monitores externos via DDC/CI, com calibração por monitor. Requer o ddcutil-service.' },
          { name: 'Menu Bluetooth', body: 'Nível de bateria e ícones animados no menu Bluetooth das Configurações Rápidas.' },
          { name: 'Avatar no menu de energia', body: 'Mostra o avatar e o nome do usuário atual no menu de energia.' },
          { name: 'Configurações rápidas da VPN Vela', body: 'Direciona a ativação de VPN nas Configurações Rápidas pelo Vela, com alternativa opcional do GNOME Shell.' },
        ],
      },
      {
        id: 'appearance',
        icon: 'theme' as const,
        name: 'Aparência',
        modules: [
          { name: 'Vidro fosco', body: 'Desfoca o que está atrás da barra superior, do dock, dos menus, das notificações e dos avisos na tela. Escolha Fosco, Vítreo ou sua própria espessura e opacidade, e em quais partes usar.' },
          { name: 'Alternador de tema', body: 'Deixa todo o Shell claro quando o botão Estilo escuro desliga o estilo escuro, e não só os aplicativos.' },
          { name: 'Alternador automático de tema', body: 'Alterna entre os estilos claro e escuro nos horários que você definir.' },
          { name: 'Trama de ícones', body: 'Conserta ícones de aplicativos ausentes associando janelas não rastreadas aos seus apps, em memória.' },
        ],
      },
      {
        id: 'behavior',
        icon: 'pointer' as const,
        name: 'Comportamento',
        modules: [
          { name: 'Pular visão geral ao iniciar sessão', body: 'Vai direto para a área de trabalho quando o GNOME Shell inicia.' },
          { name: 'PiP sempre no topo', body: 'Mantém janelas Picture-in-Picture acima das outras em todos os espaços de trabalho.' },
          { name: 'Focar janelas iniciadas', body: 'Foca janelas recém-abertas em vez de mostrar notificações de “está pronto”.' },
          { name: 'Ampliar cursor ao agitar', body: 'Agite o mouse para aumentar o ponteiro quando perdê-lo de vista.' },
          { name: 'Indicador XWayland', body: 'Adiciona um selo X11 aos apps XWayland no alternador Alt+Tab.' },
          { name: 'Dica de pesquisa de aplicativos', body: 'Mostra o nome dos apps ao passar o mouse nos resultados de busca da visão geral.' },
        ],
      },
      {
        id: 'screenshots',
        icon: 'camera' as const,
        name: 'Capturas de tela',
        modules: [
          { name: 'Ferramentas de captura', body: 'Adiciona ferramentas de anotação à interface de captura de tela do GNOME e OCR local opcional com Tesseract para copiar o texto reconhecido ou pesquisá-lo na web.' },
        ],
      },
      {
        id: 'clipboard',
        icon: 'clipboard' as const,
        name: 'Área de transferência',
        modules: [
          { name: 'Histórico da área de transferência', body: 'Histórico pesquisável de textos e imagens copiados, com fixação, navegação por teclado e atalho definido por você. Pode lembrar os itens entre sessões, colar automaticamente e mostrar prévias de links copiados, se você ativar.', demo: 'clipboard' },
        ],
      },
      {
        id: 'privacy',
        icon: 'shield' as const,
        name: 'Privacidade',
        modules: [
          { name: 'Privacidade', body: 'Enquanto você compartilha a tela, ativa o Não Perturbe e oculta o conteúdo do painel, deixando só o indicador de compartilhamento.' },
        ],
      },
    ],
    designTitle: 'Implementação',
    design: [
      {
        title: 'Módulos independentes',
        body: 'Cada recurso tem seu próprio ciclo de ativação e desativação e pode ser desligado de forma independente.',
      },
      {
        title: 'TypeScript, com testes',
        body: 'Escrito em TypeScript, com testes unitários para a lógica e testes de integração contra um GNOME Shell real em modo headless.',
      },
      {
        title: 'Privacidade em primeiro lugar',
        body: 'Os dados dos módulos ficam na máquina local. As prévias de links, único recurso que visita links copiados, ficam desligadas até você ativá-las.',
      },
    ],
    backHome: 'Sobre o LuminusOS',
  },
  aetherisPage: {
    meta: {
      title: 'Aetheris: um cliente desktop nativo para Kubernetes',
      description:
        'Aetheris é um cliente desktop para Kubernetes feito com Rust, GTK4 e Libadwaita. Navegue por recursos, edite YAML, acompanhe logs e abra terminais em pods.',
    },
    eyebrow: 'Um projeto LuminusOS · Kubernetes · Desktop',
    title: 'Kubernetes no desktop.',
    subtitle:
      'Conecte pelo kubeconfig, organize clusters por projeto, inspecione recursos, edite YAML e trabalhe com listas grandes em um aplicativo desktop nativo.',
    downloadGeneric: 'Baixar Aetheris',
    downloadLinux: 'Baixar para Linux',
    flatpakInstall: {
      title: 'Instale no Linux com atualizações',
      body: 'Adicione o remote Flatpak da Luminus uma vez e o Aetheris passa a atualizar junto com seus outros aplicativos. O remote é assinado, então o Flatpak confere cada atualização.',
      refLabel: 'Abrir o arquivo .flatpakref',
      remoteCommand: 'flatpak remote-add --if-not-exists luminus https://flatpak.luminusos.org/stable/luminus-stable.flatpakrepo',
      installCommand: 'flatpak install luminus org.luminusos.Aetheris',
      bundleNote: 'Prefere um arquivo único? O pacote Flatpak e o AppImage continuam em Todas as versões.',
    },
    downloadMac: 'Baixar para macOS',
    downloadWindows: 'Baixar para Windows',
    allDownloads: 'Todas as releases',
    status: 'Última release',
    meaningTitle: 'Por que “Aetheris”?',
    meaning:
      'Vem de Éter, a camada mais alta e brilhante do céu na mitologia clássica. Essa é a ideia por trás do Aetheris: um lugar claro e silencioso acima do ruído, onde seus clusters continuam legíveis e sob controle.',
    featuresTitle: 'Ferramentas desktop para Kubernetes',
    featuresSubtitle: 'Ferramentas para navegar, inspecionar e operar clusters em um único aplicativo.',
    features: [
      { name: 'Projetos e clusters', body: 'Organize quantos clusters quiser em projetos e alterne entre eles na hora.' },
      { name: 'Navegador de recursos', body: 'Navegue por workloads, rede, armazenamento e configuração em todos os namespaces, com status ao vivo.' },
      { name: 'Listas grandes de recursos', body: 'Carrega listas com até 10k pods sem bloquear a interface.' },
      { name: 'Editor YAML', body: 'Inspecione e edite qualquer objeto como YAML com destaque de sintaxe, e aplique de volta no cluster.' },
      { name: 'Logs ao vivo', body: 'Acompanhe logs de pods em tempo real, com modo follow e suporte completo a cores ANSI.' },
      { name: 'Terminal no pod', body: 'Abra um terminal interativo dentro de um contêiner pelo aplicativo.' },
      { name: 'Operações', body: 'Escale, exclua e execute cordon, drain e port-forward pela interface.' },
      { name: 'Kubeconfig em primeiro lugar', body: 'Lê o seu ~/.kube/config existente, e importa e cria entradas sem mexer no seu fluxo de trabalho.' },
      { name: 'Eventos e métricas', body: 'Eventos do cluster e métricas de recursos ao lado dos objetos a que pertencem.' },
    ],
    screenshotsTitle: 'Fluxos de trabalho com clusters',
    screenshotsSubtitle: 'Navegue, inspecione, edite e opere recursos do cluster na mesma interface.',
    screenshots: [
      {
        tag: 'Visão geral',
        title: 'Visão geral de projetos e clusters',
        body: 'Organize clusters em projetos e consulte workloads, nós e saúde sem instalar um dashboard separado.',
        file: 'overview.png',
      },
      {
        tag: 'Recursos',
        title: 'Navegador de recursos',
        body: 'Navegue por workloads, rede, armazenamento e configuração em todos os namespaces. A tabela continua responsiva com listas enormes, incluindo 10k pods, enquanto detalhes, eventos e métricas ficam a um clique.',
        file: 'resources.png',
      },
      {
        tag: 'YAML',
        title: 'Editor YAML',
        body: 'Abra objetos como YAML com destaque de sintaxe, edite e aplique o resultado no cluster.',
        file: 'yaml.png',
      },
      {
        tag: 'Terminal',
        title: 'Um shell dentro do contêiner',
        body: 'Abra um terminal interativo baseado em VTE no pod selecionado e trabalhe dentro do contêiner.',
        file: 'terminal.png',
      },
    ],
    designTitle: 'Arquitetura nativa',
    design: [
      {
        title: 'Toolkit desktop',
        body: 'Construído com Rust, GTK4, Libadwaita e Relm4 para Linux, Windows e macOS.',
      },
      {
        title: 'Rust e kube-rs',
        body: 'Usa kube-rs para acesso à API do Kubernetes e operações com recursos.',
      },
      {
        title: 'Acesso direto ao cluster',
        body: 'O Aetheris usa seu kubeconfig para conectar diretamente aos clusters, sem contas ou telemetria.',
      },
    ],
    backHome: 'Sobre o LuminusOS',
  },
};
