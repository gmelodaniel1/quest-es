/* ==========================================================================
   BANCO INICIAL DE QUESTÕES — LEGISLAÇÃO DO SUS (REAIS + IA INÉDITAS)
   Estrutura: { id, disciplina, assunto, origem ('real'|'ia'), banca,
                enunciado, alternativas[5], gabarito (0..4), comentario }
   ========================================================================== */

const DEFAULT_QUESTIONS = [
  {
    id: "SUS-01",
    disciplina: "Legislação do SUS",
    assunto: "Lei nº 8.080/1990 — Disposições Gerais e Vigilância",
    origem: "real",
    banca: "EBSERH / IBFC (2023)",
    enunciado: "De acordo com a Lei Orgânica da Saúde (Lei Federal nº 8.080/1990) e suas alterações, analise as afirmativas abaixo:\n\nI. A saúde é um direito fundamental do ser humano, devendo o Estado prover as condições indispensáveis ao seu pleno exercício.\nII. O dever do Estado de garantir a saúde consiste na formulação e execução de políticas econômicas e sociais que visem à eliminação de riscos de doenças e de outros agravos e no estabelecimento de condições que assegurem acesso regional e igualitário às ações e aos serviços para a sua promoção, proteção e recuperação.\nIII. O dever do Estado exclui o das pessoas, da família, das empresas e da sociedade.\n\nAssinale a alternativa correta.",
    alternativas: [
      "Apenas a afirmativa I é verdadeira.",
      "Apenas as afirmativas I e II são verdadeiras.",
      "As afirmativas I, II e III são falsas.",
      "Apenas as afirmativas II e III são verdadeiras.",
      "Apenas as afirmativas I e III são verdadeiras."
    ],
    gabarito: 0,
    comentario: "Gabarito: A (Apenas I é verdadeira).\n\n• Afirmativa I (CORRETA): Literalidade do Art. 2º, caput, da Lei 8.080/90.\n• Afirmativa II (INCORRETA): O Art. 2º, § 1º fala em 'redução de riscos de doenças' (não eliminação) e acesso 'universal e igualitário' (não regional).\n• Afirmativa III (INCORRETA): O Art. 2º, § 2º estabelece expressamente que o dever do Estado NÃO exclui o das pessoas, da família, das empresas e da sociedade."
  },
  {
    id: "SUS-02",
    disciplina: "Legislação do SUS",
    assunto: "Lei nº 8.142/1990 — Controle Social",
    origem: "real",
    banca: "EBSERH / IBFC (2023)",
    enunciado: "De acordo com a Lei Federal nº 8.142/1990 e suas alterações, assinale a alternativa INCORRETA:",
    alternativas: [
      "O Conselho Nacional de Secretários de Saúde (Conass) e o Conselho Nacional de Secretários Municipais de Saúde (Conasems) terão representação no Conselho Nacional de Saúde.",
      "A representação dos usuários nos Conselhos de Saúde e Conferências será paritária em relação ao conjunto dos demais segmentos.",
      "As Conferências de Saúde e os Conselhos de Saúde terão sua organização e normas de funcionamento definidas em regimento próprio, aprovadas pelo respectivo conselho.",
      "O Conselho de Saúde, em caráter transitório e consultivo, órgão colegiado composto por representantes do governo, prestadores de serviço, profissionais de saúde e usuários, atua na formulação de estratégias e no controle da execução da política de saúde.",
      "A Conferência de Saúde reunir-se-á a cada quatro anos com a representação dos vários segmentos sociais, para avaliar a situação de saúde e propor as diretrizes para a formulação da política de saúde."
    ],
    gabarito: 3,
    comentario: "Gabarito: D (Incorreta).\n\n• Alternativa D (INCORRETA — é o gabarito): Segundo o Art. 1º, § 2º da Lei 8.142/90, o Conselho de Saúde tem caráter PERMANENTE e DELIBERATIVO (e não transitório e consultivo).\n• Todas as demais alternativas (A, B, C e E) reproduzem fielmente os parágrafos do Art. 1º da Lei nº 8.142/1990."
  },
  {
    id: "SUS-03",
    disciplina: "Legislação do SUS",
    assunto: "Decreto nº 7.508/2011 — Instrumentos de Gestão",
    origem: "real",
    banca: "EBSERH / IBFC (2023)",
    enunciado: "Para efeito do Decreto nº 7.508/2011, que regulamentou a Lei nº 8.080/90, considera-se:\n\nI. ______ - acordo de colaboração firmado entre entes federativos com a finalidade de organizar e integrar as ações e serviços de saúde na rede regionalizada e hierarquizada.\nII. ______ - instâncias de pactuação consensual entre os entes federativos para definição das regras da gestão compartilhada do SUS.\nIII. ______ - documento que estabelece critérios para o diagnóstico da doença ou do agravo à saúde; o tratamento preconizado; as posologias recomendadas; os mecanismos de controle clínico.\n\nAssinale a alternativa que preenche correta e respectivamente as lacunas:",
    alternativas: [
      "Rede de Atenção à Saúde / Portas de Entrada / Região de Saúde",
      "Comissões Intergestores / Região de Saúde / Portas de Entrada",
      "Região de Saúde / Serviços Especiais de Acesso Aberto / Contrato Organizativo da Ação Pública da Saúde",
      "Portas de Entrada / Rede de Atenção à Saúde / Região de Saúde",
      "Contrato Organizativo da Ação Pública da Saúde / Comissões Intergestores / Protocolo Clínico e Diretriz Terapêutica"
    ],
    gabarito: 4,
    comentario: "Gabarito: E.\n\nConforme o Art. 2º do Decreto nº 7.508/2011:\n• I: Contrato Organizativo da Ação Pública da Saúde (COAP) — acordo de colaboração entre entes federativos.\n• II: Comissões Intergestores (CIT, CIB, CIR) — instâncias de pactuação consensual.\n• III: Protocolo Clínico e Diretriz Terapêutica (PCDT) — documento técnico com critérios diagnósticos e terapêuticos."
  },
  {
    id: "SUS-04",
    disciplina: "Legislação do SUS",
    assunto: "Constituição Federal de 1988 — Saúde",
    origem: "real",
    banca: "EBSERH / IBFC (2023)",
    enunciado: "De acordo com a Constituição Federal de 1988 (Art. 197), analise o texto abaixo:\n\n“São de relevância pública as ______ e serviços de saúde, cabendo ao Poder Público dispor, nos termos da lei, sobre sua regulamentação, fiscalização e ______, devendo sua execução ser feita diretamente ou através de terceiros e, também, por pessoa física ou jurídica de direito ______”.\n\nAssinale a alternativa que preenche correta e respectivamente as lacunas:",
    alternativas: [
      "medidas / sanção / público",
      "ações / controle / público",
      "medidas / sanção / privado",
      "medidas / controle / público",
      "ações / controle / privado"
    ],
    gabarito: 4,
    comentario: "Gabarito: E (ações / controle / privado).\n\nTexto literal do Art. 197 da CF/88: 'São de relevância pública as AÇÕES e serviços de saúde, cabendo ao Poder Público dispor, nos termos da lei, sobre sua regulamentação, fiscalização e CONTROLE, devendo sua execução ser feita diretamente ou através de terceiros e, também, por pessoa física ou jurídica de direito PRIVADO.'"
  },
  {
    id: "SUS-05",
    disciplina: "Legislação do SUS",
    assunto: "Lei nº 8.080/1990 — Vigilância Epidemiológica",
    origem: "real",
    banca: "Residência / USP (2021)",
    enunciado: "Entende-se por vigilância epidemiológica, nos termos da Lei nº 8.080/1990:",
    alternativas: [
      "um conjunto de ações capaz de eliminar, diminuir ou prevenir riscos à saúde, bem como de intervir nos problemas sanitários decorrentes do meio ambiente, da produção e circulação de bens e da prestação de serviços de interesse da saúde.",
      "um conjunto de ações que proporcionam o conhecimento, a detecção ou prevenção de qualquer mudança nos fatores determinantes e condicionantes de saúde individual ou coletiva, com a finalidade de recomendar e adotar as medidas de prevenção e controle das doenças ou agravos.",
      "a distribuição e os determinantes dos problemas de saúde (fenômenos e processos associados) em populações humanas.",
      "a difusão e propagação de doenças, sua frequência, seu modo de distribuição, sua evolução e a colocação dos meios necessários à sua prevenção.",
      "a prevenção e o controle de doenças transmissíveis, de doenças crônicas não transmissíveis, saúde ambiental e do trabalhador e análise de situação de saúde."
    ],
    gabarito: 1,
    comentario: "Gabarito: B.\n\n• Alternativa B (CORRETA): Definição exata de Vigilância Epidemiológica no Art. 6º, § 2º da Lei 8.080/90.\n• Alternativa A (INCORRETA): Descreve a Vigilância Sanitária (Art. 6º, § 1º).\n• Alternativas C, D e E (INCORRETAS): Trazem conceitos gerais de epidemiologia ou atribuições parciais, não a definição legal."
  },
  {
    id: "SUS-06",
    disciplina: "Legislação do SUS",
    assunto: "Decreto nº 7.508/2011 — Portas de Entrada",
    origem: "real",
    banca: "Residência / USP (2021)",
    enunciado: "São consideradas Portas de Entrada às ações e aos serviços de saúde nas Redes de Atenção à Saúde os serviços:",
    alternativas: [
      "de atenção primária, ambulatoriais especializados e de atenção hospitalar.",
      "de atenção primária, ambulatoriais especializados e serviços especiais de acesso aberto.",
      "ambulatoriais especializados, de atenção primária e de atenção de urgência e emergência.",
      "de atenção de urgência e emergência, ambulatoriais especializados e de atenção primária.",
      "de atenção primária, de atenção de urgência e emergência, de atenção psicossocial e especiais de acesso aberto."
    ],
    gabarito: 4,
    comentario: "Gabarito: E.\n\nSegundo o Art. 9º do Decreto nº 7.508/2011, são Portas de Entrada às ações e aos serviços de saúde nas Redes de Atenção à Saúde:\nI - atenção primária;\nII - atenção de urgência e emergência;\nIII - atenção psicossocial;\nIV - especiais de acesso aberto.\nAtenção ambulatorial especializada e hospitalar NÃO são portas de entrada (dependem de referenciamento)."
  },
  {
    id: "SUS-07",
    disciplina: "Legislação do SUS",
    assunto: "Lei nº 8.080/1990 — Atualizações (2023–2025)",
    origem: "ia",
    banca: "Inédita (Padrão FGV / EBSERH)",
    enunciado: "Considerando as alterações recentes promovidas na Lei nº 8.080/1990 (Lei Orgânica da Saúde), especialmente no que tange aos princípios do SUS (Art. 7º) e à transparência na gestão (Art. 6º-A), assinale a alternativa CORRETA:",
    alternativas: [
      "As instâncias gestoras do SUS devem disponibilizar na internet os estoques de medicamentos das farmácias públicas sob sua gestão, com atualização mensal e acesso restrito a profissionais cadastrados.",
      "Foi incluída como princípio do SUS a proteção integral dos direitos humanos de todos os usuários, com especial atenção à identificação de maus-tratos, negligência e violência sexual praticados contra crianças e adolescentes.",
      "A atenção humanizada permanece como diretriz exclusiva da Política Nacional de Humanização (PNH), não tendo sido incorporada ao rol de princípios do Art. 7º da Lei nº 8.080/1990.",
      "As mulheres vítimas de violência doméstica têm direito a atendimento no SUS, porém a garantia de privacidade e restrição de acesso ao agressor aplica-se apenas à rede própria, excluindo a rede conveniada.",
      "A assistência toxicológica e a saúde bucal foram incorporadas ao campo de atuação do SUS exclusivamente por meio de portarias ministeriais, sem previsão expressa no Art. 6º da Lei nº 8.080/1990."
    ],
    gabarito: 1,
    comentario: "Gabarito: B (Correta).\n\n• B (CORRETA): A Lei nº 14.679/2023 acrescentou o inciso XV ao Art. 7º da Lei 8.080/90 exatamente com essa redação.\n• A (INCORRETA): O Art. 6º-A (Lei 14.654/2023) exige atualização QUINZENAL (não mensal) e de forma acessível ao cidadão comum.\n• C (INCORRETA): A Lei nº 15.126/2025 acrescentou o inciso XVI ('atenção humanizada') ao Art. 7º.\n• D (INCORRETA): O parágrafo único do Art. 7º (Lei 14.847/2024) garante privacidade tanto na rede própria quanto na CONVENIADA.\n• E (INCORRETA): Saúde bucal (Lei 14.572/2023) e assistência toxicológica (Lei 14.715/2023) estão expressamente no Art. 6º."
  },
  {
    id: "SUS-08",
    disciplina: "Legislação do SUS",
    assunto: "Lei nº 8.080/1990 — Atendimento Domiciliar",
    origem: "ia",
    banca: "Inédita (Padrão IBFC)",
    enunciado: "Um paciente em pós-operatório de cirurgia ortopédica de grande porte recebe indicação médica para atendimento e internação domiciliar pelo SUS (Art. 19-I da Lei nº 8.080/1990). Para que essa modalidade assistencial seja implementada em conformidade com a lei, é obrigatório que:",
    alternativas: [
      "a equipe seja composta exclusivamente por médico e enfermeiro, podendo o fisioterapeuta atuar apenas em nível ambulatorial.",
      "haja indicação médica, com expressa concordância do paciente e de sua família.",
      "o atendimento domiciliar substitua integralmente os níveis preventivo e reabilitador, focando apenas na terapia medicamentosa.",
      "a concordância da família seja dispensada nos casos em que o médico assistente julgar haver risco de reinternação.",
      "os procedimentos fisioterapêuticos sejam custeados pelo próprio paciente, visto que não integram o rol mínimo da internação domiciliar."
    ],
    gabarito: 1,
    comentario: "Gabarito: B (Correta).\n\n• B (CORRETA): Conforme o Art. 19-I, § 3º da Lei 8.080/90, o atendimento e a internação domiciliares só poderão ser realizados por indicação médica, com EXPRESSA CONCORDÂNCIA do paciente e de sua família.\n• A e E (INCORRETAS): O § 1º inclui expressamente procedimentos médicos, de enfermagem, FISIOTERAPÊUTICOS, psicológicos e de assistência social.\n• C (INCORRETA): O § 2º prevê atuação nos níveis da medicina preventiva, terapêutica e reabilitadora.\n• D (INCORRETA): A concordância nunca é dispensada."
  },
  {
    id: "SUS-09",
    disciplina: "Legislação do SUS",
    assunto: "Resolução CNS nº 453/2012 — Conselhos de Saúde",
    origem: "ia",
    banca: "Inédita (Padrão FGV)",
    enunciado: "No âmbito da organização e funcionamento dos Conselhos de Saúde, conforme as diretrizes da Resolução CNS nº 453/2012, assinale a afirmativa correta quanto à composição e às vedações:",
    alternativas: [
      "A representação nos Conselhos de Saúde deve observar 50% de usuários, 25% de trabalhadores da saúde e 25% de prestadores de serviços públicos e privados.",
      "É permitida a participação de membros eleitos do Poder Legislativo como conselheiros titulares, desde que representem a comissão de saúde da câmara municipal.",
      "É vedada a participação de membros eleitos do Poder Legislativo, representantes do Poder Judiciário e do Ministério Público como conselheiros nos Conselhos de Saúde.",
      "O presidente do Conselho de Saúde é cargo nato do Secretário Municipal ou Estadual de Saúde, não podendo ser submetido à eleição pelo plenário.",
      "As funções de conselheiro de saúde são remuneradas por meio de gratificação de presença, visando garantir a independência técnica dos representantes."
    ],
    gabarito: 2,
    comentario: "Gabarito: C (Correta).\n\n• C (CORRETA): A 3ª Diretriz da Resolução CNS 453/2012 veda expressamente a participação de membros eleitos do Poder Legislativo, representação do Poder Judiciário e do Ministério Público como conselheiros.\n• A (INCORRETA): Os 25% finais englobam representantes de GOVERNO e prestadores de serviços conveniados/sem fins lucrativos (não apenas prestadores).\n• D (INCORRETA): O presidente é eleito entre os membros do Conselho.\n• E (INCORRETA): A função de conselheiro é de relevância pública e NÃO remunerada."
  },
  {
    id: "SUS-10",
    disciplina: "Legislação do SUS",
    assunto: "Constituição Federal — Seguridade Social",
    origem: "ia",
    banca: "Inédita (Padrão IBFC)",
    enunciado: "De acordo com o Art. 194 da Constituição Federal de 1988, a Seguridade Social compreende um conjunto integrado de ações de iniciativa dos Poderes Públicos e da sociedade, destinadas a assegurar os direitos relativos à saúde, à previdência e à assistência social. Assinale a alternativa que NÃO corresponde a um objetivo constitucional da Seguridade Social:",
    alternativas: [
      "Universalidade da cobertura e do atendimento.",
      "Uniformidade e equivalência dos benefícios e serviços às populações urbanas e rurais.",
      "Irredutibilidade do valor dos benefícios.",
      "Seletividade e distributividade na prestação dos benefícios e serviços.",
      "Centralização administrativa da gestão, com direção exclusiva da União."
    ],
    gabarito: 4,
    comentario: "Gabarito: E (Não corresponde — é o gabarito).\n\n• E (INCORRETA): O Art. 194, parágrafo único, inciso VII prevê o caráter DEMOCRÁTICO e DESCENTRALIZADO da administração, mediante gestão quadripartite (trabalhadores, empregadores, aposentados e Governo), e nunca centralização exclusiva na União.\n• A, B, C e D reproduzem literalmente os incisos I, II, III e IV do Art. 194, parágrafo único, da CF/88."
  },
  {
    id: "EBS-01",
    disciplina: "Legislação EBSERH",
    assunto: "Lei nº 12.550/2011 — Finalidades da EBSERH",
    origem: "real",
    banca: "EBSERH / FGV (2025)",
    enunciado: "A Empresa Brasileira de Serviços Hospitalares (Ebserh) é uma empresa pública vinculada ao Ministério da Educação, criada pela Lei Federal nº 12.550/2011.\nA respeito de suas finalidades, analise as afirmativas a seguir e assinale (V) para a verdadeira e (F) para a falsa:\n\n( ) Oferecer suporte ao Sistema Único de Saúde (SUS): a empresa contribui para o atendimento da população por meio dos hospitais universitários.\n( ) Administrar hospitais universitários federais: a Ebserh gerencia e aprimora a infraestrutura e os serviços dos hospitais vinculados às universidades federais que estabeleceram contrato com ela.\n( ) Apoiar o ensino e a pesquisa: a empresa valoriza e ampara o ensino-aprendizagem e a formação de pessoas no campo da saúde pública em instituições federais de ensino superior e em instituições congêneres.\n\nAs afirmativas são, respectivamente:",
    alternativas: [
      "V – F – V.",
      "F – V – V.",
      "V – V – F.",
      "V – F – F.",
      "V – V – V."
    ],
    gabarito: 4,
    comentario: "Gabarito: E (V – V – V).\n\nTodas as três afirmativas estão em plena consonância com os Arts. 3º e 4º da Lei nº 12.550/2011:\n• 1ª (V): As atividades de assistência à saúde estão inseridas integral e exclusivamente no âmbito do SUS (Art. 3º, § 1º).\n• 2ª (V): Compete à Ebserh administrar unidades hospitalares mediante contrato com as instituições federais de ensino (Arts. 4º, I e 6º).\n• 3ª (V): A Ebserh presta apoio ao ensino, pesquisa, extensão e formação de pessoas no campo da saúde pública em IFES e instituições congêneres (Art. 3º, caput)."
  },
  {
    id: "EBS-02",
    disciplina: "Legislação EBSERH",
    assunto: "Lei nº 12.550/2011 — Quadro de Pessoal e Cessão",
    origem: "real",
    banca: "EBSERH / FGV (2025)",
    enunciado: "A Lei nº 12.550/2011 e o Regulamento de Pessoal da Empresa Brasileira de Serviços Hospitalares (Ebserh) disponibilizam normativas a respeito dos integrantes do quadro de pessoal da Empresa.\nConsiderando as normas citadas, é correto afirmar que a Ebserh está autorizada a:",
    alternativas: [
      "admitir profissional qualificado para realização de serviços técnicos especializados, por meio de indicação.",
      "recrutar terceirizados para funções gratificadas em unidades hospitalares, mediante processo seletivo simplificado.",
      "selecionar pessoal técnico e administrativo por tempo indeterminado, mediante concurso público.",
      "contratar empregados temporários, observado o prazo máximo de seis anos, mediante prestação de serviços.",
      "obter servidores titulares de cargo efetivo em exercício em instituição federal de ensino que possui contrato com a Empresa, mediante solicitação de cessão."
    ],
    gabarito: 4,
    comentario: "Gabarito: E (Oficial FGV — Prova Tipo 1).\n\n• E (CORRETA): Literalidade do Art. 7º da Lei nº 12.550/2011: os servidores titulares de cargo efetivo em exercício na instituição federal de ensino ou congênere poderão ser cedidos à Ebserh, assegurados os direitos e vantagens do órgão de origem.\n• A (INCORRETA): A admissão no quadro permanente exige concurso público (Art. 10), e temporários exigem processo seletivo simplificado (Art. 11).\n• B (INCORRETA): Não há recrutamento de terceirizados para funções gratificadas via processo seletivo simplificado.\n• D (INCORRETA): A soma dos contratos temporários de implantação (Art. 11, § 2º) não pode ultrapassar 5 anos (e não 6 anos)."
  },
  {
    id: "EBS-03",
    disciplina: "Legislação EBSERH",
    assunto: "Estatuto Social — Conselho de Administração",
    origem: "real",
    banca: "EBSERH / FGV (2025)",
    enunciado: "Segundo o Estatuto Social da Ebserh, o Conselho de Administração é um órgão colegiado composto por nove membros.\nA respeito desses membros, assinale a afirmativa correta:",
    alternativas: [
      "Um membro é o Presidente da Empresa, que ocupa a presidência executiva do conselho.",
      "Um membro é indicado pelo Ministro da Gestão e da Inovação em Serviços Públicos, sendo obrigatoriamente diretor de hospital universitário federal.",
      "Três membros são indicados pelo Ministro da Educação, dos quais um será o Presidente do Conselho e outro, o substituto em suas ausências e seus impedimentos.",
      "Um membro é reitor de universidade federal, eleito para o cargo pela Associação Nacional dos Docentes das Instituições Federais de Ensino Superior.",
      "Dois membros são representantes dos empregados, eleitos para participar das deliberações sobre assuntos que envolvam relações sindicais, remuneração e questões de previdência."
    ],
    gabarito: 2,
    comentario: "Gabarito: C.\n\n• C (CORRETA): Pelo Estatuto Social da Ebserh, o Ministro da Educação indica três membros do Conselho de Administração, sendo que o Presidente do Conselho e seu substituto são escolhidos dentre esses indicados (que não estejam na condição de membro independente).\n• A (INCORRETA): O Presidente da Ebserh integra o Conselho, mas é vedada a acumulação com a Presidência do Conselho de Administração.\n• D (INCORRETA): O reitor é indicado pela ANDIFES (Associação Nacional dos Dirigentes das IFES), não por associação de docentes.\n• E (INCORRETA): É apenas UM representante dos empregados, e ele NÃO participa de deliberações sobre relações sindicais, remuneração, benefícios e previdência complementar."
  },
  {
    id: "EBS-04",
    disciplina: "Legislação EBSERH",
    assunto: "Comissão de Ética da Ebserh (CEE)",
    origem: "real",
    banca: "EBSERH / FGV (2025)",
    enunciado: "A Comissão de Ética da Ebserh (CEE) está encarregada de orientar e aconselhar sobre as questões éticas dos colaboradores da instituição, no tratamento com as pessoas e com o patrimônio público.\nA CEE é um órgão autônomo, de caráter:",
    alternativas: [
      "deliberativo, cabendo-lhe deliberar sobre condutas antiéticas e sobre as transgressões das normas da Ebserh levadas ao seu conhecimento.",
      "consultivo, sendo de sua alçada o controle social e o apoio à Diretoria Executiva e ao Conselho de Administração na aplicação de eventuais medidas disciplinares.",
      "fiscalizador, cabendo-lhe inspecionar o cumprimento do limite de participação da empresa no custeio dos benefícios de assistência à saúde e de previdência complementar.",
      "orientador, pertencendo-lhe assessorar o Conselho de Administração nos processos de indicação, avaliação e remuneração dos administradores, conselheiros fiscais e demais membros de órgãos estatutários.",
      "assessorial, sendo de sua responsabilidade monitorar exposições de risco da Ebserh, podendo requerer, entre outras, informações detalhadas sobre políticas e procedimentos considerados impróprios."
    ],
    gabarito: 0,
    comentario: "Gabarito: A.\n\n• A (CORRETA): A Comissão de Ética da Ebserh (CEE) possui caráter deliberativo no âmbito ético, deliberando sobre condutas antiéticas e transgressões ao Código de Ética, podendo celebrar acordos de conduta ética e aplicar sanção de censura.\n• C (INCORRETA): Refere-se a atribuição do Conselho Fiscal.\n• D (INCORRETA): Refere-se ao Comitê de Pessoas, Elegibilidade, Sucessão e Remuneração.\n• E (INCORRETA): Refere-se ao Comitê de Auditoria."
  },
  {
    id: "EBS-05",
    disciplina: "Legislação EBSERH",
    assunto: "Lei nº 12.550/2011 — Natureza Jurídica, Licitação e Reativação",
    origem: "ia",
    banca: "Inédita (Padrão FGV / EBSERH)",
    enunciado: "Acerca do regime jurídico, financeiro e contratual da Empresa Brasileira de Serviços Hospitalares (EBSERH), disposto na Lei nº 12.550/2011, assinale a alternativa CORRETA:",
    alternativas: [
      "A EBSERH possui personalidade jurídica de direito público, capital social majoritário da União e vinculação administrativa ao Ministério da Saúde.",
      "É exigida licitação na modalidade concorrência para a contratação da EBSERH pela administração pública, mesmo quando voltada às atividades de seu objeto social.",
      "A partir da assinatura do contrato entre a EBSERH e a instituição de ensino superior, a empresa dispõe do prazo de até 1 (um) ano para reativação de leitos e serviços inativos por falta de pessoal.",
      "O lucro líquido apurado pela EBSERH deve ser recolhido integralmente ao Tesouro Nacional, vedado seu reinvestimento no objeto social da empresa.",
      "Os bens cedidos pelas instituições públicas federais de ensino à EBSERH passam a integrar definitivamente o patrimônio da empresa ao término do contrato."
    ],
    gabarito: 2,
    comentario: "Gabarito: C (Correta).\n\n• C (CORRETA): Literalidade do Art. 16 da Lei nº 12.550/2011: prazo de até 1 ano para reativação de leitos e serviços inativos por falta de pessoal.\n• A (INCORRETA): É empresa pública unipessoal de direito PRIVADO, capital 100% da União e vinculada ao Ministério da EDUCAÇÃO (Arts. 1º e 2º).\n• B (INCORRETA): É DISPENSADA a licitação para contratação da EBSERH pela administração pública no âmbito de seu objeto social (Art. 5º).\n• D (INCORRETA): O lucro líquido será REINVESTIDO no atendimento do objeto social, excetuadas reserva legal e reserva para contingência (Art. 8º, parágrafo único).\n• E (INCORRETA): Ao término do contrato, os bens cedidos serão DEVOLVIDOS à instituição cedente (Art. 13, parágrafo único)."
  },
  {
    id: "EBS-06",
    disciplina: "Legislação EBSERH",
    assunto: "Código de Ética e Conduta — Abrangência e Vedações",
    origem: "ia",
    banca: "Inédita (Padrão IBFC / EBSERH)",
    enunciado: "Um fisioterapeuta residente, atuando sem vínculo empregatício permanente em um hospital universitário da Rede Ebserh, fotografa um paciente em leito de UTI durante a mobilização precoce e publica a imagem em rede social profissional sem autorização do Superintendente. À luz do Código de Ética e Conduta da Ebserh (2ª edição), assinale a afirmativa CORRETA:",
    alternativas: [
      "O Código de Ética da Ebserh não se aplica a residentes, estagiários ou servidores cedidos, restringindo-se aos empregados celetistas do quadro permanente.",
      "A conduta viola vedação expressa do Código, que proíbe divulgar, sem expressa autorização do Superintendente nos hospitais (ou do vice-presidente na Administração Central), informações ou imagens de usuários, pacientes ou acompanhantes.",
      "O residente poderá afastar a infração ética caso comprove que desconhecia o teor do Código de Ética e Conduta no momento da publicação.",
      "O manuseio de aparelho celular para fins pessoais no ambiente assistencial é permitido sem restrições, desde que o profissional não publique imagens em redes sociais.",
      "Apenas empregados da Ebserh podem denunciar o fato à Ouvidoria-Geral, sendo vedada a denúncia por cidadãos externos ou acompanhantes."
    ],
    gabarito: 1,
    comentario: "Gabarito: B (Correta).\n\n• B (CORRETA): Art. 11, inciso X do Código de Ética veda divulgar, sem expressa autorização do Superintendente (hospitais) ou do vice-presidente (Administração Central), informações ou imagens de bens, profissionais ou usuários (pacientes/acompanhantes).\n• A (INCORRETA): O Art. 2º torna o Código obrigatório inclusive para residentes, estudantes, estagiários, terceirizados e servidores cedidos, ainda que sem retribuição financeira.\n• C (INCORRETA): Art. 11, I veda alegar desconhecimento do Código para defender-se.\n• D (INCORRETA): Art. 11, XVII veda manusear celular para fins pessoais de modo a comprometer a atividade laboral ou a segurança do paciente.\n• E (INCORRETA): Art. 21 permite que QUALQUER cidadão, empregado da Ebserh ou não, faça denúncia via Ouvidoria-Geral."
  },
  {
    id: "EBS-07",
    disciplina: "Legislação EBSERH",
    assunto: "Código de Ética — Sanções, CEE e Brindes",
    origem: "ia",
    banca: "Inédita (Padrão FGV / EBSERH)",
    enunciado: "Sobre a Comissão de Ética da Ebserh (CEE), a aplicação de sanções e o recebimento de brindes previstos no Código de Ética e Conduta da Ebserh, assinale a alternativa CORRETA:",
    alternativas: [
      "A sanção de censura ética aplicada pela CEE deve ser obrigatoriamente publicizada no Diário Oficial da União e na intranet como medida pedagógica.",
      "A CEE é composta por cinco membros titulares designados pelo Ministro da Educação, sem previsão de suplentes.",
      "É vedado ao colaborador aceitar brindes ou gratificações de pessoas jurídicas com as quais a Ebserh mantenha ou pretenda manter relação comercial, salvo nos casos protocolares e quando não houver valor comercial do objeto.",
      "A Ebserh deve disponibilizar treinamento sobre o Código de Ética e Conduta apenas no ato da admissão, não havendo previsão de periodicidade anual.",
      "A CEE possui competência exclusiva para aplicar penalidades de suspensão e demissão por justa causa em casos de desvio ético grave."
    ],
    gabarito: 2,
    comentario: "Gabarito: C (Correta).\n\n• C (CORRETA): Literalidade do Art. 11, inciso VI do Código de Ética e Conduta da Ebserh.\n• A (INCORRETA): Pelo Art. 27, § 2º, a censura ética NÃO é publicizada, sendo consignada em parecer encaminhado à área de gestão da Ebserh ou à CEP/PR.\n• B (INCORRETA): Art. 26, § 2º prevê composição por TRÊS agentes públicos da Ebserh e respectivos suplentes, designados pela Presidência da Empresa.\n• D (INCORRETA): Art. 29 determina treinamento periódico, NO MÍNIMO ANUAL, para empregados e administradores.\n• E (INCORRETA): Art. 27 confere à CEE competência para celebrar acordos de conduta ética e aplicar sanção de CENSURA (não suspensão/demissão)."
  },
  {
    id: "EBS-08",
    disciplina: "Legislação EBSERH",
    assunto: "Lei nº 12.550/2011 — Ressarcimento ao SUS e Controle",
    origem: "ia",
    banca: "Inédita (Padrão IBFC / EBSERH)",
    enunciado: "Com base nas disposições da Lei nº 12.550/2011 sobre a atuação da EBSERH no âmbito do SUS, o ressarcimento de despesas e o controle estatal, assinale a alternativa INCORRETA:",
    alternativas: [
      "As atividades de prestação de serviços de assistência à saúde da EBSERH estarão inseridas integral e exclusivamente no âmbito do Sistema Único de Saúde (SUS).",
      "É assegurado à EBSERH o ressarcimento das despesas com o atendimento de consumidores e respectivos dependentes de planos privados de assistência à saúde, observados os valores de referência da ANS.",
      "A atuação de membros da sociedade civil no Conselho Consultivo da EBSERH não será remunerada e será considerada como função relevante.",
      "A EBSERH e suas subsidiárias sujeitam-se à fiscalização dos órgãos de controle interno do Poder Executivo e ao controle externo do Congresso Nacional, com auxílio do Tribunal de Contas da União.",
      "Por se tratar de empresa pública federal vinculada ao Ministério da Educação, a EBSERH está dispensada de observar as orientações da Política Nacional de Saúde do Ministério da Saúde."
    ],
    gabarito: 4,
    comentario: "Gabarito: E (Incorreta — é o gabarito).\n\n• E (INCORRETA): Embora vinculada ao Ministério da Educação, o Art. 3º, § 2º da Lei nº 12.550/2011 determina expressamente que, no desenvolvimento de suas atividades de assistência à saúde, a EBSERH observará as orientações da Política Nacional de Saúde, de responsabilidade do Ministério da Saúde.\n• A (CORRETA): Art. 3º, § 1º.\n• B (CORRETA): Art. 3º, § 3º.\n• C (CORRETA): Art. 9º, § 4º.\n• D (CORRETA): Art. 14."
  },
  {
    id: "FIS-01",
    disciplina: "Fisioterapia Específica",
    assunto: "Avaliação Funcional — Mobilidade e Equilíbrio",
    origem: "real",
    banca: "EBSERH / FGV (2025)",
    enunciado: "Para avaliar a mobilidade e o equilíbrio funcional, o fisioterapeuta mede o tempo em segundos que o indivíduo leva para se levantar de uma cadeira, percorrer uma distância de três metros, girar, retornar para a cadeira e sentar-se novamente.\nO cronômetro é disparado após o sinal de partida e parado somente quando o indivíduo se coloca novamente na posição inicial, sentado com as costas apoiadas na cadeira.\n\nO procedimento descrito é a aplicação do seguinte teste:",
    alternativas: [
      "Test Timed Up and Go (TUG).",
      "Dynamic Gait Index (DGI).",
      "Medida de Independência Funcional (MIF).",
      "Escala de Avaliação de Fugl-Meyer (EFM).",
      "Velocidade da marcha dos 10 metros."
    ],
    gabarito: 0,
    comentario: "Gabarito: A (Test Timed Up and Go — TUG).\n\n• A (CORRETA): O TUG avalia mobilidade funcional, transferências, marcha em 3 metros, giro de 180° e retorno à cadeira, cronometrado em segundos.\n• B (INCORRETA): O DGI avalia 8 tarefas de marcha com mudanças de velocidade, movimentos cefálicos, obstáculos e escadas.\n• C (INCORRETA): A MIF é uma escala de 18 itens (motores e cognitivos) para independência em AVDs.\n• D (INCORRETA): A Fugl-Meyer avalia comprometimento sensório-motor pós-AVE.\n• E (INCORRETA): O teste de 10 metros mede apenas a velocidade linear de marcha."
  },
  {
    id: "FIS-02",
    disciplina: "Fisioterapia Específica",
    assunto: "Cinesiologia e Estabilização Lombar",
    origem: "real",
    banca: "EBSERH / FGV (2025)",
    enunciado: "Conciliar estabilidade e mobilidade para a coluna vertebral é um desafio. Na região lombar, a estabilidade e a mobilidade são obtidas pela ação de músculos globais ou locais.\nNessa região há um músculo de estabilidade local que desempenha papel de pré-fixação, pois é ativado antes do início de qualquer movimento ou perturbação e que, em conjunto com outros músculos, é um provedor ativo do controle rotacional e lateral da coluna, enquanto mantém níveis adequados de pressão intra-abdominal, aumentando a rigidez da coluna lombar.\n\nO texto refere-se ao seguinte músculo:",
    alternativas: [
      "oblíquo interno.",
      "tensor da fáscia lata.",
      "quadrado do lombar.",
      "reto do abdome.",
      "transverso do abdome."
    ],
    gabarito: 4,
    comentario: "Gabarito: E (Transverso do abdome).\n\n• E (CORRETA): O transverso do abdome é o principal estabilizador local (sistema profundo), com ativação antecipatória (feedforward/pré-fixação) antes do movimento dos membros, elevando a pressão intra-abdominal e tensionando a fáscia toracolombar.\n• A, C e D (INCORRETAS): Atuam majoritariamente no sistema global ou como mobilizadores/estabilizadores secundários.\n• B (INCORRETA): O tensor da fáscia lata atua no quadril e joelho."
  },
  {
    id: "FIS-03",
    disciplina: "Fisioterapia Específica",
    assunto: "Eletrotermofototerapia — Recursos Físicos",
    origem: "real",
    banca: "EBSERH / FGV (2025)",
    enunciado: "Relacione cada recurso físico a seguir à descrição de seu principal efeito terapêutico:\n\n1. Estimulação Elétrica Nervosa Transcutânea (TENS)\n2. Estimulação Elétrica Funcional (FES)\n3. Ultrassom terapêutico\n4. Laser\n\n( ) Efeitos térmicos que levam a relaxamento muscular e melhoria da elasticidade tecidual.\n( ) Reduz a percepção da dor pela liberação de endorfinas e a modulação da condução nervosa.\n( ) Absorvida pelo citocromo c oxidase, melhora o reparo do tecido e o metabolismo oxidativo celular.\n( ) Facilita a realização de movimentos funcionais e ajuda a prevenir a atrofia muscular.\n\nA relação correta, na ordem apresentada, é:",
    alternativas: [
      "1 – 2 – 3 – 4.",
      "3 – 4 – 2 – 1.",
      "4 – 3 – 1 – 2.",
      "3 – 1 – 4 – 2.",
      "4 – 1 – 2 – 3."
    ],
    gabarito: 3,
    comentario: "Gabarito: D (3 – 1 – 4 – 2).\n\n• (3) Ultrassom terapêutico: no modo contínuo, produz efeitos térmicos profundos que aumentam a extensibilidade do colágeno e promovem relaxamento muscular.\n• (1) TENS: analgesia via Teoria das Comportas (modulação da condução nervosa) e liberação de opioides endógenos (endorfinas).\n• (4) Laser: fotobiomodulação com absorção de fótons pelo cromóforo mitocondrial citocromo c oxidase, aumentando síntese de ATP e reparo tecidual.\n• (2) FES: despolarização neuromuscular para gerar contração funcional e prevenir atrofia por desuso."
  },
  {
    id: "FIS-04",
    disciplina: "Fisioterapia Específica",
    assunto: "Fisioterapia Respiratória — Semiologia",
    origem: "real",
    banca: "EBSERH / FGV (2025)",
    enunciado: "Em fisioterapia respiratória, são observados o padrão e o ritmo respiratórios que podem indicar alterações patológicas.\nO ritmo respiratório que apresenta uma fase de apneia seguida de uma série de inspirações profundas até o máximo, seguida de decréscimo até nova pausa, caracteriza uma anormalidade do ritmo e da frequência respiratória conhecida como:",
    alternativas: [
      "respiração atáxica.",
      "respiração de Biot.",
      "hiperpneia.",
      "taquipneia.",
      "respiração de Cheyne-Stokes."
    ],
    gabarito: 4,
    comentario: "Gabarito: E (Respiração de Cheyne-Stokes).\n\n• E (CORRETA): A respiração de Cheyne-Stokes apresenta padrão cíclico em crescendo-decrescendo (incursões cada vez mais profundas até um pico, seguidas de diminuição progressiva até um período de apneia), comum em insuficiência cardíaca grave e lesões neurológicas.\n• A e B (INCORRETAS): A respiração de Biot (atáxica) é totalmente irregular em ritmo e amplitude, com pausas imprevisíveis.\n• C e D (INCORRETAS): Hiperpneia é aumento da profundidade ventilatória; taquipneia é aumento da frequência respiratória."
  },
  {
    id: "FIS-05",
    disciplina: "Fisioterapia Específica",
    assunto: "Agentes Físicos — Ultrassom Terapêutico (Cameron)",
    origem: "ia",
    banca: "Inédita (Padrão FGV / Cameron)",
    enunciado: "Um fisioterapeuta planeja aplicar ultrassom terapêutico com objetivo térmico (aumento da extensibilidade do colágeno) em um paciente com fibrose crônica no tendão de Aquiles (estrutura superficial a cerca de 1,5 cm de profundidade), utilizando um cabeçote cuja ERA é de 5 cm².\nCom base nos princípios biofísicos de Cameron (Cap. 7), assinale a conduta tecnicamente CORRETA:",
    alternativas: [
      "Selecionar frequência de 1 MHz no modo contínuo, pois 1 MHz aquece tecidos superficiais três vezes mais rápido que 3 MHz.",
      "Selecionar frequência de 3 MHz no modo contínuo (0,5 a 1,0 W/cm²), tratar uma área equivalente a 2 a 4 vezes a ERA (10 a 20 cm²) com movimentação constante (~4 cm/s) e realizar o alongamento durante ou imediatamente nos primeiros 3 a 5 minutos após a aplicação.",
      "Manter o cabeçote estacionário sobre o ponto de maior fibrose para maximizar a formação de ondas estacionárias e potencializar o aquecimento periosteal.",
      "Tratar uma área extensa de 50 cm² (10x a ERA) por 5 minutos para garantir elevação homogênea da temperatura entre 40°C e 45°C.",
      "Aguardar 15 minutos após o término da aplicação para iniciar o alongamento passivo, permitindo que a vasodilatação local reduza a rigidez do tendão."
    ],
    gabarito: 1,
    comentario: "Gabarito: B (Correta).\n\n• B (CORRETA): Para estruturas superficiais (1–2 cm), utiliza-se 3 MHz (absorção ~3x mais rápida que 1 MHz, exigindo menor intensidade: 0,5 a 1,0 W/cm²). A área deve ser de 2x a 4x a ERA com movimento constante (~4 cm/s) e o alongamento deve aproveitar a 'janela de alongamento' (durante ou nos 3–5 min imediatos).\n• A (INCORRETA): Inverte as frequências — 3 MHz é superficial e aquece 3x mais rápido; 1 MHz penetra até 5 cm.\n• C (INCORRETA): Cabeçote parado gera ondas estacionárias, pontos quentes (BNR) e risco de lesão endotelial/queimação periosteal.\n• D (INCORRETA): Áreas > 4x a ERA não atingem dose térmica terapêutica.\n• E (INCORRETA): Esperar 15 min fecha a janela de alongamento pelo resfriamento tecidual."
  },
  {
    id: "FIS-06",
    disciplina: "Fisioterapia Específica",
    assunto: "Agentes Físicos — Ultrassom Pulsado e Contraindicações",
    origem: "ia",
    banca: "Inédita (Padrão IBFC / Cameron)",
    enunciado: "Em relação aos efeitos não térmicos, aplicações especiais e contraindicações do ultrassom terapêutico descritos por Cameron, assinale a alternativa CORRETA:",
    alternativas: [
      "O ultrassom pulsado com ciclo de trabalho de 20% é o padrão-ouro para efeitos não térmicos (cavitação estável e microfluxo acústico), sendo indicado na fase inflamatória aguda e proliferativa do reparo tecidual.",
      "A presença de implante metálico ortopédico configura contraindicação absoluta ao uso do ultrassom em qualquer modo, devido à incapacidade do metal em dissipar calor.",
      "A cavitação instável, caracterizada pela implosão violenta de microbolhas gasosas, é o principal mecanismo desejado para estimular a síntese de colágeno por fibroblastos.",
      "O ultrassom contínuo térmico é seguro sobre cimento ósseo cirúrgico e próteses de polietileno, pois polímeros não absorvem energia acústica.",
      "Na fonoforese, a introdução transdérmica de fármacos ocorre por repulsão elétrica de íons de mesma polaridade, de forma idêntica à iontoforese."
    ],
    gabarito: 0,
    comentario: "Gabarito: A (Correta).\n\n• A (CORRETA): O ciclo pulsado a 20% dissipa o calor na fase OFF e promove cavitação estável e microstreaming (aumento do influxo de Ca²+, angiogênese e síntese de colágeno), sendo seguro em fases agudas/subagudas.\n• B (INCORRETA): Implantes metálicos são PRECAUÇÃO (não contraindicação absoluta), pois o metal tem alta condutividade térmica e dissipa calor se o cabeçote permanecer em movimento.\n• C (INCORRETA): A cavitação INSTÁVEL causa lesão tecidual e deve ser evitada; o mecanismo benéfico é a cavitação ESTÁVEL.\n• D (INCORRETA): Cimento ósseo e implantes plásticos/polietileno são CONTRAINDICAÇÃO ABSOLUTA (aquecem rapidamente e desestabilizam o polímero).\n• E (INCORRETA): A fonoforese atua por mecanismo MECÂNICO (aumento da permeabilidade do estrato córneo), e não elétrico."
  },
  {
    id: "FIS-07",
    disciplina: "Fisioterapia Específica",
    assunto: "UTI — Desmame e Interrupção da Ventilação Mecânica",
    origem: "ia",
    banca: "Inédita (Padrão FGV / III Consenso VM)",
    enunciado: "Um paciente de 64 anos, em ventilação mecânica invasiva há 5 dias por pneumonia comunitária grave, apresenta melhora do quadro infeccioso e estabilidade hemodinâmica. A equipe de UTI avalia sua elegibilidade para o processo de desmame ventilatório.\nDe acordo com o III Consenso Brasileiro de Ventilação Mecânica (Desmame e Interrupção da VM), assinale a alternativa CORRETA:",
    alternativas: [
      "O Teste de Respiração Espontânea (TRE) pode ser realizado em tubo T com oxigênio suplementar, em CPAP de 5 cmH₂O ou em PSV de até 7 cmH₂O.",
      "Considera-se sucesso do desmame a manutenção da ventilação espontânea por pelo menos 12 horas após a extubação, sendo a reintubação precoce definida apenas quando ocorre em menos de 6 horas.",
      "A interrupção diária da sedação contínua não demonstrou impacto na redução do tempo de ventilação mecânica ou da permanência em UTI.",
      "Denomina-se ventilação mecânica prolongada a dependência de suporte ventilatório por mais de 24 horas consecutivas após falha em um único TRE.",
      "Em pacientes traqueostomizados, a retirada definitiva da via aérea artificial recebe a denominação técnica de extubação traqueal."
    ],
    gabarito: 0,
    comentario: "Gabarito: A (Correta).\n\n• A (CORRETA): Conforme o III Consenso Brasileiro de VM, o TRE (método de interrupção da VM) pode ser realizado em peça em 'T' enriquecida com O₂, CPAP de 5 cmH₂O ou PSV de até 7 cmH₂O.\n• B (INCORRETA): O sucesso do desmame exige manutenção da ventilação espontânea por pelo menos 48 HORAS (e reintubação precoce ocorre em < 48 horas).\n• C (INCORRETA): A interrupção diária da sedação possui Grau de Evidência A, reduzindo significativamente a duração da VM e o tempo de internação na UTI.\n• D (INCORRETA): VM prolongada é a dependência por > 6 h/dia por tempo superior a 3 semanas.\n• E (INCORRETA): Em pacientes traqueostomizados, a retirada da cânula denomina-se DECANULAÇÃO."
  },
  {
    id: "FIS-08",
    disciplina: "Fisioterapia Específica",
    assunto: "UTI — Mobilização Precoce em Paciente Crítico",
    origem: "ia",
    banca: "Inédita (Padrão IBFC / AMIB)",
    enunciado: "Com base nas Diretrizes Brasileiras de Mobilização Precoce em Unidade de Terapia Intensiva (AMIB / Rev Bras Ter Intensiva, 2019), assinale a afirmativa CORRETA:",
    alternativas: [
      "A fisioterapia precoce em pacientes críticos deve ser adiada até o 7º dia de ventilação mecânica, quando o risco de eventos adversos hemodinâmicos se torna nulo.",
      "As consequências funcionais do imobilismo decorrente da internação prolongada em UTI restringem-se ao período intra-hospitalar, revertendo-se espontaneamente em até 30 dias após a alta.",
      "Embora a equipe multidisciplinar deva identificar indicações e contraindicações, cabe ao fisioterapeuta definir o melhor modelo de intervenção, sua intensidade, periodicidade, continuidade ou interrupção.",
      "A mobilização precoce é contraindicada em pacientes sob ventilação mecânica invasiva, devendo ser reservada apenas aos pacientes já extubados e em respiração espontânea.",
      "As diretrizes recomendam que a mobilização em UTI seja feita sem hierarquia de atividades, priorizando imediatamente a deambulação independente no primeiro atendimento."
    ],
    gabarito: 2,
    comentario: "Gabarito: C (Correta).\n\n• C (CORRETA): Literalidade das Diretrizes Brasileiras de Mobilização Precoce em UTI (Aquim et al., 2019): a equipe multidisciplinar identifica indicações/contraindicações, mas cabe ao fisioterapeuta definir modelo, intensidade, periodicidade, continuidade ou interrupção.\n• A e D (INCORRETAS): As evidências demonstram benefício funcional e segurança da mobilização precoce já a partir das primeiras 48 horas da instituição da ventilação mecânica.\n• B (INCORRETA): As consequências do imobilismo podem se estender por até 5 ANOS após a alta hospitalar.\n• E (INCORRETA): A força-tarefa ERS/ESICM e as diretrizes brasileiras recomendam uma HIERARQUIA progressiva de atividades baseada na intensidade e resposta clínica."
  }
];

