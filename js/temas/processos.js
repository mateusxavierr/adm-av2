(window.TEMAS = window.TEMAS || []).push({
  id: "processos",
  nome: "Processos",
  ordem: 4,
  autores: "Dumas · vom Brocke e Rosemann · Gonçalves · Hammer e Champy · Weske · Snowden · Taiichi Ohno · Imai · Van der Aalst · Trkman",
  frase: "Processo atravessa áreas para entregar valor; gerir processos é ciclo contínuo, e o método depende do domínio.",
  topicos: [
    { t: "O que é processo", s: "Dumas et al., Fundamentals of BPM, 2018; Harmon, 2014; Gonçalves, RAE, 2000; Weske, 2019",
      itens: [
        "Definição: <span class='k'>processo</span> é um conjunto estruturado de atividades inter-relacionadas que transformam <b>insumos (inputs)</b> em <b>resultados (outputs)</b> com valor para o cliente interno ou externo.",
        ["Três elementos essenciais da definição", [
          "<b>Sequência</b>: as atividades seguem ordem lógica, não aleatória.",
          "<b>Transformação</b>: algo muda (documento processado, produto fabricado, serviço prestado).",
          "<b>Valor</b>: o resultado importa para quem recebe, cliente externo ou colega que depende daquele output."
        ]],
        "Gonçalves (2000): “as empresas são grandes coleções de processos”. Toda atividade, do atendimento à gestão de fornecedores, pode ser mapeada como processo.",
        ["Processo × projeto × função", [
          "<b>Projeto</b>: início, meio e fim definidos; é único e não se repete igual (Weske, 2019).",
          "<b>Função</b>: área de responsabilidade ou expertise (financeiro, marketing). Define <b>quem faz</b>, não como o trabalho flui entre quem faz.",
          "<b>Processo</b>: é <span class='k'>transversal</span>. Atravessa funções, departamentos e até fronteiras da empresa, ligando atores em torno de um resultado comum."
        ]],
        "Daí a diferença entre <b>visão funcional</b> (cada área cuida da sua parte, em silo) e <b>visão por processos</b> (enxergar o fluxo de ponta a ponta até o cliente)."
      ] },
    { t: "Da reengenharia ao BPM", s: "Hammer e Champy, 1993; Davenport e Short, 1990; vom Brocke e Rosemann, Handbook on BPM, 2015; Dumas et al., 2018; Trkman, 2010; Zairi, 1997",
      itens: [
        ["Evolução histórica", [
          "<b>Taylor</b> (início do séc. XX): decompor tarefas para otimizar o trabalho, forma primitiva de análise de processos.",
          "<b>Davenport e Short (1990)</b>: TI como alavanca para redesenhar processos.",
          "<b>Hammer e Champy (1993)</b>: <span class='k'>Reengenharia (BPR)</span>. Proposta radical: não otimizar o que existe, redesenhar do zero questionando o valor de cada atividade.",
          "Falhas da BPR: <b>negligência do fator humano</b> e resistência à mudança em larga escala (Jeston e Nelis, 2014). O passo seguinte foram abordagens incrementais e sustentáveis.",
          "<b>BPM</b> surge no fim dos anos 1990 e início dos 2000: disciplina que integra estratégia, rigor de método e tecnologia num <b>ciclo contínuo</b>.",
          "Última década: <b>iBPM</b> (“BPM Inteligente”), com automação, process mining, robôs e IA (Mendling et al., 2018)."
        ]],
        "<b>vom Brocke e Rosemann (2015)</b>: BPM é abordagem sistemática para identificar, desenhar, executar, documentar, medir, monitorar e controlar processos <b>automatizados ou não</b>, alinhada à estratégia.",
        "<b>Dumas et al. (2018)</b>: BPM é “a arte e a ciência de supervisionar como o trabalho é realizado” para garantir <b>resultados consistentes</b> e aproveitar <b>oportunidades de melhoria</b>.",
        "<b>Trkman (2010)</b>: o sucesso depende menos da tecnologia e mais de alinhamento estratégico, comprometimento da liderança e gestão da mudança (Fatores Críticos de Sucesso).",
        "Três perspectivas de BPM (Zairi, 1997): <b>negócio</b> (valor e eficiência), <b>metodológica</b> (mapeamento, análise, desenho) e <b>tecnológica</b> (automação e fluxos de trabalho).",
        ["Por que o BPM é estratégico: três razões", [
          "<b>Orientação ao cliente</b>: o trabalho interno vira valor real para o cliente final.",
          "<b>Melhoria contínua</b>: revisão permanente, sem cristalizar práticas obsoletas.",
          "<b>Governança</b>: documentar e padronizar reduz a dependência do conhecimento tácito de indivíduos."
        ]],
        "Evidência: Küng e Hagen (2007), banco suíço, redução de <b>30% a 50%</b> no tempo de ciclo de processos-chave."
      ] },
    { t: "Ciclo de vida BPM", s: "Barros, 2026; Dumas et al., 2018; Weske, 2019; ABPMP, BPM CBOK, 2013; vom Brocke e Rosemann, 2015",
      itens: [
        "BPM não é evento pontual: é <b>ciclo contínuo</b>. Os modelos variam no número de fases, mas convergem em modelar, implementar, executar, monitorar e melhorar.",
        "Variações: <b>Weske</b> usa 4 fases (design, configuração, execução, avaliação); <b>Dumas</b> usa 6 etapas, da identificação à melhoria contínua; o <b>BPM CBOK</b> (ABPMP) vai do planejamento estratégico ao refinamento.",
        ["As seis fases adotadas na apostila", [
          "<b>1. Planejamento e alinhamento estratégico</b>: quais objetivos, quais processos são críticos para eles; portfólio de processos, priorização, patrocinadores e recursos.",
          "<b>2. Análise (AS-IS)</b>: como o processo acontece <b>de verdade</b> hoje, não como o manual diz. Entrevistas, observação direta, dados históricos, gargalos e pontos de falha.",
          "<b>3. Desenho (TO-BE)</b>: projeta o estado futuro com base nas lacunas, ouvindo os stakeholders; usa BPMN, simulação e prototipagem.",
          "<b>4. Implementação</b>: a fase mais desafiadora. Técnica (sistemas) e sobretudo humana: treinamento, comunicação, gestão da resistência.",
          "<b>5. Monitoramento e controle</b>: KPIs pré-definidos, desvios corrigidos a tempo; apoio de BAM e dashboards.",
          "<b>6. Refinamento</b>: ajustes com base no monitoramento; fecha o ciclo e, se a oportunidade for grande, reinicia um ciclo completo."
        ]],
        ["<span class='k'>AS-IS × TO-BE</span>: dois erros opostos", [
          "<b>Análise excessiva</b>: meses mapeando o AS-IS sem redesenhar. O mapa vira desculpa para não mudar.",
          "<b>Salto para o TO-BE sem diagnóstico</b>: automatiza processo defeituoso e, como diz Hammer, faz as coisas “darem errado mais rapidamente”."
        ]],
        "A relação ideal é <b>dialética</b>: o AS-IS alimenta o TO-BE, e o TO-BE é testado contra as restrições do diagnóstico. Profundidade proporcional à complexidade e criticidade do processo."
      ] },
    { t: "Modelagem e BPMN 2.0", s: "Weske, 2019; Dumas et al., 2018; OMG, BPMN 2.0, 2011",
      itens: [
        "<span class='k'>Modelagem</span>: representação visual estruturada que torna explícito o que é tácito na cabeça de quem faz. É abstração: detalhada o bastante para ser útil, sem ficar ilegível.",
        "Objetivos: <b>diagnóstico</b> (ver gargalos, redundâncias, decisões), <b>comunicação</b> (linguagem comum entre negócio e TI) e <b>técnico</b> (modelo executado por BPMS).",
        "Notações anteriores: fluxograma, EPC, diagrama de atividades UML. O <b>BPMN</b> virou o padrão de fato.",
        "Origem: criado pela <b>BPMI</b>, assumido pelo <b>OMG</b>, versão <b>2.0 em 2011</b>. Diferencial: ser legível para o negócio <b>e</b> rigoroso o bastante para mapear em linguagem de execução (BPEL).",
        ["Eventos (círculos)", [
          "<b>Início</b>: borda simples. <b>Intermediário</b>: borda dupla (mensagem, tempo, erro). <b>Fim</b>: borda grossa.",
          "Marcadores internos indicam a natureza: mensagem, tempo, erro, sinal."
        ]],
        ["Atividades (retângulos de cantos arredondados)", [
          "<b>Tarefa</b>: unidade atômica, não se decompõe naquele nível.",
          "<b>Subprocesso</b>: atividade composta que se expande; marcada com “+” no centro."
        ]],
        ["Gateways (losangos)", [
          "<b>Exclusivo (XOR, X)</b>: só um caminho de saída, conforme a condição.",
          "<b>Paralelo (AND, +)</b>: todos os caminhos ao mesmo tempo.",
          "<b>Inclusivo (OR, O)</b>: um ou mais caminhos, conforme condições."
        ]],
        ["Raias (swimlanes)", [
          "<b>Pool</b>: participante completo (uma empresa, um departamento autônomo). Pools conversam por message flow.",
          "<b>Lane</b>: subdivisão do pool (papel, equipe, sistema). Sequence flow pode cruzar lanes do mesmo pool."
        ]],
        ["Fluxos de conexão", [
          "<b>Sequence flow</b>: seta sólida, ordem de execução.",
          "<b>Message flow</b>: seta tracejada, mensagem entre pools.",
          "<b>Association</b>: linha pontilhada, liga artefatos (anotações, dados)."
        ]],
        "Ferramentas: Camunda Modeler e Bizagi Modeler (gratuitas, recomendadas para aprender), draw.io; corporativas: SAP Signavio, IBM BPM, ARIS, Oracle BPM."
      ] },
    { t: "Framework Cynefin", s: "Snowden e Boone, A Leader's Framework for Decision Making, HBR, 2007; Kurtz e Snowden, 2003; Snowden, 2002",
      itens: [
        "Criado por <b>Dave Snowden</b> na IBM Global Services, publicado em 1999. “Cynefin” é galês para <b>habitat</b> ou lugar de pertença: decidir bem depende de entender o ambiente.",
        "Projeção mundial com o artigo de Snowden e Boone na <b>Harvard Business Review (2007)</b>. Motivação: evitar aplicar a um problema novo a solução que funcionou num contexto de natureza diferente.",
        ["Os cinco domínios (relação causa-efeito → abordagem → o que fazer no BPM)", [
          "<b>Óbvio</b> (antes Simples ou Claro): causa-efeito direta e conhecida; melhores práticas consensuais. <span class='k'>Sentir, categorizar, responder</span>. Padronizar e automatizar (faturamento, 2ª via, checklist).",
          "<b>Complicado</b>: causa-efeito existe mas não é visível; exige especialista. <span class='k'>Sentir, analisar, responder</span>. Modelagem detalhada, simulação, otimização com dados (precificação com muitas variáveis, cadeia de suprimentos).",
          "<b>Complexo</b>: causa-efeito só se entende em <b>retrospecto</b>; emerge das interações. <span class='k'>Sondar, sentir, responder</span>. Experimentar, aprender, adaptar; métodos ágeis e Design Thinking (inovação, cliente em mercado volátil, crise).",
          "<b>Caótico</b>: nenhuma relação perceptível; crise, ruptura. <span class='k'>Agir, sentir, responder</span>. Estabilizar primeiro, diagnosticar depois (falha crítica de sistema, desastre operacional).",
          "<b>Desordem</b> (Confusion): estado central, quando não se sabe o domínio. Diagnosticar e decompor o problema para levá-lo a um dos outros quatro."
        ]],
        "Contribuição ao BPM: curar a <span class='k'>confusão de domínio</span> (domain confusion), tratar um problema com ferramenta de outro domínio.",
        "<b>Complexidade simplificada</b> (erro mais frequente): tratar o Complexo como Óbvio, impondo padronização rígida onde se precisa de autonomia e experimentação. Ex.: script único para toda reclamação.",
        "<b>Complicação desnecessária</b> (erro oposto): análise sem fim de algo que poderia ser padronizado. Ex.: emissão de documentos que segue manual por anos por supostas “peculiaridades”.",
        "Heurística: antes de modelar ou redesenhar, perguntar “em que domínio do Cynefin este processo está?”."
      ] },
    { t: "Melhoria contínua: Lean, Six Sigma e Kaizen", s: "Womack, Jones e Roos, 1990; Liker, The Toyota Way, 2004; George, Lean Six Sigma, 2002; Imai, Kaizen, 1986; Paim et al., 2009",
      itens: [
        "Melhoria contínua é <b>postura</b> que permeia todas as fases do ciclo, não uma fase isolada. Raízes no movimento de qualidade japonês do pós-guerra, com <b>Deming</b> e <b>Juran</b>.",
        "Paim et al. (2009): processo sistemático de identificar e resolver problemas, <b>baseado em dados</b>, focado em <b>eliminar desperdícios</b> e entregar <b>valor crescente</b> ao cliente.",
        "<b>Lean</b>: nasce no Sistema Toyota de Produção (<b>Taiichi Ohno</b> e <b>Shigeo Shingo</b>, anos 1950). Popularizado por “A Máquina que Mudou o Mundo” (1990) e levado além da fábrica por “A Mentalidade Enxuta nas Empresas” (1996).",
        ["Princípio central do Lean: eliminar <span class='k'>desperdício (muda)</span>. Os 7 de Ohno, sigla TIMWOOD", [
          "<b>Transporte</b>: mover materiais ou informações sem necessidade.",
          "<b>Inventário</b>: estoque além do necessário.",
          "<b>Movimento</b>: deslocamento desnecessário de <b>pessoas</b>.",
          "<b>Espera</b>: tempo ocioso entre atividades.",
          "<b>Superprodução</b>: produzir mais do que o necessário.",
          "<b>Superprocessamento</b>: fazer mais trabalho do que o cliente requer.",
          "<b>Defeitos</b>: erros que exigem retrabalho."
        ]],
        "<span class='k'>VSM (Mapeamento do Fluxo de Valor)</span>: mostra o fluxo do pedido à entrega, separando o que agrega valor do que não agrega. Complemento <b>macro</b> ao BPMN, que olha a sequência de atividades.",
        "Liker (2004): 14 princípios em 4 dimensões (filosofia de longo prazo; processo correto = resultado certo; desenvolver pessoas e parceiros; aprendizado contínuo). Lean é <b>sistema de gestão</b>, não caixa de ferramentas.",
        "<b>Six Sigma</b>: Motorola (anos 1980), popularizado pela GE de Jack Welch (anos 1990). Reduz <b>variabilidade</b> com dados; meta de no máximo <b>3,4 defeitos por milhão</b> de oportunidades.",
        ["Ciclo <span class='k'>DMAIC</span> (George, 2002)", [
          "<b>Define</b>: problema, quem é afetado (VOC, voz do cliente), escopo, requisitos críticos (CTQ).",
          "<b>Measure</b>: linha de base e capabilidade atual do processo.",
          "<b>Analyze</b>: causa-raiz (Ishikawa, regressão, teste de hipótese, FMEA).",
          "<b>Improve</b>: desenvolver e testar soluções (DoE).",
          "<b>Control</b>: sustentar o ganho com plano de controle, indicadores e padronização."
        ]],
        "Para processos <b>novos</b>: DMADV (Define, Measure, Analyze, Design, Verify), ou DFSS.",
        "<b>Kaizen</b>: “kai” (mudança) + “zen” (para melhor). Imai (1986): melhoria <b>incremental, contínua e participativa</b>, do operador ao executivo. O <b>evento Kaizen</b> reúne equipe multidisciplinar por 3 a 5 dias e implementa na hora. É a dimensão <b>cultural</b> da melhoria.",
        "Síntese: <b>BPM</b> identifica, modela e monitora; <b>Lean</b> elimina desperdício; <b>Six Sigma</b> reduz variabilidade; <b>Kaizen</b> mantém a cultura viva no dia a dia."
      ] },
    { t: "Gaps e desafios na implantação", s: "Trkman, 2010; Jeston e Nelis, 2014; Küng e Hagen, 2007; Rosemann e vom Brocke, 2015; Niehaves et al., 2014; Barros, 2026",
      itens: [
        "Paradoxo: benefícios reconhecidos, sucesso modesto. As falhas são <b>sistêmicas e culturais</b>, raramente de ferramenta.",
        "Trkman (2010): os três fatores que mais separam sucesso de fracasso são <b>apoio da alta direção</b>, <b>alinhamento estratégico</b> e <b>gestão da mudança</b>.",
        ["Gaps estratégicos e de liderança", [
          "<b>Falta de patrocínio executivo</b>: sem um executivo que defenda, garanta recursos e intervenha, o BPM vira “mais uma iniciativa passageira”.",
          "<b>Desalinhamento estratégico</b>: melhorar processo que não contribui para a estratégia. Esforço real, valor marginal.",
          "<b>Governança ausente</b>: ninguém define quem aprova mudança, monitora indicador e arbitra conflito entre donos de processo."
        ]],
        ["Gaps metodológicos", [
          "<b>Ignorar o AS-IS</b>: pressa em desenhar o futuro sem entender o presente.",
          "<b>Automatizar o caos</b>: automatizar processo defeituoso amplifica as falhas em velocidade e escala. “Automatize um processo ruim e você terá um processo ruim mais rápido.”",
          "<b>BPM como projeto de TI</b>: BPM é iniciativa de negócio apoiada por tecnologia. Conduzido só pela TI, gera sistema que funciona tecnicamente e falha na operação."
        ]],
        ["Gaps culturais e humanos", [
          "<b>Resistência à mudança</b>: natural e esperada, sinal de engajamento. O problema é não reconhecê-la nem gerenciá-la. Causas: medo de perder o emprego pela automação, perda de poder de quem detém o conhecimento tácito, ceticismo por fracassos anteriores.",
          "<b>Falta de capacitação</b>: treinar é explicar por que mudou, qual o valor e como muda o papel de cada um, não só ensinar o sistema.",
          "<b>Comunicação ineficiente</b>: comunicar só o “como” sem o “porquê” gera adesão superficial."
        ]],
        "<span class='k'>Gestão da mudança</span> é o elo crítico entre bom diagnóstico e transformação real. Modelos: <b>ADKAR</b> da Prosci (Awareness, Desire, Knowledge, Ability, Reinforcement) e os <b>8 passos de Kotter</b>.",
        "Niehaves et al. (2014): quem investe em capacidade de mudança tem resultados de BPM muito superiores. Capacidade de mudar é ativo estratégico."
      ] },
    { t: "Transformação digital e automação", s: "Bharadwaj et al., 2013; Van der Aalst, Process Mining, 2016; Reijers et al., 2026; Mendling et al., 2018",
      itens: [
        "<b>Digitalização</b>: converter processo analógico em digital. <span class='k'>Transformação digital</span>: redesenhar como a organização cria e entrega valor, habilitada pela tecnologia (Bharadwaj et al., 2013).",
        "Para o BPM é desafio (processos legados a reimaginar) e oportunidade (RPA, process mining, IA, nuvem).",
        "<span class='k'>RPA</span> (Robotic Process Automation): robôs de software que imitam o usuário em tarefas <b>repetitivas e baseadas em regras</b> (preencher formulário, extrair e transferir dados, gerar relatório).",
        "<b>BPM × RPA</b>: BPM é abordagem de <b>gestão</b>, define, mede e melhora, mas não executa. RPA é tecnologia de <b>execução</b>: automatiza tarefas dentro de um processo já mapeado e otimizado. Juntos rendem mais que separados.",
        "Benefícios de RPA mais citados: menos erros, mais velocidade, menor custo, pessoas liberadas para trabalho de maior valor cognitivo. Plataformas: UiPath, Blue Prism, Automation Anywhere.",
        "<span class='k'>Process mining</span> (Van der Aalst, 2016, “pai” da área, algoritmo Alpha): usa os <b>logs de eventos</b> dos sistemas (quem fez o quê, quando, em que ordem) para revelar o <b>AS-IS real</b>, e não o idealizado nas entrevistas. Ferramentas: Celonis, Minit, Disco.",
        ["Usos do process mining", [
          "<b>Descoberta</b>: quando não há documentação formal.",
          "<b>Conformidade</b>: o processo real segue o modelo aprovado?",
          "<b>Performance</b>: gargalos e variações de tempo.",
          "<b>Preditiva</b>: antecipar casos que vão violar SLA."
        ]],
        "<b>iBPM</b>: Mendling et al. (2018) concluem que as tecnologias mais promissoras <b>aumentam</b> (augment) a capacidade humana em vez de substituí-la. LLMs sugerem melhorias em BPMN, geram documentação e leem logs em linguagem natural."
      ] },
    { t: "Maturidade, indicadores e tendências", s: "Röglinger, Pöppelbuss e Becker, 2012; OMG, BPMM, 2008; Rosemann e de Bruin, 2005; Van Looy, 2014; Dumas et al., 2018",
      itens: [
        "<span class='k'>Maturidade em BPM</span>: grau em que a organização domina, de forma sistemática e sustentável, as práticas de gestão de processos. Vem do <b>CMMI</b> (Carnegie Mellon, engenharia de software). Van Looy (2014) achou mais de 30 modelos.",
        ["<b>BPMM</b> (OMG, 2008): cinco níveis", [
          "<b>1. Inicial</b>: imprevisível, reativo; sucesso depende de esforço individual.",
          "<b>2. Gerenciado</b>: planejado, documentado e rastreado por grupos de projeto.",
          "<b>3. Padronizado</b>: definido para a organização inteira; métricas básicas.",
          "<b>4. Previsível</b>: medido e controlado quantitativamente; variação controlada.",
          "<b>5. Inovador</b>: melhoria contínua proativa e inovação de processos."
        ]],
        "<b>Rosemann e de Bruin (2005)</b>: seis elementos (alinhamento estratégico, governança, métodos, TI, pessoas, cultura), cada um com cinco níveis. Diferencial: é <b>multidimensional</b>, mostra em que dimensão a empresa está atrás.",
        ["KPIs de processo: quatro dimensões (Dumas; Weske)", [
          "<b>Tempo</b>: tempo de ciclo, de processamento e de espera. Quanto maior a distância entre ciclo e processamento, mais o processo perde em filas e handoffs.",
          "<b>Custo</b>: por transação, de retrabalho, de conformidade.",
          "<b>Qualidade</b>: taxa de defeitos, retrabalho, conformidade, satisfação (NPS, CSAT, CES).",
          "<b>Flexibilidade</b>: adaptação a variações; lead time de redesenho, absorção de picos, casos fora do fluxo padrão."
        ]],
        "<span class='k'>SLA</span>: compromisso formal de desempenho mínimo (tempo e qualidade), interno entre áreas ou externo com cliente e fornecedor. Violação dispara investigação.",
        "<span class='k'>BAM</span> (Business Activity Monitoring): dashboards ao vivo no BPMS; vê o desvio antes de virar violação de SLA. Muda o gestor de reativo para <b>proativo</b>.",
        "Tendências: BPM com <b>IA generativa</b>, <b>Green BPM</b> (agenda ESG), BPM <b>centrado no ser humano</b> (human-in-the-loop) e BPM como <b>capacidade individual</b> (low-code, process mining acessível)."
      ] }
  ],
  confunda: [
    "<b>Processo × função × projeto</b>: função diz quem faz (área); projeto é único e tem fim; processo se repete e atravessa as áreas até entregar valor.",
    "<b>Reengenharia (BPR) × BPM</b>: BPR redesenha do zero, de forma radical e top-down; BPM é ciclo contínuo e incremental que inclui as pessoas.",
    "<b>AS-IS × TO-BE</b>: AS-IS é como o processo acontece hoje de fato; TO-BE é o estado futuro desenhado a partir das lacunas do AS-IS.",
    "<b>Complicado × complexo</b>: no complicado a causa existe e o especialista acha analisando (sentir, analisar, responder); no complexo ela só aparece depois, então se experimenta (sondar, sentir, responder).",
    "<b>Caótico × desordem</b>: caótico é crise sem causa perceptível, age-se primeiro; desordem é não saber em que domínio se está, decompõe-se o problema.",
    "<b>Transporte × movimento</b>: transporte é mover material ou informação; movimento é a pessoa se deslocar. <b>Superprodução × superprocessamento</b>: fazer mais unidades que o necessário × fazer mais trabalho em cada uma do que o cliente pede.",
    "<b>Pool × lane</b> e <b>sequence × message flow</b>: pool é um participante inteiro, lane é papel dentro dele; seta sólida liga atividades no mesmo pool, seta tracejada liga pools diferentes.",
    "<b>BPM × RPA × process mining</b>: BPM gerencia o processo; RPA executa tarefas repetitivas com robô; process mining descobre o processo real pelos logs."
  ],
  cartoes: [
    { f: "Como a apostila define processo?", v: "Conjunto estruturado de atividades inter-relacionadas que transformam insumos (inputs) em resultados (outputs) com valor para o cliente interno ou externo (Dumas et al., 2018; Harmon, 2014)." },
    { f: "Quais os três elementos essenciais da definição de processo?", v: "<b>Sequência</b> (ordem lógica), <b>transformação</b> (algo muda) e <b>valor</b> (o resultado importa para quem recebe)." },
    { f: "O que diferencia processo de função?", v: "A função é uma área de responsabilidade e define <b>quem faz</b>. O processo é <b>transversal</b>: atravessa funções e departamentos e mostra como o trabalho flui até o resultado." },
    { f: "Quem afirmou que “as empresas são grandes coleções de processos”?", v: "Gonçalves, em artigo na RAE (2000)." },
    { f: "O que propunha a reengenharia de Hammer e Champy, e onde ela falhou?", v: "Redesenhar processos <b>do zero</b>, de forma radical, em vez de otimizar o existente. Falhou ao negligenciar o fator humano e a resistência à mudança em larga escala." },
    { f: "Como Dumas et al. (2018) definem BPM?", v: "A arte e a ciência de supervisionar como o trabalho é realizado na organização, para garantir resultados consistentes e aproveitar oportunidades de melhoria." },
    { f: "Por que o BPM é estratégico e não só técnica operacional?", v: "Por três razões: <b>orientação ao cliente</b>, <b>melhoria contínua</b> (não cristaliza práticas obsoletas) e <b>governança</b> (reduz dependência de conhecimento tácito)." },
    { f: "Quais as seis fases do ciclo de vida BPM adotado na disciplina?", v: "Planejamento e alinhamento estratégico, análise (AS-IS), desenho (TO-BE), implementação, monitoramento e controle, refinamento." },
    { f: "Por que pular a análise do estado atual é erro crítico?", v: "Sem diagnóstico, a empresa redesenha e automatiza processo defeituoso: as coisas passam a “dar errado mais rapidamente” (Hammer)." },
    { f: "Qual fase do ciclo é apontada como a mais desafiadora e por quê?", v: "A <b>implementação</b>: além da parte técnica, exige treinamento, comunicação e gestão da resistência à mudança." },
    { f: "Qual o diferencial do BPMN 2.0 sobre notações anteriores?", v: "Ser compreensível para o negócio e, ao mesmo tempo, rigoroso o bastante para ser executado (mapeado a linguagens como BPEL). Lançado pelo OMG em 2011." },
    { f: "Que forma tem cada grupo de elementos do BPMN?", v: "Eventos: círculos. Atividades: retângulos arredondados. Gateways: losangos. Raias: pools e lanes. Fluxos: seta sólida (sequência), tracejada (mensagem), pontilhada (associação)." },
    { f: "Quando usar o gateway inclusivo?", v: "Quando <b>um ou mais</b> caminhos de saída podem ser ativados conforme condições. No exclusivo só um é ativado; no paralelo, todos." },
    { f: "Quem criou o Cynefin e o que a palavra significa?", v: "Dave Snowden (IBM, 1999). Em galês, “habitat” ou “lugar de pertença”: decidir bem depende de entender o contexto." },
    { f: "Qual a abordagem de decisão no domínio complexo?", v: "<b>Sondar, sentir, responder</b>: experimentar, aprender e adaptar, porque a causa-efeito só se entende em retrospecto." },
    { f: "O que fazer quando não se sabe em que domínio do Cynefin está o problema?", v: "É a <b>desordem</b>: diagnosticar e decompor o problema para levar cada parte a um dos quatro domínios." },
    { f: "O que é “complexidade simplificada”?", v: "Tratar processo do domínio Complexo como Óbvio, impondo padronização rígida onde se precisa de autonomia e experimentação. É o erro mais frequente segundo a literatura." },
    { f: "Qual o princípio central do Lean e de onde ele vem?", v: "Eliminar o desperdício (<b>muda</b>), tudo o que não agrega valor ao cliente. Vem do Sistema Toyota de Produção, de Taiichi Ohno e Shigeo Shingo." },
    { f: "Para que serve o VSM?", v: "Mapeamento do Fluxo de Valor: mostra o fluxo do pedido à entrega separando atividades que agregam valor das que não agregam. É complemento macro ao BPMN." },
    { f: "O que é um evento Kaizen?", v: "Equipe multidisciplinar dedicada, em geral por 3 a 5 dias, a analisar e melhorar um processo específico, com implementação imediata." },
    { f: "Qual a diferença entre BPM e RPA?", v: "BPM é abordagem de gestão: define, mede e melhora processos, sem executá-los. RPA é tecnologia de execução: robôs fazem tarefas repetitivas dentro de um processo já otimizado." },
    { f: "O que revela a distância entre tempo de ciclo e tempo de processamento?", v: "O grau de ineficiência: quanto maior, mais o item fica parado em filas, aprovações desnecessárias e handoffs." }
  ],
  objetivas: [
    { q: "Numa rede varejista, o pedido do cliente passa por vendas, financeiro e estoque antes da entrega. Cada área cumpre bem a sua parte, mas o prazo total estoura. Um consultor diz que falta gerir “o que flui entre as áreas”. O que ele propõe gerir?",
      o: ["A função, que organiza a sequência entre áreas", "O projeto, que une as áreas por um objetivo", "O processo, que cruza as áreas até o cliente", "O portfólio, que ordena as áreas por prioridade"],
      c: 2, e: "O processo é transversal: atravessa funções e liga os atores em torno do resultado para o cliente. A função é tentadora, mas ela define quem faz, não como o trabalho flui entre quem faz." },
    { q: "Nos anos 1990, um banco redesenhou o crédito do zero em poucos meses, cortou metade da área e não ouviu os funcionários. Houve forte resistência e o projeto foi abandonado. Que abordagem foi usada e qual limitação ela mostrou?",
      o: ["BPM incremental, que pulou a análise do AS-IS", "Kaizen, que concentrou a mudança em poucos dias", "Six Sigma, que redesenhou o crédito pelo DMADV", "Reengenharia, que negligenciou o fator humano"],
      c: 3, e: "Redesenho radical a partir do zero é a BPR de Hammer e Champy, cuja falha notória foi ignorar o fator humano e a resistência em larga escala. Não é BPM incremental: o caso descreve ruptura, não ciclo contínuo." },
    { q: "Uma distribuidora passou oito meses detalhando como o faturamento acontece hoje, com entrevistas e fluxogramas, e ainda não propôs nenhuma mudança. A diretoria diz que “ainda falta entender melhor”. Qual erro do ciclo BPM aparece?",
      o: ["Salto ao TO-BE sem um diagnóstico adequado", "Análise excessiva do AS-IS, sem redesenhar", "Automatização do caos antes do redesenho", "Governança ausente na aprovação de mudança"],
      c: 1, e: "Meses no estado atual sem avançar ao desenho é a análise excessiva, que costuma refletir cultura avessa à mudança. O salto ao TO-BE é o erro oposto: redesenhar sem diagnóstico." },
    { q: "No processo de concessão de crédito modelado em BPMN, depois de receber a proposta o banco sempre consulta o cadastro de inadimplentes e, ao mesmo tempo, confere a renda do cliente. Que elemento abre esses dois caminhos?",
      o: ["Gateway exclusivo, só um caminho segue", "Gateway inclusivo, um ou mais caminhos", "Gateway paralelo, todos os caminhos", "Subprocesso, marcado com “+” no centro"],
      c: 2, e: "As duas verificações sempre ocorrem juntas: é o gateway paralelo (AND, +). O inclusivo tenta porque também pode abrir dois caminhos, mas depende de condições, e aqui não há condição." },
    { q: "Ao modelar a entrega de um e-commerce, o analista precisa mostrar que a loja e a transportadora, empresas distintas, trocam a confirmação de coleta. Como isso se representa em BPMN 2.0?",
      o: ["Duas lanes num pool, ligadas por sequence flow", "Dois pools, ligados por message flow tracejado", "Dois pools, ligados por sequence flow sólido", "Duas lanes num pool, ligadas por association"],
      c: 1, e: "Empresas diferentes são participantes completos, logo pools, e pools se comunicam por message flow. Sequence flow sólido só conecta elementos dentro do mesmo pool." },
    { q: "Uma indústria de alimentos precisa definir o preço de uma linha que depende de câmbio, frete e dezenas de insumos. O comercial não sabe chegar ao número, mas a especialista em custos chega a ele com análise dos dados. Pelo Cynefin, domínio e abordagem são:",
      o: ["Complexo: sondar, sentir, responder", "Complicado: sentir, categorizar, responder", "Complexo: sentir, analisar, responder", "Complicado: sentir, analisar, responder"],
      c: 3, e: "A relação causa-efeito existe, mas exige especialista e análise: domínio complicado, com sentir, analisar, responder. Não é complexo porque a resposta pode ser obtida antes, por diagnóstico, sem esperar emergir em retrospecto; e categorizar é a abordagem do óbvio, onde a prática já é conhecida de todos." },
    { q: "Em plena Black Friday, o sistema de pagamentos de um e-commerce cai, pedidos somem e ninguém sabe a causa. A equipe discute se monta um grupo de análise. Pelo Cynefin, qual deve ser o primeiro movimento?",
      o: ["Agir para estabilizar, depois diagnosticar", "Analisar com especialistas antes de agir", "Sondar com experimentos e observar o efeito", "Categorizar o caso e aplicar a boa prática"],
      c: 0, e: "Crise sem causa perceptível é o domínio caótico: agir, sentir, responder, estabilizando primeiro. Montar análise é a resposta do complicado, que pressupõe tempo e causa-efeito descobrível." },
    { q: "Uma operadora de saúde obrigou a central a seguir um único roteiro para toda reclamação, inclusive casos raros e delicados que mudam a cada atendimento. A satisfação despencou. Qual erro de gestão o Cynefin aponta?",
      o: ["Complexidade simplificada: complexo como óbvio", "Complicação desnecessária: óbvio como complicado", "Desordem: processo sem domínio identificado", "Caos ignorado: crise tratada como rotina estável"],
      c: 0, e: "Impor padronização rígida a situações singulares que pedem autonomia é a complexidade simplificada. A complicação desnecessária é o movimento oposto: analisar demais algo que poderia ser padronizado." },
    { q: "Num escritório de advocacia, cada petição passa pela revisão de três sócios, embora o cliente e o tribunal só exijam uma revisão. O prazo de protocolo vive apertado. Que desperdício do Lean está presente?",
      o: ["Defeito, pois o erro na peça gera retrabalho", "Superprodução, faz mais peças que o pedido", "Superprocessamento, esforço além do pedido", "Espera, pois a peça fica parada na fila"],
      c: 2, e: "Revisar três vezes o que o cliente pede uma vez é fazer mais trabalho do que o requerido: superprocessamento. Superprodução tenta, mas seria produzir mais petições que o necessário, não mais trabalho em cada uma." },
    { q: "Uma equipe de call center já levantou a linha de base (tempo médio de 14 minutos) e calculou a capabilidade do processo. Agora monta um diagrama de Ishikawa e um FMEA para achar a causa-raiz. Em que fase do DMAIC ela está?",
      o: ["Fase Measure (Medir)", "Fase Analyze (Analisar)", "Fase Improve (Melhorar)", "Fase Control (Controlar)"],
      c: 1, e: "Ishikawa e FMEA servem para investigar causa-raiz, que é a fase Analyze. Measure é tentadora porque o caso cita dados, mas linha de base e capabilidade já foram feitas: a equipe saiu dela." },
    { q: "Uma seguradora não tem documentação do processo de sinistro, e as entrevistas descrevem um fluxo limpo que ninguém acredita ser real. O sistema guarda anos de registros de quem fez o quê e quando. O que usar para descobrir o fluxo real?",
      o: ["RPA, com robôs que imitam o usuário no sistema", "BAM, com painéis ao vivo dos casos em curso", "BPMS, que executa direto o modelo em BPMN", "Process mining, que lê os logs de eventos"],
      c: 3, e: "Process mining reconstrói o AS-IS real a partir dos logs, sem depender da versão idealizada das entrevistas. BAM tenta porque também usa dados do sistema, mas monitora processos em execução contra KPIs, não descobre o fluxo." },
    { q: "Uma rede de lojas documentou seus processos, que hoje são iguais em todas as filiais e têm indicadores básicos. Mas os gestores não conseguem explicar nem conter a variação do prazo de entrega de um mês para outro. Pelo BPMM do OMG, em que nível a rede está?",
      o: ["Nível 3: padrão único para toda a organização", "Nível 4: desempenho medido e variação controlada", "Nível 2: documentado e rastreado por projeto", "Nível 5: melhoria proativa e inovação contínua"],
      c: 0, e: "Processo definido para a organização inteira com métricas básicas é o nível 3, Padronizado. O 4, Previsível, tenta, mas exige controle quantitativo da variação, que é justamente o que falta à rede; o 2, Gerenciado, é mais restrito, com processos rastreados só por grupos de projeto." }
  ],
  dissertativas: [
    { origem: "treino",
      q: "<p>Uma seguradora aplica o mesmo método (manual detalhado, metas fixas e padronização rígida) a três processos: a emissão de segunda via de apólice; a precificação de seguros para grandes frotas, que envolve dezenas de variáveis; e o atendimento a vítimas de enchente, em que cada caso é diferente e a situação muda todo dia. O terceiro processo tem os piores resultados.</p><p>Explique o Framework Cynefin e seus domínios, indicando para cada um a relação de causa e efeito e a abordagem de decisão, e diga como a seguradora deveria tratar cada um dos três processos.</p>",
      dica: "Antes de pensar em método, classifique cada processo pela pergunta: dá para saber a causa antes, só com especialista, ou só depois de tentar?",
      pontos: [
        "Snowden (1999; Snowden e Boone, HBR 2007); Cynefin = “habitat”; serve para evitar a confusão de domínio.",
        "Óbvio: causa-efeito direta, melhores práticas; sentir, categorizar, responder; padronizar e automatizar.",
        "Complicado: causa-efeito existe mas exige especialista; sentir, analisar, responder; modelagem, simulação, dados.",
        "Complexo: causa-efeito só em retrospecto, emerge; sondar, sentir, responder; experimentar, ágil, Design Thinking.",
        "Caótico: sem relação perceptível, crise; agir, sentir, responder; estabilizar primeiro.",
        "Desordem: não se sabe o domínio; decompor e levar a um dos quatro.",
        "Classifica: 2ª via = óbvio; frotas = complicado; enchente = complexo (caótico nos primeiros dias da crise).",
        "Nomeia o erro: complexidade simplificada."
      ],
      modelo: "<p>O <b>Cynefin</b>, de Dave Snowden (1999), divulgado por Snowden e Boone na Harvard Business Review (2007), significa “habitat” em galês: decidir bem depende de reconhecer o contexto. Ele separa os problemas pela relação de causa e efeito e cura a <b>confusão de domínio</b>, usar a ferramenta certa no problema errado.</p><p>No <b>Óbvio</b>, a causa-efeito é direta e conhecida, há melhores práticas, e a abordagem é <b>sentir, categorizar, responder</b>. No <b>Complicado</b>, a relação existe mas não é visível: exige especialista, com <b>sentir, analisar, responder</b>. No <b>Complexo</b>, ela só se entende em retrospecto, porque emerge das interações: <b>sondar, sentir, responder</b>, experimentando e adaptando. No <b>Caótico</b>, não há relação perceptível, é crise: <b>agir, sentir, responder</b>, estabilizando antes de diagnosticar. Na <b>Desordem</b>, não se sabe o domínio: decompõe-se o problema até levá-lo a um dos quatro.</p><p>A <b>segunda via</b> é Óbvio: padronização e automação são o método certo. A <b>precificação de frotas</b> é Complicado: precisa de atuário, modelagem detalhada, simulação e otimização com dados, não de manual fixo. O <b>atendimento às vítimas</b> é Complexo: cada caso é único e muda todo dia, então pede autonomia para o atendente, pequenos experimentos, ciclos curtos ao estilo ágil e Design Thinking. Nos primeiros dias da enchente, se não houver padrão algum, o domínio é Caótico: agir para dar abrigo e pagamento emergencial, e só depois redesenhar.</p><p>O erro da seguradora é a <b>complexidade simplificada</b>: tratar o Complexo como Óbvio, impondo padronização rígida onde se precisava de adaptação. Por isso o terceiro processo tem os piores resultados.</p>" },
    { origem: "treino",
      q: "<p>Na secretaria de uma faculdade, o pedido de aproveitamento de disciplina é feito em formulário impresso que passa por quatro salas, em prédios diferentes. Cada sala reconfere os mesmos documentos já conferidos pela anterior. Os pedidos esperam em média nove dias em pilhas sobre as mesas. A secretaria imprime centenas de formulários a mais do que usa no semestre. Um em cada quatro pedidos volta ao aluno por erro de preenchimento. Os servidores sobem um andar para usar a única impressora.</p><p>Explique o princípio central do Lean, conceitue os sete desperdícios e identifique no caso pelo menos quatro deles, citando o trecho correspondente.</p>",
      dica: "Comece pela origem do Lean e pela pergunta que ele faz a cada atividade. Depois leia o caso frase por frase: quase toda frase esconde um tipo de perda.",
      pontos: [
        "Origem: Sistema Toyota de Produção, Taiichi Ohno e Shigeo Shingo; Womack e Jones levam além da manufatura.",
        "Princípio: eliminar desperdício (muda), tudo que não agrega valor ao cliente.",
        "Conceitua os 7 (TIMWOOD): transporte, inventário, movimento, espera, superprodução, superprocessamento, defeitos.",
        "Identifica 4 ou mais com trecho: quatro salas em prédios (transporte), reconferência (superprocessamento), nove dias em pilhas (espera; pilhas = inventário), formulários a mais (superprodução), 1/4 volta (defeito), subir à impressora (movimento).",
        "Menciona o VSM como ferramenta para enxergar o fluxo de valor."
      ],
      modelo: "<p>O <b>Lean</b> nasce no Sistema Toyota de Produção, com Taiichi Ohno e Shigeo Shingo, e foi levado além da fábrica por Womack e Jones. Seu princípio central é eliminar o <b>desperdício (muda)</b>: toda atividade que consome recurso e não agrega valor ao cliente. A ferramenta para enxergá-lo é o <b>VSM</b>, mapeamento do fluxo de valor do pedido à entrega.</p><p>Ohno definiu sete desperdícios (TIMWOOD). <b>Transporte</b>: mover material ou informação sem necessidade. <b>Inventário</b>: estoque além do necessário. <b>Movimento</b>: deslocamento desnecessário de pessoas. <b>Espera</b>: tempo ocioso entre atividades. <b>Superprodução</b>: produzir mais que o necessário. <b>Superprocessamento</b>: fazer mais trabalho do que o cliente requer. <b>Defeitos</b>: erros que geram retrabalho.</p><p>No caso, o formulário “passa por quatro salas em prédios diferentes”: <b>transporte</b> de informação. “Cada sala reconfere os mesmos documentos”: <b>superprocessamento</b>, pois o aluno precisa de uma conferência, não de quatro. Os pedidos “esperam nove dias em pilhas”: <b>espera</b>, e as próprias pilhas são <b>inventário</b> de trabalho parado. “Imprime centenas de formulários a mais”: <b>superprodução</b>. “Um em cada quatro volta por erro de preenchimento”: <b>defeito</b>, que gera retrabalho para o aluno e para a secretaria. Os servidores “sobem um andar para usar a única impressora”: <b>movimento</b>.</p><p>O caminho é mapear o fluxo com VSM, eliminar as conferências repetidas, trocar o papel por pedido digital com campos validados e deixar a impressora perto de quem usa. Assim o tempo de ciclo cai sem aumentar o esforço.</p>" },
    { origem: "nova",
      q: "<p>Uma rede de laboratórios de análises clínicas recebe muitas reclamações sobre a demora na autorização de exames pelos convênios. O diretor de TI comprou um software de automação e quer colocá-lo no ar no mês que vem, “ligado ao processo que já existe”. Ninguém sabe ao certo quantas etapas a autorização tem hoje: o manual descreve três, mas os atendentes dizem que na prática são mais. A diretoria geral nunca discutiu se esse processo é prioridade frente a outros.</p><p>Com base no ciclo de vida da gestão de processos, explique cada fase e o que ela exigiria nesse caso, e analise o risco do plano do diretor de TI.</p>",
      dica: "Conte as etapas de um ciclo que começa antes de olhar o processo e termina voltando ao começo. Depois pergunte o que acontece quando se acelera algo que ninguém entendeu.",
      pontos: [
        "BPM como ciclo contínuo, não evento pontual (vom Brocke e Rosemann; Dumas).",
        "Fase 1, planejamento e alinhamento: priorizar o processo frente à estratégia, patrocinador e recursos.",
        "Fase 2, AS-IS: como funciona de verdade (entrevista, observação, dados), não o manual.",
        "Fase 3, TO-BE: redesenho com stakeholders, BPMN, simulação.",
        "Fase 4, implementação: tecnologia e pessoas (treino, comunicação, resistência).",
        "Fase 5, monitoramento: KPIs, SLA, BAM. Fase 6, refinamento: ajusta e reinicia.",
        "Risco: automatizar o caos / pular o AS-IS; BPM tratado como projeto de TI; processo ruim mais rápido."
      ],
      modelo: "<p>Para vom Brocke e Rosemann (2015), BPM não é projeto com início, meio e fim: é capacidade organizacional exercida num <b>ciclo contínuo</b> de seis fases.</p><p><b>1. Planejamento e alinhamento estratégico</b>: definir se a autorização de exames é crítica para a estratégia, priorizá-la no portfólio de processos e nomear um patrocinador. Hoje a diretoria nunca discutiu isso. <b>2. Análise (AS-IS)</b>: entender como a autorização acontece de fato, com entrevistas, observação e dados históricos. O manual fala em três etapas e os atendentes dizem que há mais: é exatamente a distância entre o processo descrito e o real que esta fase revela. <b>3. Desenho (TO-BE)</b>: com as lacunas na mão, redesenhar o fluxo ouvindo atendentes, convênios e pacientes, modelando em BPMN e simulando antes de implantar. <b>4. Implementação</b>: configurar o software e, sobretudo, treinar, comunicar o porquê da mudança e gerir a resistência. <b>5. Monitoramento e controle</b>: medir tempo de ciclo, taxa de glosa e SLA com o convênio, de preferência em dashboards (BAM). <b>6. Refinamento</b>: ajustar com base nos dados e, se preciso, reiniciar o ciclo.</p><p>O plano do diretor pula as fases 1 a 3 e cai em dois gaps. É <b>automatizar o caos</b>: ligar o robô a um processo que ninguém mapeou só amplifica as falhas em velocidade e escala, e as coisas “dão errado mais rapidamente” (Hammer). E é tratar <b>BPM como projeto de TI</b>: sem o conhecimento de quem executa, o sistema funciona tecnicamente e falha na operação. A automação deve vir depois do AS-IS e do TO-BE, não no lugar deles.</p>" },
    { origem: "nova",
      q: "<p>Uma prefeitura lançou um programa para redesenhar o processo de emissão de alvarás. A consultoria entregou um fluxo novo bem desenhado, mas, seis meses depois, quase nada mudou. Os servidores mais antigos, que eram os únicos que sabiam “destravar” pedidos difíceis, continuam fazendo do jeito antigo. Ninguém sabe quem aprova alterações no fluxo. O secretário que patrocinava o programa saiu na metade, e o treinamento foi uma apresentação de uma hora sobre o novo sistema. Os servidores dizem que nunca entenderam por que mudar.</p><p>Analise as falhas dessa implantação à luz dos gaps estudados na gestão de processos, agrupando-os por natureza, e explique o papel da gestão da mudança para reverter a situação.</p>",
      dica: "Separe o que é falha de quem está no topo, o que é falha de método e o que é falha de gente. E pergunte por que logo os servidores mais experientes resistem.",
      pontos: [
        "Ideia central: falhas de BPM são mais humanas e organizacionais que tecnológicas (Trkman, 2010).",
        "Gaps estratégicos e de liderança: perda do patrocínio executivo; governança ausente (quem aprova mudança).",
        "Gaps culturais e humanos: resistência (perda de poder do conhecimento tácito); falta de capacitação; comunicação só do “como”, sem o “porquê”.",
        "Trkman: apoio da alta direção, alinhamento estratégico e gestão da mudança como fatores de sucesso.",
        "Gestão da mudança como elo crítico; ADKAR ou 8 passos de Kotter; resistência é natural e deve ser gerenciada.",
        "Propõe ações concretas amarradas ao caso."
      ],
      modelo: "<p>Trkman (2010) mostra que o sucesso do BPM depende menos da tecnologia e mais de <b>apoio da alta direção</b>, <b>alinhamento estratégico</b> e <b>gestão da mudança</b>. O fluxo da consultoria era bom; a implantação falhou nas pessoas e na organização.</p><p><b>Gaps estratégicos e de liderança.</b> A saída do secretário deixou o programa sem <b>patrocínio executivo</b>: sem alguém que garanta recursos e intervenha na resistência, o BPM vira “mais uma iniciativa passageira”. Além disso, ninguém sabe quem aprova alterações no fluxo: é <b>governança ausente</b>, que tira a sustentabilidade do que começou bem.</p><p><b>Gaps culturais e humanos.</b> Os servidores antigos resistem porque o novo fluxo ameaça o status que vem do <b>conhecimento tácito</b> de destravar pedidos: perda de poder é causa clássica de resistência. Uma hora de apresentação do sistema é <b>falta de capacitação</b>, pois treinar é explicar por que o processo mudou e como muda o papel de cada um. E “nunca entenderam por que mudar” é <b>comunicação ineficiente</b>: só se passou o “como”, sem o “porquê”, gerando adesão superficial.</p><p>A <b>gestão da mudança</b> é o elo entre um bom desenho e a transformação real. A resistência é natural e sinal de engajamento; o erro foi não gerenciá-la. Pelo <b>ADKAR</b>, a prefeitura precisaria criar consciência da necessidade, desejo de participar, conhecimento, habilidade prática e reforço. Na prática: nomear novo patrocinador, definir um dono do processo e quem aprova mudanças, trazer os servidores antigos para dentro do redesenho, já que o saber deles alimenta o TO-BE, e substituir a palestra por capacitação sobre o porquê e o novo papel de cada um.</p>" }
  ]
});