/* ==========================================================================
   ESTADO DA APLICAÇÃO & PERSISTÊNCIA (LOCALSTORAGE)
   ========================================================================== */

const STORAGE_KEYS = {
  ANSWERS: "qconcursos_answers_v1",
  SESSION_ANSWERS: "qconcursos_session_answers_v1",
  ELIMINATED: "qconcursos_eliminated_v1",
  NOTES: "qconcursos_notes_v1",
  CUSTOM_QUESTIONS: "qconcursos_custom_questions_v1",
  THEME: "qconcursos_theme_v1",
  EDITAL: "qconcursos_edital_v1"
};

const LETTERS = ["A", "B", "C", "D", "E"];

const MS403_WEIGHTS_40 = {
  "Legislação Federal do SUS": 20,
  "Língua Portuguesa": 5,
  "Direito Administrativo": 5,
  "Direito Constitucional": 5,
  "Raciocínio Lógico": 5
};

const MS403_WEIGHTS_20 = {
  "Legislação Federal do SUS": 10,
  "Língua Portuguesa": 3,
  "Direito Administrativo": 3,
  "Direito Constitucional": 2,
  "Raciocínio Lógico": 2
};

const state = {
  view: "home",     // 'home' | 'quiz'
  activeEdital: "ms403", // 'ms403' | 'legado'
  allQuestions: [],
  filteredQuestions: [],
  currentIndex: 0,
  selectedOption: null,
  answers: {},         // { [id]: { chosen: number, isCorrect: boolean } }
  sessionAnswers: {},  // { [id]: { isCorrect: boolean } } -> placar da sessão atual
  eliminated: {},      // { [id]: number[] }
  notes: {},        // { [id]: string }
  filters: {
    simulado: "todos",
    disciplina: "todas",
    banca: "todas",
    assunto: "todos",
    origem: "todas",
    status: "todos"
  }
};

/* ==========================================================================
   ELEMENTOS DO DOM
   ========================================================================== */

const el = {
  html: document.documentElement,
  // Navigation & Views
  homeScreen: document.getElementById("homeScreen"),
  quizScreen: document.getElementById("quizScreen"),
  quizFiltersBar: document.getElementById("quizFiltersBar"),
  progressTrack: document.getElementById("progressTrack"),
  bottomNav: document.getElementById("bottomNav"),
  btnBackHome: document.getElementById("btnBackHome"),
  btnBrandHome: document.getElementById("btnBrandHome"),
  // Home Screen Elements
  homeStatTotalBank: document.getElementById("homeStatTotalBank"),
  homeStatAnswered: document.getElementById("homeStatAnswered"),
  homeStatAccuracy: document.getElementById("homeStatAccuracy"),
  homeStatSessionDetail: document.getElementById("homeStatSessionDetail"),
  btnResetScoreHome: document.getElementById("btnResetScoreHome"),
  homeStatNotes: document.getElementById("homeStatNotes"),
  homeDisciplinaChips: document.getElementById("homeDisciplinaChips"),
  homeOrigemGroup: document.getElementById("homeOrigemGroup"),
  homeBancaChips: document.getElementById("homeBancaChips"),
  homeAssuntoSelect: document.getElementById("homeAssuntoSelect"),
  homeStatusSelect: document.getElementById("homeStatusSelect"),
  btnStartQuiz: document.getElementById("btnStartQuiz"),
  // Topbar Stats & Quiz Filters
  statHits: document.getElementById("statHits"),
  statTotalAnswered: document.getElementById("statTotalAnswered"),
  statPct: document.getElementById("statPct"),
  progressBar: document.getElementById("progressBar"),
  filterDisciplina: document.getElementById("filterDisciplina"),
  filterBanca: document.getElementById("filterBanca"),
  filterAssunto: document.getElementById("filterAssunto"),
  filterOrigem: document.getElementById("filterOrigem"),
  filterStatus: document.getElementById("filterStatus"),
  questionNavBar: document.getElementById("questionNavBar"),
  qCounterText: document.getElementById("qCounterText"),
  qIdTag: document.getElementById("qIdTag"),
  questionCard: document.getElementById("questionCard"),
  qOriginBadge: document.getElementById("qOriginBadge"),
  qBancaBadge: document.getElementById("qBancaBadge"),
  qAnsweredBadge: document.getElementById("qAnsweredBadge"),
  qDisciplina: document.getElementById("qDisciplina"),
  qAssunto: document.getElementById("qAssunto"),
  qEnunciado: document.getElementById("qEnunciado"),
  optionsList: document.getElementById("optionsList"),
  btnResponder: document.getElementById("btnResponder"),
  feedbackPanel: document.getElementById("feedbackPanel"),
  feedbackBanner: document.getElementById("feedbackBanner"),
  feedbackTitle: document.getElementById("feedbackTitle"),
  feedbackSubtitle: document.getElementById("feedbackSubtitle"),
  qComentario: document.getElementById("qComentario"),
  emptyState: document.getElementById("emptyState"),
  btnClearFilters: document.getElementById("btnClearFilters"),
  btnPrev: document.getElementById("btnPrev"),
  btnNext: document.getElementById("btnNext"),
  navPositionLabel: document.getElementById("navPositionLabel"),
  btnThemeToggle: document.getElementById("btnThemeToggle"),
  btnResetScore: document.getElementById("btnResetScore"),
  btnResetProgress: document.getElementById("btnResetProgress"),
  // Notes
  btnToggleNotes: document.getElementById("btnToggleNotes"),
  notesBody: document.getElementById("notesBody"),
  qNotesInput: document.getElementById("qNotesInput"),
  notesSavedBadge: document.getElementById("notesSavedBadge"),
  btnClearNote: document.getElementById("btnClearNote"),
  // Drawer
  btnOpenDrawer: document.getElementById("btnOpenDrawer"),
  btnBottomMap: document.getElementById("btnBottomMap"),
  drawerBackdrop: document.getElementById("drawerBackdrop"),
  btnCloseDrawer: document.getElementById("btnCloseDrawer"),
  questionGrid: document.getElementById("questionGrid"),
  // Import Modal
  btnOpenImport: document.getElementById("btnOpenImport"),
  importModalBackdrop: document.getElementById("importModalBackdrop"),
  btnCloseImport: document.getElementById("btnCloseImport"),
  jsonInputArea: document.getElementById("jsonInputArea"),
  importFeedback: document.getElementById("importFeedback"),
  btnConfirmImport: document.getElementById("btnConfirmImport"),
  btnExportJson: document.getElementById("btnExportJson"),
  btnClearCustomQuestions: document.getElementById("btnClearCustomQuestions"),
  // Print
  btnPrintSimulado: document.getElementById("btnPrintSimulado"),
  printSimuladoArea: document.getElementById("printSimuladoArea"),
  // MS 403 Hub & Sync
  editalSwitcher: document.getElementById("editalSwitcher"),
  ms403EditalSub: document.getElementById("ms403EditalSub"),
  ms403Hub: document.getElementById("ms403Hub"),
  simuladosGrid: document.getElementById("simuladosGrid"),
  btnQuickDaily20: document.getElementById("btnQuickDaily20"),
  btnQuickExam40: document.getElementById("btnQuickExam40"),
  btnQuickErrors: document.getElementById("btnQuickErrors"),
  btnShowAllSimulados: document.getElementById("btnShowAllSimulados"),
  progressSyncArea: document.getElementById("progressSyncArea"),
  progressSyncFeedback: document.getElementById("progressSyncFeedback"),
  btnExportProgress: document.getElementById("btnExportProgress"),
  btnImportProgress: document.getElementById("btnImportProgress")
};

/* ==========================================================================
   INICIALIZAÇÃO & TRANSIÇÃO DE TELAS (HOME <-> QUIZ)
   ========================================================================== */

function init() {
  loadTheme();
  loadPersistedData();
  refreshAllFilterControls();
  applyFilters();
  showHomeScreen();
  bindEvents();
}

function showHomeScreen() {
  state.view = "home";
  el.homeScreen.hidden = false;
  el.quizScreen.hidden = true;
  el.quizFiltersBar.hidden = true;
  el.progressTrack.hidden = true;
  el.bottomNav.hidden = true;
  el.btnOpenDrawer.hidden = true;
  el.btnBackHome.hidden = true;
  renderHomeChipsAndSummary();
  updateGlobalStats();
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function startQuizScreen() {
  if (state.filteredQuestions.length === 0) return;
  state.view = "quiz";
  el.homeScreen.hidden = true;
  el.quizScreen.hidden = false;
  el.quizFiltersBar.hidden = false;
  el.progressTrack.hidden = false;
  el.bottomNav.hidden = false;
  el.btnOpenDrawer.hidden = false;
  el.btnBackHome.hidden = false;
  renderCurrentQuestion();
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function extractBancaName(bancaStr) {
  if (!bancaStr) return "Outras";
  const upper = bancaStr.toUpperCase();
  if (upper.includes("AVALIA")) return "Instituto Avalia";
  if (upper.includes("AOCP")) return "Instituto AOCP";
  if (upper.includes("FGV")) return "FGV";
  if (upper.includes("IBFC")) return "IBFC";
  if (upper.includes("USP")) return "USP";
  if (upper.includes("CEBRASPE") || upper.includes("CESPE")) return "CEBRASPE";
  if (upper.includes("FCC")) return "FCC";
  if (upper.includes("VUNESP")) return "VUNESP";
  return bancaStr.trim();
}

function loadTheme() {
  const savedTheme = localStorage.getItem(STORAGE_KEYS.THEME) || "dark";
  el.html.setAttribute("data-theme", savedTheme);
}

function toggleTheme() {
  const current = el.html.getAttribute("data-theme");
  const next = current === "dark" ? "light" : "dark";
  el.html.setAttribute("data-theme", next);
  localStorage.setItem(STORAGE_KEYS.THEME, next);
}

function getEditalQuestions(edital, customList) {
  const msBank = Array.isArray(window.BANCO_MS403) ? window.BANCO_MS403 : [];
  if (edital === "ms403") {
    const customMs = customList.filter(q => q.edital === "ms403");
    return [...msBank, ...customMs];
  }
  const customLegado = customList.filter(q => q.edital !== "ms403");
  return [...DEFAULT_QUESTIONS, ...customLegado];
}

function loadPersistedData() {
  try {
    state.answers = JSON.parse(localStorage.getItem(STORAGE_KEYS.ANSWERS)) || {};
    const rawSession = localStorage.getItem(STORAGE_KEYS.SESSION_ANSWERS);
    if (rawSession !== null) {
      state.sessionAnswers = JSON.parse(rawSession) || {};
    } else {
      state.sessionAnswers = {};
      Object.entries(state.answers).forEach(([id, ans]) => {
        state.sessionAnswers[id] = { isCorrect: Boolean(ans.isCorrect) };
      });
    }
    state.eliminated = JSON.parse(localStorage.getItem(STORAGE_KEYS.ELIMINATED)) || {};
    state.notes = JSON.parse(localStorage.getItem(STORAGE_KEYS.NOTES)) || {};
    const savedEdital = localStorage.getItem(STORAGE_KEYS.EDITAL);
    const msBank = Array.isArray(window.BANCO_MS403) ? window.BANCO_MS403 : [];
    state.activeEdital = savedEdital || (msBank.length > 0 ? "ms403" : "legado");
    const custom = JSON.parse(localStorage.getItem(STORAGE_KEYS.CUSTOM_QUESTIONS)) || [];
    state.allQuestions = getEditalQuestions(state.activeEdital, custom);
  } catch {
    state.activeEdital = "legado";
    state.allQuestions = [...DEFAULT_QUESTIONS];
  }
}

function switchEdital(edital) {
  state.activeEdital = edital;
  localStorage.setItem(STORAGE_KEYS.EDITAL, edital);
  let custom = [];
  try {
    custom = JSON.parse(localStorage.getItem(STORAGE_KEYS.CUSTOM_QUESTIONS)) || [];
  } catch { custom = []; }
  state.allQuestions = getEditalQuestions(edital, custom);
  state.filters = { simulado: "todos", disciplina: "todas", banca: "todas", assunto: "todos", origem: "todas", status: "todos" };
  refreshAllFilterControls();
  applyFilters();
  renderHomeChipsAndSummary();
}

function saveState(key, data) {
  localStorage.setItem(key, JSON.stringify(data));
}

/* ==========================================================================
   FILTROS & CONFIGURADOR DO MENU INICIAL
   ========================================================================== */

function refreshAllFilterControls() {
  populateDisciplinaFilter();
  populateBancaFilter();
  populateAssuntoFilter();
  renderHomeChipsAndSummary();
}

function populateDisciplinaFilter() {
  const disciplinas = [...new Set(state.allQuestions.map(q => q.disciplina))];
  el.filterDisciplina.innerHTML = `<option value="todas">Todas as Matérias</option>`;
  disciplinas.forEach(d => {
    const opt = document.createElement("option");
    opt.value = d;
    opt.textContent = d;
    el.filterDisciplina.appendChild(opt);
  });
  el.filterDisciplina.value = state.filters.disciplina;
}

function populateBancaFilter() {
  const bancas = [...new Set(state.allQuestions.map(q => extractBancaName(q.banca)))];
  el.filterBanca.innerHTML = `<option value="todas">Todas as Bancas</option>`;
  bancas.forEach(b => {
    const opt = document.createElement("option");
    opt.value = b;
    opt.textContent = `Banca: ${b}`;
    el.filterBanca.appendChild(opt);
  });
  el.filterBanca.value = state.filters.banca;
}

function populateAssuntoFilter() {
  const disc = state.filters.disciplina;
  const source = disc === "todas"
    ? state.allQuestions
    : state.allQuestions.filter(q => q.disciplina === disc);

  const assuntos = [...new Set(source.map(q => q.assunto))];
  const fillSelect = sel => {
    sel.innerHTML = `<option value="todos">Todos os Assuntos</option>`;
    assuntos.forEach(a => {
      const opt = document.createElement("option");
      opt.value = a;
      opt.textContent = a;
      sel.appendChild(opt);
    });
    sel.value = state.filters.assunto;
  };
  fillSelect(el.filterAssunto);
  fillSelect(el.homeAssuntoSelect);
}

function renderSimuladosGrid() {
  if (!el.simuladosGrid) return;
  el.simuladosGrid.innerHTML = "";
  for (let sim = 1; sim <= 7; sim++) {
    const qs = state.allQuestions.filter(q => q.simulado === sim);
    const total = qs.length;
    const answered = qs.filter(q => Boolean(state.answers[q.id])).length;
    const hits = qs.filter(q => state.answers[q.id]?.isCorrect).length;
    const acc = answered > 0 ? Math.round((hits / answered) * 100) : 0;
    const progPct = total > 0 ? Math.round((answered / total) * 100) : 0;

    const card = document.createElement("button");
    card.type = "button";
    card.className = "sim-card";
    card.innerHTML = `
      <div class="sim-card-top">
        <span>SIMULADO ${String(sim).padStart(2, "0")}</span>
        <span class="sim-card-pct">${answered > 0 ? `${acc}%` : `${total}q`}</span>
      </div>
      <div class="sim-card-meta">${answered}/${total} resolvidas</div>
      <div class="sim-progress-track"><div class="sim-progress-fill" style="width:${progPct}%"></div></div>
    `;
    card.addEventListener("click", () => startSimulado(sim));
    el.simuladosGrid.appendChild(card);
  }
}

function startSimulado(simNum) {
  state.filters = { simulado: simNum, disciplina: "todas", banca: "todas", assunto: "todos", origem: "todas", status: "todos" };
  populateAssuntoFilter();
  applyFilters();
  renderHomeChipsAndSummary();
  startQuizScreen();
}

function shuffleArray(arr) {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function startProportionalBattery(totalSize) {
  const weights = totalSize === 40 ? MS403_WEIGHTS_40 : MS403_WEIGHTS_20;
  const chosen = [];

  Object.entries(weights).forEach(([disc, count]) => {
    const pool = state.allQuestions.filter(q => q.disciplina === disc);
    const unanswered = shuffleArray(pool.filter(q => !state.answers[q.id]));
    const wrong = shuffleArray(pool.filter(q => state.answers[q.id] && !state.answers[q.id].isCorrect));
    const right = shuffleArray(pool.filter(q => state.answers[q.id]?.isCorrect));
    const ordered = [...unanswered, ...wrong, ...right];
    chosen.push(...ordered.slice(0, count));
  });

  if (chosen.length === 0) return;
  state.filteredQuestions = chosen;
  state.currentIndex = 0;
  state.selectedOption = null;
  startQuizScreen();
}

function renderHomeChipsAndSummary() {
  if (el.editalSwitcher) {
    el.editalSwitcher.querySelectorAll(".edital-tab").forEach(btn => {
      btn.classList.toggle("active", btn.dataset.edital === state.activeEdital);
    });
  }
  if (el.ms403Hub) {
    el.ms403Hub.hidden = state.activeEdital !== "ms403";
  }
  if (state.activeEdital === "ms403") {
    renderSimuladosGrid();
    const simCount = state.allQuestions.filter(q => q.simulado >= 1 && q.simulado <= 7).length;
    const extraCount = state.allQuestions.filter(q => q.simulado === 0).length;
    if (el.ms403EditalSub) {
      el.ms403EditalSub.textContent = extraCount > 0
        ? `Instituto Avalia · ${simCount} (7×80) + ${extraCount} reais SUS`
        : `Instituto Avalia · ${simCount} questões (7×80)`;
    }
    if (el.btnShowAllSimulados) {
      el.btnShowAllSimulados.textContent = `Ver Todos (${state.allQuestions.length})`;
    }
  }

  // 1. Chips de Matéria
  const disciplinas = [...new Set(state.allQuestions.map(q => q.disciplina))];
  el.homeDisciplinaChips.innerHTML = "";

  const makeChip = (label, count, isActive, onClick) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "chip-btn" + (isActive ? " active" : "");
    btn.innerHTML = `<span>${escapeHtml(label)}</span><span class="chip-count">${count}</span>`;
    btn.addEventListener("click", onClick);
    return btn;
  };

  el.homeDisciplinaChips.appendChild(
    makeChip("Todas as Matérias", state.allQuestions.length, state.filters.disciplina === "todas", () => {
      setFilter("disciplina", "todas");
    })
  );

  disciplinas.forEach(d => {
    const count = state.allQuestions.filter(q => q.disciplina === d).length;
    el.homeDisciplinaChips.appendChild(
      makeChip(d, count, state.filters.disciplina === d, () => {
        setFilter("disciplina", d);
      })
    );
  });

  // 2. Modalidade (Origem) no Menu Inicial
  el.homeOrigemGroup.querySelectorAll(".modality-btn").forEach(btn => {
    btn.classList.toggle("active", btn.dataset.origem === state.filters.origem);
  });

  // 3. Chips de Banca
  const bancas = [...new Set(state.allQuestions.map(q => extractBancaName(q.banca)))];
  el.homeBancaChips.innerHTML = "";

  el.homeBancaChips.appendChild(
    makeChip("Todas as Bancas", state.allQuestions.length, state.filters.banca === "todas", () => {
      setFilter("banca", "todas");
    })
  );

  bancas.forEach(b => {
    const count = state.allQuestions.filter(q => extractBancaName(q.banca) === b).length;
    el.homeBancaChips.appendChild(
      makeChip(b, count, state.filters.banca === b, () => {
        setFilter("banca", b);
      })
    );
  });

  // 4. Sincronizar selects
  el.homeAssuntoSelect.value = state.filters.assunto;
  el.homeStatusSelect.value = state.filters.status;
  el.filterDisciplina.value = state.filters.disciplina;
  el.filterBanca.value = state.filters.banca;
  el.filterAssunto.value = state.filters.assunto;
  el.filterStatus.value = state.filters.status;
  el.filterOrigem.querySelectorAll(".seg-btn").forEach(b => {
    b.classList.toggle("active", b.dataset.origem === state.filters.origem);
  });

  updateStartButtonLabel();
}

function setFilter(key, val) {
  state.filters[key] = val;
  if (key === "disciplina") {
    state.filters.assunto = "todos";
    populateAssuntoFilter();
  }
  applyFilters();
  renderHomeChipsAndSummary();
}

function updateStartButtonLabel() {
  const count = state.filteredQuestions.length;
  if (count === 0) {
    el.btnStartQuiz.disabled = true;
    el.btnStartQuiz.textContent = "NENHUMA QUESTÃO NESTE FILTRO";
  } else {
    el.btnStartQuiz.disabled = false;
    el.btnStartQuiz.textContent = `INICIAR CADERNO (${count} ${count === 1 ? "QUESTÃO" : "QUESTÕES"})`;
  }
}

function applyFilters() {
  const { simulado, disciplina, banca, assunto, origem, status } = state.filters;

  state.filteredQuestions = state.allQuestions.filter(q => {
    if (simulado !== "todos" && q.simulado !== Number(simulado)) return false;
    if (disciplina !== "todas" && q.disciplina !== disciplina) return false;
    if (banca !== "todas" && extractBancaName(q.banca) !== banca) return false;
    if (assunto !== "todos" && q.assunto !== assunto) return false;
    if (origem !== "todas" && q.origem !== origem) return false;

    const ans = state.answers[q.id];
    const hasNote = Boolean(state.notes[q.id] && state.notes[q.id].trim().length > 0);
    if (status === "nao_respondidas" && ans) return false;
    if (status === "erradas" && (!ans || ans.isCorrect)) return false;
    if (status === "acertadas" && (!ans || !ans.isCorrect)) return false;
    if (status === "com_anotacoes" && !hasNote) return false;

    return true;
  });

  state.currentIndex = 0;
  state.selectedOption = null;
  updateStartButtonLabel();
  renderCurrentQuestion();
  updateGlobalStats();
}

/* ==========================================================================
   RENDERIZAÇÃO DA QUESTÃO ATUAL
   ========================================================================== */

function renderCurrentQuestion() {
  const total = state.filteredQuestions.length;

  if (total === 0) {
    el.questionCard.hidden = true;
    el.questionNavBar.hidden = true;
    el.emptyState.hidden = false;
    el.navPositionLabel.textContent = "0 / 0";
    el.btnPrev.disabled = true;
    el.btnNext.disabled = true;
    el.progressBar.style.width = "0%";
    return;
  }

  el.questionCard.hidden = false;
  el.questionNavBar.hidden = false;
  el.emptyState.hidden = true;

  const q = state.filteredQuestions[state.currentIndex];
  const savedAnswer = state.answers[q.id];
  const eliminatedArr = state.eliminated[q.id] || [];

  // Contadores e Progresso
  const numStr = String(state.currentIndex + 1).padStart(2, "0");
  const totalStr = String(total).padStart(2, "0");
  el.qCounterText.textContent = `QUESTÃO ${numStr} DE ${totalStr}`;
  el.qIdTag.textContent = `#${q.id}`;
  el.navPositionLabel.textContent = `${state.currentIndex + 1} / ${total}`;
  el.progressBar.style.width = `${((state.currentIndex + 1) / total) * 100}%`;

  el.btnPrev.disabled = state.currentIndex === 0;
  el.btnNext.disabled = state.currentIndex === total - 1;

  // Badges de Origem e Banca
  el.qOriginBadge.className = "origin-badge " + (q.origem === "real" ? "is-real" : "is-ia");
  el.qOriginBadge.textContent = q.origem === "real" ? "QUESTÃO REAL" : "GERADA POR IA";

  if (q.banca) {
    el.qBancaBadge.hidden = false;
    el.qBancaBadge.textContent = q.banca;
  } else {
    el.qBancaBadge.hidden = true;
  }

  if (savedAnswer) {
    el.qAnsweredBadge.hidden = false;
    el.qAnsweredBadge.className = "answered-status-badge " + (savedAnswer.isCorrect ? "is-hit" : "is-miss");
    el.qAnsweredBadge.textContent = savedAnswer.isCorrect ? "ACERTOU" : "ERROU";
  } else {
    el.qAnsweredBadge.hidden = true;
  }

  el.qDisciplina.textContent = q.disciplina;
  el.qAssunto.textContent = q.assunto;
  el.qEnunciado.textContent = q.enunciado;

  // Alternativas
  el.optionsList.innerHTML = "";
  q.alternativas.forEach((altText, idx) => {
    const item = document.createElement("div");
    item.className = "option-item";

    const isEliminated = eliminatedArr.includes(idx);
    if (isEliminated && !savedAnswer) item.classList.add("is-eliminated");

    if (savedAnswer) {
      item.classList.add("is-locked");
      if (idx === q.gabarito) item.classList.add("is-correct");
      else if (idx === savedAnswer.chosen) item.classList.add("is-wrong");
    } else if (state.selectedOption === idx) {
      item.classList.add("is-selected");
    }

    const mainBtn = document.createElement("button");
    mainBtn.type = "button";
    mainBtn.className = "option-main-btn";
    mainBtn.disabled = Boolean(savedAnswer);
    mainBtn.innerHTML = `
      <span class="option-letter">${LETTERS[idx]}</span>
      <span class="option-text">${escapeHtml(altText)}</span>
    `;
    mainBtn.addEventListener("click", () => selectOption(idx));

    const cutBtn = document.createElement("button");
    cutBtn.type = "button";
    cutBtn.className = "option-cut-btn";
    cutBtn.title = "Riscar / Restaurar alternativa";
    cutBtn.disabled = Boolean(savedAnswer);
    cutBtn.innerHTML = `
      <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
        <circle cx="6" cy="6" r="3"></circle>
        <circle cx="6" cy="18" r="3"></circle>
        <line x1="20" y1="4" x2="8.12" y2="15.88"></line>
        <line x1="14.47" y1="14.48" x2="20" y2="20"></line>
        <line x1="8.12" y1="8.12" x2="12" y2="12"></line>
      </svg>
    `;
    cutBtn.addEventListener("click", () => toggleEliminateOption(q.id, idx));

    item.appendChild(mainBtn);
    item.appendChild(cutBtn);
    el.optionsList.appendChild(item);
  });

  // Botão Responder & Feedback
  if (savedAnswer) {
    el.btnResponder.hidden = true;
    el.feedbackPanel.hidden = false;
    el.feedbackBanner.className = "feedback-banner " + (savedAnswer.isCorrect ? "is-hit" : "is-miss");
    el.feedbackTitle.textContent = `Gabarito Oficial: Alternativa ${LETTERS[q.gabarito]}`;
    el.feedbackSubtitle.textContent = savedAnswer.isCorrect
      ? "Você acertou esta questão."
      : `Você marcou a alternativa ${LETTERS[savedAnswer.chosen]}.`;
    el.qComentario.textContent = q.comentario;
  } else {
    el.btnResponder.hidden = false;
    el.btnResponder.disabled = state.selectedOption === null;
    el.feedbackPanel.hidden = true;
  }

  // Anotações da Questão
  renderNotesForQuestion(q.id);
}

function selectOption(idx) {
  state.selectedOption = idx;
  renderCurrentQuestion();
}

function toggleEliminateOption(qId, idx) {
  if (!state.eliminated[qId]) state.eliminated[qId] = [];
  const pos = state.eliminated[qId].indexOf(idx);
  if (pos === -1) {
    state.eliminated[qId].push(idx);
    if (state.selectedOption === idx) state.selectedOption = null;
  } else {
    state.eliminated[qId].splice(pos, 1);
  }
  saveState(STORAGE_KEYS.ELIMINATED, state.eliminated);
  renderCurrentQuestion();
}

function submitAnswer() {
  if (state.selectedOption === null) return;
  const q = state.filteredQuestions[state.currentIndex];
  const isCorrect = state.selectedOption === q.gabarito;

  state.answers[q.id] = {
    chosen: state.selectedOption,
    isCorrect
  };
  state.sessionAnswers[q.id] = { isCorrect };
  saveState(STORAGE_KEYS.ANSWERS, state.answers);
  saveState(STORAGE_KEYS.SESSION_ANSWERS, state.sessionAnswers);
  renderCurrentQuestion();
  updateGlobalStats();
}

function updateGlobalStats() {
  const entries = Object.values(state.answers);
  const totalOverall = entries.length;
  const hitsOverall = entries.filter(a => a.isCorrect).length;
  const pctOverall = totalOverall > 0 ? Math.round((hitsOverall / totalOverall) * 100) : 0;

  const sessionEntries = Object.values(state.sessionAnswers);
  const totalSession = sessionEntries.length;
  const hitsSession = sessionEntries.filter(a => a.isCorrect).length;
  const missesSession = totalSession - hitsSession;
  const pctSession = totalSession > 0 ? Math.round((hitsSession / totalSession) * 100) : 0;

  const notesCount = Object.values(state.notes).filter(n => n && n.trim().length > 0).length;

  el.statHits.textContent = hitsSession;
  el.statTotalAnswered.textContent = totalSession;
  el.statPct.textContent = `${pctSession}%`;

  el.homeStatTotalBank.textContent = state.allQuestions.length;
  el.homeStatAnswered.textContent = totalOverall;
  el.homeStatAccuracy.textContent = `${pctSession}%`;
  el.homeStatNotes.textContent = notesCount;

  if (el.homeStatSessionDetail) {
    let detail = `${hitsSession} acertos · ${missesSession} erros`;
    if (totalOverall !== totalSession && totalOverall > 0) {
      detail += ` · Geral: ${pctOverall}%`;
    }
    el.homeStatSessionDetail.textContent = detail;
  }

  if (el.btnResetScoreHome) el.btnResetScoreHome.disabled = totalSession === 0;
  if (el.btnResetScore) el.btnResetScore.disabled = totalSession === 0;
}

function resetSessionScore() {
  if (Object.keys(state.sessionAnswers).length === 0) return;
  if (confirm("Zerar o placar de acertos, erros e % da sessão atual?\n\nAs questões que você já resolveu continuarão marcadas como respondidas.")) {
    state.sessionAnswers = {};
    saveState(STORAGE_KEYS.SESSION_ANSWERS, {});
    updateGlobalStats();
  }
}

/* ==========================================================================
   ANOTAÇÕES & RACIOCÍNIO POR QUESTÃO
   ========================================================================== */

function renderNotesForQuestion(qId) {
  const noteText = state.notes[qId] || "";
  el.qNotesInput.value = noteText;
  el.notesSavedBadge.hidden = noteText.trim().length === 0;
}

function handleNoteInput() {
  const q = state.filteredQuestions[state.currentIndex];
  if (!q) return;
  const val = el.qNotesInput.value;
  if (val.trim().length > 0) {
    state.notes[q.id] = val;
    el.notesSavedBadge.hidden = false;
  } else {
    delete state.notes[q.id];
    el.notesSavedBadge.hidden = true;
  }
  saveState(STORAGE_KEYS.NOTES, state.notes);
  updateGlobalStats();
}

/* ==========================================================================
   MAPA DE QUESTÕES (DRAWER) & IMPORTAÇÃO JSON
   ========================================================================== */

function openDrawer() {
  el.questionGrid.innerHTML = "";
  state.filteredQuestions.forEach((q, idx) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "grid-q-btn";
    btn.textContent = idx + 1;

    if (idx === state.currentIndex) btn.classList.add("is-current");
    const ans = state.answers[q.id];
    if (ans) btn.classList.add(ans.isCorrect ? "is-hit" : "is-miss");
    if (state.notes[q.id] && state.notes[q.id].trim().length > 0) {
      btn.classList.add("has-note");
      btn.title = "Questão com anotação salva";
    }

    btn.addEventListener("click", () => {
      state.currentIndex = idx;
      state.selectedOption = null;
      renderCurrentQuestion();
      el.drawerBackdrop.hidden = true;
    });

    el.questionGrid.appendChild(btn);
  });
  el.drawerBackdrop.hidden = false;
}

function handleImportJson() {
  const raw = el.jsonInputArea.value.trim();
  if (!raw) return showImportFeedback("Cole um JSON válido antes de importar.", false);

  try {
    const parsed = JSON.parse(raw);
    const arr = Array.isArray(parsed) ? parsed : [parsed];
    const valid = arr.filter(q =>
      q && q.enunciado && Array.isArray(q.alternativas) && q.alternativas.length >= 4 && q.alternativas.length <= 5 && typeof q.gabarito === "number" && q.gabarito >= 0 && q.gabarito < q.alternativas.length
    );

    if (valid.length === 0) {
      return showImportFeedback("Nenhuma questão válida encontrada. Verifique os campos obrigatórios.", false);
    }

    const custom = JSON.parse(localStorage.getItem(STORAGE_KEYS.CUSTOM_QUESTIONS)) || [];
    const merged = [...custom, ...valid];
    saveState(STORAGE_KEYS.CUSTOM_QUESTIONS, merged);
    state.allQuestions = [...DEFAULT_QUESTIONS, ...merged];

    refreshAllFilterControls();
    applyFilters();

    el.jsonInputArea.value = "";
    showImportFeedback(`${valid.length} questão(ões) importada(s) com sucesso!`, true);
  } catch (e) {
    showImportFeedback("Erro de sintaxe no JSON: " + e.message, false);
  }
}

function showImportFeedback(msg, isOk) {
  el.importFeedback.hidden = false;
  el.importFeedback.className = "import-feedback " + (isOk ? "is-ok" : "is-err");
  el.importFeedback.textContent = msg;
}

/* ==========================================================================
   IMPRESSÃO / PDF SIMULADO A4
   ========================================================================== */

function printSimulado() {
  if (state.filteredQuestions.length === 0) return;

  let html = `
    <div class="print-header">
      <h1>Simulado de Concurso Público — ${escapeHtml(state.filters.disciplina === "todas" ? "Todas as Matérias" : state.filters.disciplina)}</h1>
      <p>Total de Questões: ${state.filteredQuestions.length} | Gerado via D - Concursos</p>
    </div>
  `;

  state.filteredQuestions.forEach((q, idx) => {
    html += `
      <div class="print-q-block">
        <div class="print-q-meta">QUESTÃO ${idx + 1} (${q.origem === "real" ? "REAL" : "IA"}${q.banca ? " — " + escapeHtml(q.banca) : ""}) | ${escapeHtml(q.assunto)}</div>
        <div class="print-q-stem">${escapeHtml(q.enunciado).replace(/\n/g, "<br>")}</div>
        ${q.alternativas.map((alt, i) => `<div class="print-q-opt">(${LETTERS[i]}) ${escapeHtml(alt)}</div>`).join("")}
      </div>
    `;
  });

  html += `<div class="print-gabarito-section"><h2>GABARITO COMENTADO</h2>`;
  state.filteredQuestions.forEach((q, idx) => {
    html += `
      <div class="print-gab-item">
        <strong>Questão ${idx + 1} — Gabarito: ${LETTERS[q.gabarito]}</strong>
        <p>${escapeHtml(q.comentario).replace(/\n/g, "<br>")}</p>
      </div>
    `;
  });
  html += `</div>`;

  el.printSimuladoArea.innerHTML = html;
  window.print();
}

/* ==========================================================================
   EVENTOS & UTILITÁRIOS
   ========================================================================== */

function bindEvents() {
  el.btnThemeToggle.addEventListener("click", toggleTheme);

  // Navegação Home <-> Quiz
  el.btnStartQuiz.addEventListener("click", startQuizScreen);
  el.btnBackHome.addEventListener("click", showHomeScreen);
  el.btnBrandHome.addEventListener("click", showHomeScreen);

  // Controles do Menu Inicial (Home)
  el.homeOrigemGroup.querySelectorAll(".modality-btn").forEach(btn => {
    btn.addEventListener("click", () => setFilter("origem", btn.dataset.origem));
  });

  el.homeAssuntoSelect.addEventListener("change", e => setFilter("assunto", e.target.value));
  el.homeStatusSelect.addEventListener("change", e => setFilter("status", e.target.value));

  // Controles da Barra Superior (Quiz)
  el.filterDisciplina.addEventListener("change", e => setFilter("disciplina", e.target.value));
  el.filterBanca.addEventListener("change", e => setFilter("banca", e.target.value));
  el.filterAssunto.addEventListener("change", e => setFilter("assunto", e.target.value));
  el.filterStatus.addEventListener("change", e => setFilter("status", e.target.value));

  el.filterOrigem.querySelectorAll(".seg-btn").forEach(btn => {
    btn.addEventListener("click", () => setFilter("origem", btn.dataset.origem));
  });

  el.btnClearFilters.addEventListener("click", () => {
    state.filters = { simulado: "todos", disciplina: "todas", banca: "todas", assunto: "todos", origem: "todas", status: "todos" };
    populateAssuntoFilter();
    applyFilters();
    renderHomeChipsAndSummary();
  });

  // Edital Switcher & Atalhos MS 403
  if (el.editalSwitcher) {
    el.editalSwitcher.querySelectorAll(".edital-tab").forEach(btn => {
      btn.addEventListener("click", () => switchEdital(btn.dataset.edital));
    });
  }
  if (el.btnQuickDaily20) {
    el.btnQuickDaily20.addEventListener("click", () => startProportionalBattery(20));
  }
  if (el.btnQuickExam40) {
    el.btnQuickExam40.addEventListener("click", () => startProportionalBattery(40));
  }
  if (el.btnQuickErrors) {
    el.btnQuickErrors.addEventListener("click", () => {
      state.filters = { simulado: "todos", disciplina: "todas", banca: "todas", assunto: "todos", origem: "todas", status: "erradas" };
      applyFilters();
      if (state.filteredQuestions.length > 0) startQuizScreen();
      else alert("Você ainda não tem questões erradas neste edital! Excelente sinal.");
    });
  }
  if (el.btnShowAllSimulados) {
    el.btnShowAllSimulados.addEventListener("click", () => {
      state.filters = { simulado: "todos", disciplina: "todas", banca: "todas", assunto: "todos", origem: "todas", status: "todos" };
      applyFilters();
      startQuizScreen();
    });
  }

  el.btnResponder.addEventListener("click", submitAnswer);

  el.btnPrev.addEventListener("click", () => {
    if (state.currentIndex > 0) {
      state.currentIndex--;
      state.selectedOption = null;
      renderCurrentQuestion();
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  });

  el.btnNext.addEventListener("click", () => {
    if (state.currentIndex < state.filteredQuestions.length - 1) {
      state.currentIndex++;
      state.selectedOption = null;
      renderCurrentQuestion();
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  });

  if (el.btnResetScore) {
    el.btnResetScore.addEventListener("click", resetSessionScore);
  }
  if (el.btnResetScoreHome) {
    el.btnResetScoreHome.addEventListener("click", resetSessionScore);
  }

  el.btnResetProgress.addEventListener("click", () => {
    if (confirm("Deseja apagar todas as suas respostas e estatísticas salvas?")) {
      state.answers = {};
      state.sessionAnswers = {};
      state.eliminated = {};
      saveState(STORAGE_KEYS.ANSWERS, {});
      saveState(STORAGE_KEYS.SESSION_ANSWERS, {});
      saveState(STORAGE_KEYS.ELIMINATED, {});
      renderCurrentQuestion();
      updateGlobalStats();
    }
  });

  // Notes
  el.btnToggleNotes.addEventListener("click", () => {
    const expanded = el.btnToggleNotes.getAttribute("aria-expanded") === "true";
    el.btnToggleNotes.setAttribute("aria-expanded", String(!expanded));
    el.notesBody.hidden = expanded;
  });

  el.qNotesInput.addEventListener("input", handleNoteInput);

  el.btnClearNote.addEventListener("click", () => {
    el.qNotesInput.value = "";
    handleNoteInput();
  });

  // Drawer
  el.btnOpenDrawer.addEventListener("click", openDrawer);
  el.btnBottomMap.addEventListener("click", openDrawer);
  el.btnCloseDrawer.addEventListener("click", () => el.drawerBackdrop.hidden = true);
  el.drawerBackdrop.addEventListener("click", e => {
    if (e.target === el.drawerBackdrop) el.drawerBackdrop.hidden = true;
  });

  // Import Modal
  el.btnOpenImport.addEventListener("click", () => {
    el.importFeedback.hidden = true;
    el.importModalBackdrop.hidden = false;
  });
  el.btnCloseImport.addEventListener("click", () => el.importModalBackdrop.hidden = true);
  el.importModalBackdrop.addEventListener("click", e => {
    if (e.target === el.importModalBackdrop) el.importModalBackdrop.hidden = true;
  });
  el.btnConfirmImport.addEventListener("click", handleImportJson);
  el.btnExportJson.addEventListener("click", () => {
    navigator.clipboard.writeText(JSON.stringify(state.allQuestions, null, 2));
    showImportFeedback("Banco completo copiado para a área de transferência!", true);
  });
  el.btnClearCustomQuestions.addEventListener("click", () => {
    localStorage.removeItem(STORAGE_KEYS.CUSTOM_QUESTIONS);
    state.allQuestions = getEditalQuestions(state.activeEdital, []);
    refreshAllFilterControls();
    applyFilters();
    showImportFeedback("Questões customizadas removidas. Banco padrão restaurado.", true);
  });

  // Sincronização de Progresso (PC <-> Celular)
  if (el.btnExportProgress) {
    el.btnExportProgress.addEventListener("click", () => {
      const payload = {
        answers: state.answers,
        sessionAnswers: state.sessionAnswers,
        eliminated: state.eliminated,
        notes: state.notes
      };
      const code = JSON.stringify(payload);
      el.progressSyncArea.value = code;
      if (navigator.clipboard) navigator.clipboard.writeText(code).catch(() => {});
      showSyncFeedback("Progresso copiado! Cole no outro dispositivo e clique em Restaurar.", true);
    });
  }
  if (el.btnImportProgress) {
    el.btnImportProgress.addEventListener("click", () => {
      try {
        const parsed = JSON.parse(el.progressSyncArea.value.trim());
        state.answers = { ...state.answers, ...(parsed.answers || {}) };
        const importedSession = parsed.sessionAnswers
          ? parsed.sessionAnswers
          : Object.fromEntries(
              Object.entries(parsed.answers || {}).map(([id, a]) => [id, { isCorrect: Boolean(a.isCorrect) }])
            );
        state.sessionAnswers = { ...state.sessionAnswers, ...importedSession };
        state.eliminated = { ...state.eliminated, ...(parsed.eliminated || {}) };
        state.notes = { ...state.notes, ...(parsed.notes || {}) };
        saveState(STORAGE_KEYS.ANSWERS, state.answers);
        saveState(STORAGE_KEYS.SESSION_ANSWERS, state.sessionAnswers);
        saveState(STORAGE_KEYS.ELIMINATED, state.eliminated);
        saveState(STORAGE_KEYS.NOTES, state.notes);
        updateGlobalStats();
        renderHomeChipsAndSummary();
        renderCurrentQuestion();
        showSyncFeedback("Progresso mesclado e restaurado com sucesso!", true);
      } catch (e) {
        showSyncFeedback("Código inválido: " + e.message, false);
      }
    });
  }

  // Print
  el.btnPrintSimulado.addEventListener("click", printSimulado);
}

function showSyncFeedback(msg, isOk) {
  if (!el.progressSyncFeedback) return;
  el.progressSyncFeedback.hidden = false;
  el.progressSyncFeedback.className = "import-feedback " + (isOk ? "is-ok" : "is-err");
  el.progressSyncFeedback.textContent = msg;
}

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

document.addEventListener("DOMContentLoaded", init);
