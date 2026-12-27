// ============================================================
// UNIDADE 3 — INFORMAÇÃO E FUNÇÃO SOCIAL DA COMUNICAÇÃO
// ============================================================
export const linguagensInformacaoActivities = [
    // ----------------------------------------------------------
    // 1. PRODUÇÃO E CIRCULAÇÃO DA INFORMAÇÃO
    // ----------------------------------------------------------
    {
        id: "producao-e-circulacao-da-informacao",
        title: "Produção e circulação da informação",
        description: "Estudo dos processos de produção, organização e circulação de informações nos diferentes sistemas de comunicação, considerando seus contextos, objetivos e públicos.",
        type: "lesson",
        content: "A informação é produzida e compartilhada por diferentes pessoas, instituições e organizações sociais. Sua circulação ocorre por meio de diversos sistemas de comunicação, como jornais, revistas, rádio, televisão, plataformas digitais e redes sociais. Cada meio possui características próprias de produção, organização e distribuição das informações. O contexto de produção, os objetivos comunicativos, o público destinatário e as características do suporte influenciam a maneira como uma informação é apresentada e interpretada. Compreender esses processos permite analisar como as informações chegam à sociedade e participam da construção do conhecimento e das relações sociais.",
        instructions: [
            "Leia o conteúdo introdutório sobre produção e circulação da informação.",
            "Observe os diferentes sistemas de comunicação apresentados no material.",
            "Identifique os agentes envolvidos na produção e divulgação das informações.",
            "Analise como os objetivos e os públicos influenciam a organização das mensagens.",
            "Relacione a circulação das informações às necessidades da sociedade."
        ],
        materials: [
            {
                id: "producao-informacao-agentes",
                title: "Quem produz e divulga informações?",
                type: "text",
                description: "Apresentação dos agentes envolvidos nos processos de produção e circulação da informação.",
                content: "A produção de informações envolve diferentes agentes sociais.\n\nJORNALISTAS E VEÍCULOS DE IMPRENSA: apuram acontecimentos, consultam fontes, organizam dados e produzem notícias e reportagens.\n\nINSTITUIÇÕES PÚBLICAS: divulgam informações sobre serviços, políticas públicas, decisões administrativas e assuntos de interesse coletivo.\n\nINSTITUIÇÕES CIENTÍFICAS: produzem e divulgam conhecimentos baseados em pesquisas e investigações.\n\nORGANIZAÇÕES SOCIAIS: compartilham informações relacionadas às causas que defendem e às comunidades com as quais atuam.\n\nCIDADÃOS: também produzem e compartilham informações por meio de relatos, registros, comentários e publicações em ambientes digitais.\n\nCada agente possui objetivos, responsabilidades e condições específicas de produção e circulação das informações."
            },
            {
                id: "sistemas-circulacao-informacao",
                title: "Sistemas e meios de circulação da informação",
                type: "text",
                description: "Características dos diferentes meios utilizados para divulgar informações.",
                content: "JORNAIS E REVISTAS: organizam informações em textos, imagens, reportagens, entrevistas e análises.\n\nRÁDIO: transmite informações por meio da linguagem oral, entrevistas, notícias, comentários e recursos sonoros.\n\nTELEVISÃO: combina imagens em movimento, sons, falas, textos e outros recursos audiovisuais.\n\nPORTAIS DE NOTÍCIAS: permitem organizar e atualizar conteúdos digitais, utilizando textos, fotografias, vídeos, gráficos e hiperlinks.\n\nREDES SOCIAIS: possibilitam a circulação rápida de informações e a interação entre usuários, instituições e organizações.\n\nCada sistema apresenta possibilidades e limitações próprias, que influenciam o alcance, a organização e a interpretação das mensagens."
            }
        ],
        skills: ["LC_H3"]
    },
    // ----------------------------------------------------------
    // 2. INFORMAÇÕES EM DIFERENTES MEIOS DE COMUNICAÇÃO
    // ----------------------------------------------------------
    {
        id: "identificacao-de-informacoes-em-diferentes-meios",
        title: "Informações em diferentes meios de comunicação",
        description: "Exercício de identificação, comparação e relacionamento de informações veiculadas por diferentes sistemas de comunicação.",
        type: "exercise",
        content: "Um mesmo acontecimento pode ser divulgado por diferentes sistemas de comunicação. Cada meio seleciona, organiza e apresenta informações de acordo com suas características e possibilidades. Uma reportagem pode aprofundar determinado assunto, enquanto uma publicação em rede social pode destacar informações resumidas. Uma transmissão radiofônica pode utilizar entrevistas e relatos orais para contextualizar o acontecimento. Comparar essas manifestações permite identificar informações compartilhadas, aspectos enfatizados e diferenças na organização das mensagens. Essa análise contribui para compreender como os sistemas de comunicação participam da circulação social da informação.",
        instructions: [
            "Leia as informações apresentadas nos diferentes materiais.",
            "Identifique o acontecimento abordado por cada meio.",
            "Localize as informações compartilhadas entre as publicações.",
            "Observe quais aspectos recebem maior destaque em cada sistema.",
            "Relacione as diferenças de apresentação às características dos meios.",
            "Explique como os diferentes sistemas contribuem para a circulação da informação."
        ],
        materials: [
            {
                id: "mesmo-acontecimento-diferentes-meios",
                title: "Um acontecimento em diferentes meios",
                type: "text",
                description: "Exemplo didático de divulgação de uma campanha de vacinação em diferentes sistemas de comunicação.",
                content: "CONTEXTO:\n\nUma secretaria municipal de saúde anuncia uma campanha de vacinação destinada à população de determinada cidade. A campanha será realizada em unidades de saúde e pretende ampliar a cobertura vacinal.\n\nMATERIAL 1 — PORTAL DE NOTÍCIAS:\n\n'Campanha municipal de vacinação começa nesta segunda-feira. A ação será realizada em todas as unidades básicas de saúde do município. A secretaria informa que a população deve consultar os horários de atendimento e os documentos necessários antes de comparecer aos locais de vacinação.'\n\nMATERIAL 2 — REDE SOCIAL:\n\n'Vacinação disponível a partir desta segunda-feira! Procure a unidade de saúde mais próxima e participe da campanha. Confira os horários de atendimento.' A publicação é acompanhada de uma imagem com informações resumidas.\n\nMATERIAL 3 — RÁDIO:\n\nDurante um programa de notícias, um apresentador entrevista um profissional da secretaria de saúde, que explica os objetivos da campanha, os locais de atendimento e a importância da vacinação."
            }
        ],
        questions: [
            {
                id: "comparacao-informacoes-diferentes-meios",
                type: "multiple_choice",
                statement: "Considerando os três materiais apresentados, selecione as afirmações corretas.",
                options: [
                    {
                        id: "a",
                        text: "Os três meios divulgam informações relacionadas à mesma campanha de vacinação."
                    },
                    {
                        id: "b",
                        text: "O portal de notícias apresenta informações organizadas em formato de notícia escrita."
                    },
                    {
                        id: "c",
                        text: "A publicação em rede social utiliza recursos visuais e texto resumido."
                    },
                    {
                        id: "d",
                        text: "A transmissão radiofônica utiliza exclusivamente imagens para apresentar a campanha."
                    },
                    {
                        id: "e",
                        text: "Os diferentes meios podem contribuir para ampliar a circulação das informações sobre a campanha."
                    }
                ],
                correctAnswers: ["a", "b", "c", "e"],
                explanation: "Os três materiais apresentam informações sobre a mesma campanha, mas utilizam diferentes formas de organização e apresentação. A notícia escrita, a publicação visual e textual e a entrevista radiofônica são formas distintas de circulação da informação.",
                skills: ["LC_H3"]
            },
            {
                id: "relacao-informacoes-meios",
                type: "open",
                statement: "Identifique duas informações presentes nos diferentes materiais e explique como cada sistema de comunicação contribui para divulgá-las.",
                expectedAnswer: "Espera-se que o estudante identifique informações compartilhadas, como o início da campanha e a disponibilidade de vacinação nas unidades de saúde. Deve explicar como cada meio apresenta essas informações, considerando o texto jornalístico, a publicação resumida em rede social e a entrevista radiofônica.",
                skills: ["LC_H3"]
            }
        ],
        evaluation: {
            criteria: [
                {
                    id: "identificacao-informacoes",
                    description: "Identificar informações relacionadas a um mesmo acontecimento em diferentes sistemas de comunicação.",
                    indicators: [
                        "Reconhece o assunto comum aos materiais.",
                        "Localiza informações compartilhadas entre os diferentes meios."
                    ]
                },
                {
                    id: "comparacao-sistemas",
                    description: "Comparar a organização e a apresentação das informações nos diferentes sistemas.",
                    indicators: [
                        "Identifica diferenças entre os formatos utilizados.",
                        "Relaciona as características dos meios às formas de apresentação das informações."
                    ]
                },
                {
                    id: "relacionamento-informacoes",
                    description: "Relacionar informações divulgadas por diferentes sistemas de comunicação.",
                    indicators: [
                        "Estabelece relações entre informações presentes nos materiais.",
                        "Explica como os diferentes meios contribuem para a circulação da informação."
                    ]
                }
            ],
            expectedEvidence: [
                "Identificação de informações compartilhadas entre os materiais.",
                "Comparação adequada das formas de apresentação.",
                "Explicação da contribuição dos diferentes sistemas para a circulação da informação."
            ]
        },
        skills: ["LC_H3"]
    },
    // ----------------------------------------------------------
    // 3. INFORMAÇÃO, CONTEXTO E INTERPRETAÇÃO
    // ----------------------------------------------------------
    {
        id: "interpretacao-de-informacoes-e-contextos",
        title: "Informação, contexto e interpretação",
        description: "Questão contextualizada sobre a relação entre os contextos de produção e circulação e a interpretação das informações.",
        type: "question",
        content: "A interpretação de uma informação depende não apenas do conteúdo apresentado, mas também do contexto em que ela é produzida e divulgada. Os objetivos do emissor, as características do meio, o público destinatário e os recursos utilizados influenciam a maneira como a mensagem é compreendida. Uma informação pode aparecer em uma reportagem, em uma publicação digital ou em uma entrevista, assumindo diferentes formas de apresentação. Relacionar essas manifestações permite compreender melhor o conteúdo divulgado e a função desempenhada por cada sistema de comunicação.",
        instructions: [
            "Leia a situação apresentada.",
            "Observe como a informação aparece nos diferentes meios.",
            "Identifique os recursos utilizados em cada manifestação.",
            "Considere os objetivos e os públicos envolvidos.",
            "Responda às questões relacionando o conteúdo ao contexto de circulação."
        ],
        materials: [
            {
                id: "campanha-vacinacao-contextos",
                title: "Uma campanha de vacinação em diferentes contextos",
                type: "text",
                description: "Situação didática sobre a divulgação de uma campanha de vacinação em diferentes sistemas.",
                content: "Uma campanha de vacinação é divulgada por três sistemas de comunicação.\n\nPORTAL DE NOTÍCIAS: apresenta uma reportagem com dados sobre a campanha, informações sobre os locais de atendimento e uma entrevista com um representante da secretaria de saúde.\n\nREDE SOCIAL: publica uma imagem acompanhada de um texto curto, destacando a data de início da campanha e convidando a população a participar.\n\nRÁDIO: transmite uma entrevista com um profissional da saúde, que explica a importância da vacinação e responde às dúvidas dos ouvintes.\n\nEmbora os materiais tratem do mesmo assunto, cada sistema organiza as informações de acordo com suas características e possibilidades de interação com o público."
            }
        ],
        questions: [
            {
                id: "contexto-circulacao-informacao",
                type: "single_choice",
                statement: "Por que a mesma campanha de vacinação pode apresentar formas diferentes de divulgação nos três sistemas de comunicação?",
                options: [
                    {
                        id: "a",
                        text: "Porque cada sistema possui características próprias de organização e apresentação das informações."
                    },
                    {
                        id: "b",
                        text: "Porque a informação necessariamente precisa mudar de significado em cada meio."
                    },
                    {
                        id: "c",
                        text: "Porque os diferentes sistemas não podem divulgar informações semelhantes."
                    },
                    {
                        id: "d",
                        text: "Porque o público destinatário não interfere na organização das mensagens."
                    }
                ],
                correctAnswers: ["a"],
                explanation: "Cada sistema de comunicação apresenta características próprias, como formatos, recursos expressivos e possibilidades de interação. Essas características influenciam a maneira como uma informação é organizada e apresentada.",
                skills: ["LC_H3"]
            },
            {
                id: "publico-funcao-sistema",
                type: "open",
                statement: "Explique como a entrevista radiofônica pode contribuir para a compreensão da campanha de vacinação de maneira diferente de uma publicação resumida em rede social.",
                expectedAnswer: "Espera-se que o estudante relacione as características dos dois sistemas. A entrevista permite apresentar explicações mais desenvolvidas, utilizar a comunicação oral e responder a dúvidas, enquanto a publicação em rede social pode destacar informações rápidas e facilitar seu compartilhamento.",
                skills: ["LC_H3"]
            },
            {
                id: "relacao-contexto-interpretacao",
                type: "open",
                statement: "Explique por que é importante considerar o contexto e o público de cada meio ao interpretar uma informação.",
                expectedAnswer: "Espera-se que o estudante reconheça que os objetivos comunicativos, os recursos utilizados e as características do público influenciam a organização e a interpretação das mensagens. A compreensão adequada exige considerar essas condições de produção e circulação.",
                skills: ["LC_H3"]
            }
        ],
        evaluation: {
            criteria: [
                {
                    id: "reconhecimento-contextos",
                    description: "Reconhecer os contextos de produção e circulação das informações.",
                    indicators: [
                        "Identifica os diferentes sistemas de comunicação.",
                        "Reconhece os objetivos e os públicos envolvidos."
                    ]
                },
                {
                    id: "interpretacao-informacoes",
                    description: "Interpretar informações considerando as características dos meios utilizados.",
                    indicators: [
                        "Relaciona os formatos às formas de apresentação das mensagens.",
                        "Explica como os contextos influenciam a interpretação."
                    ]
                },
                {
                    id: "relacao-funcao-comunicativa",
                    description: "Relacionar as características dos sistemas às suas funções na circulação da informação.",
                    indicators: [
                        "Reconhece diferentes possibilidades de divulgação e interação.",
                        "Explica a contribuição de cada sistema para a compreensão da informação."
                    ]
                }
            ],
            expectedEvidence: [
                "Identificação dos contextos de produção e circulação.",
                "Análise das características dos sistemas utilizados.",
                "Explicação da relação entre contexto, público e interpretação."
            ]
        },
        skills: ["LC_H3"]
    },
    // ----------------------------------------------------------
    // 4. A FUNÇÃO SOCIAL DOS SISTEMAS DE COMUNICAÇÃO
    // ----------------------------------------------------------
    {
        id: "funcao-social-dos-sistemas-de-comunicacao",
        title: "A função social dos sistemas de comunicação",
        description: "Atividade prática de análise das contribuições dos sistemas de comunicação para a circulação de informações de interesse coletivo e para a participação social.",
        type: "practice",
        content: "Os sistemas de comunicação desempenham funções importantes na sociedade. Eles permitem divulgar informações de interesse público, compartilhar conhecimentos, informar sobre serviços, promover debates e favorecer a participação dos indivíduos nas questões coletivas. A circulação de informações sobre saúde, educação, meio ambiente, mobilidade e segurança pode contribuir para que as pessoas compreendam problemas sociais e participem de sua discussão e enfrentamento. Para desempenhar essas funções, os sistemas precisam considerar as necessidades dos públicos, as condições de acesso à informação e a adequação dos recursos utilizados.",
        instructions: [
            "Escolha um problema de interesse coletivo.",
            "Identifique quais informações precisam chegar à população.",
            "Considere os públicos que precisam receber essas informações.",
            "Selecione pelo menos dois sistemas de comunicação.",
            "Elabore uma proposta de divulgação para cada sistema escolhido.",
            "Explique como as estratégias podem contribuir para a circulação da informação e para a participação social."
        ],
        materials: [
            {
                id: "problema-social-informacao-publica",
                title: "Situação-problema: acesso à informação sobre serviços públicos",
                type: "text",
                description: "Contexto para elaboração de uma proposta de comunicação voltada à divulgação de serviços de interesse coletivo.",
                content: "Em determinado município, muitos moradores desconhecem os serviços públicos disponíveis em seus bairros. Informações sobre unidades de saúde, atividades culturais, coleta de resíduos e atendimento social são divulgadas em diferentes canais, mas nem sempre chegam a todos os cidadãos.\n\nParte da população utiliza frequentemente redes sociais e sites institucionais. Outra parcela depende de comunicados em espaços públicos, rádio comunitária e orientações presenciais.\n\nA administração municipal pretende desenvolver uma estratégia de comunicação para ampliar o acesso às informações e incentivar a participação da população nos serviços e atividades oferecidos."
            },
            {
                id: "funcoes-sociais-comunicacao",
                title: "Contribuições sociais dos sistemas de comunicação",
                type: "text",
                description: "Exemplos das funções desempenhadas pelos sistemas de comunicação na sociedade.",
                content: "INFORMAÇÃO PÚBLICA: divulgação de serviços, direitos, orientações e decisões que afetam a população.\n\nEDUCAÇÃO: circulação de conhecimentos e conteúdos que contribuem para a formação dos indivíduos.\n\nSAÚDE: divulgação de campanhas, orientações preventivas e informações sobre serviços de atendimento.\n\nPARTICIPAÇÃO SOCIAL: circulação de informações que favorecem debates, mobilizações e acompanhamento de questões coletivas.\n\nCULTURA: divulgação de manifestações artísticas, eventos, conhecimentos e produções culturais.\n\nA função social dos sistemas de comunicação está relacionada à sua capacidade de conectar informações, instituições e pessoas, contribuindo para a vida coletiva."
            }
        ],
        questions: [
            {
                id: "proposta-funcao-social-comunicacao",
                type: "open",
                statement: "Elabore uma proposta de divulgação das informações sobre os serviços públicos do município. Utilize pelo menos dois sistemas de comunicação diferentes, indique quais informações serão divulgadas e explique como cada sistema poderá contribuir para alcançar os moradores.",
                expectedAnswer: "Espera-se que o estudante elabore uma proposta que considere diferentes públicos e condições de acesso. Pode sugerir a utilização de redes sociais e sites institucionais para divulgação digital, combinados com rádio comunitária, cartazes ou orientações presenciais. Deve explicar como os sistemas contribuem para ampliar o acesso às informações sobre os serviços públicos.",
                skills: ["LC_H3"]
            },
            {
                id: "relacao-comunicacao-participacao-social",
                type: "open",
                statement: "Explique como a circulação de informações sobre serviços públicos pode contribuir para a participação dos cidadãos na sociedade.",
                expectedAnswer: "Espera-se que o estudante relacione o acesso à informação ao conhecimento dos direitos, serviços e oportunidades disponíveis. Deve reconhecer que a circulação de informações permite aos cidadãos acompanhar ações públicas, utilizar serviços e participar de discussões sobre questões coletivas.",
                skills: ["LC_H3"]
            }
        ],
        evaluation: {
            criteria: [
                {
                    id: "compreensao-funcao-social",
                    description: "Compreender as funções sociais desempenhadas pelos sistemas de comunicação.",
                    indicators: [
                        "Reconhece a importância da circulação de informações de interesse coletivo.",
                        "Relaciona comunicação a serviços, direitos e participação social."
                    ]
                },
                {
                    id: "relacionamento-informacoes",
                    description: "Relacionar as informações divulgadas às necessidades da sociedade.",
                    indicators: [
                        "Identifica informações relevantes para os públicos envolvidos.",
                        "Explica como a circulação dessas informações pode contribuir para a vida coletiva."
                    ]
                },
                {
                    id: "proposta-comunicacao",
                    description: "Elaborar uma proposta de divulgação adequada à finalidade social da comunicação.",
                    indicators: [
                        "Seleciona sistemas de comunicação coerentes com o contexto.",
                        "Considera diferentes públicos e condições de acesso.",
                        "Justifica como os meios escolhidos contribuem para a circulação da informação."
                    ]
                }
            ],
            expectedEvidence: [
                "Proposta de divulgação utilizando pelo menos dois sistemas de comunicação.",
                "Identificação das informações de interesse coletivo.",
                "Justificativa da relação entre meios, públicos e finalidade comunicativa.",
                "Explicação da contribuição da comunicação para a participação social."
            ]
        },
        skills: ["LC_H2", "LC_H3"]
    },
    // ----------------------------------------------------------
    // 5. AVALIAÇÃO: INFORMAÇÃO E FUNÇÃO SOCIAL DOS SISTEMAS
    // ----------------------------------------------------------
    {
        id: "avaliacao-informacao-e-funcao-social",
        title: "Avaliação: informação e função social dos sistemas de comunicação",
        description: "Avaliação da capacidade de relacionar informações produzidas e divulgadas por diferentes sistemas de comunicação às suas funções sociais.",
        type: "assessment",
        content: "Os sistemas de comunicação participam da produção, organização e circulação das informações na sociedade. Suas características influenciam a maneira como as mensagens são apresentadas e interpretadas. A análise desses sistemas permite compreender como informações de interesse coletivo chegam aos diferentes públicos e contribuem para a construção do conhecimento, a prestação de serviços e a participação social. Relacionar informações divulgadas por diferentes meios exige observar os conteúdos compartilhados, os contextos de circulação, os objetivos comunicativos e as funções sociais desempenhadas por cada sistema.",
        instructions: [
            "Leia atentamente os materiais apresentados.",
            "Identifique as informações compartilhadas pelos diferentes sistemas.",
            "Compare as formas de apresentação das mensagens.",
            "Analise a função social desempenhada pelos meios de comunicação.",
            "Responda às questões com base nas informações dos materiais."
        ],
        materials: [
            {
                id: "avaliacao-campanha-prevencao-dengue",
                title: "Campanha de prevenção à dengue",
                type: "text",
                description: "Exemplo didático de divulgação de informações de saúde pública por diferentes sistemas de comunicação.",
                content: "Uma secretaria municipal de saúde desenvolve uma campanha de prevenção à dengue para orientar a população sobre os cuidados necessários para evitar a reprodução do mosquito transmissor.\n\nMATERIAL 1 — PORTAL INSTITUCIONAL:\n\nUma página apresenta informações detalhadas sobre os principais cuidados preventivos, orientações para eliminar recipientes com água parada e endereços de unidades de atendimento.\n\nMATERIAL 2 — REDE SOCIAL:\n\nUma publicação utiliza ilustrações e frases curtas para destacar três orientações: eliminar água parada, manter recipientes protegidos e observar possíveis focos do mosquito.\n\nMATERIAL 3 — RÁDIO COMUNITÁRIA:\n\nUm programa apresenta orientações sobre prevenção e entrevista um agente de saúde, que responde a perguntas dos moradores e explica como solicitar uma vistoria em suas residências."
            },
            {
                id: "avaliacao-funcao-informacao-publica",
                title: "Informação de interesse coletivo",
                type: "text",
                description: "Contextualização sobre a importância da circulação de informações de saúde pública.",
                content: "A prevenção de doenças depende também do acesso da população a informações compreensíveis e adequadas. A divulgação de orientações por diferentes sistemas de comunicação pode ampliar o alcance das campanhas, facilitar a compreensão dos cuidados necessários e incentivar a participação dos cidadãos nas ações de saúde pública."
            }
        ],
        questions: [
            {
                id: "relacao-informacoes-campanha-dengue",
                type: "single_choice",
                statement: "Considerando os três materiais da campanha de prevenção à dengue, é correto afirmar que:",
                options: [
                    {
                        id: "a",
                        text: "Os sistemas apresentam informações sem relação entre si, pois utilizam formatos diferentes."
                    },
                    {
                        id: "b",
                        text: "Os diferentes sistemas divulgam informações relacionadas à prevenção da dengue, utilizando recursos adequados às características de cada meio."
                    },
                    {
                        id: "c",
                        text: "A publicação em rede social substitui integralmente a necessidade de outros sistemas de comunicação."
                    },
                    {
                        id: "d",
                        text: "A entrevista radiofônica não contribui para a circulação de informações de interesse público."
                    }
                ],
                correctAnswers: ["b"],
                explanation: "Os três materiais apresentam informações relacionadas à prevenção da dengue. Cada sistema utiliza recursos próprios, contribuindo de diferentes maneiras para a divulgação e compreensão das orientações.",
                skills: ["LC_H3"]
            },
            {
                id: "funcao-social-sistemas-campanha",
                type: "open",
                statement: "Explique como a utilização de diferentes sistemas de comunicação pode contribuir para ampliar o acesso da população às informações sobre prevenção da dengue.",
                expectedAnswer: "Espera-se que o estudante relacione as características dos sistemas às diferentes possibilidades de acesso. O portal institucional oferece informações detalhadas, a rede social permite divulgação visual e compartilhamento rápido, e a rádio comunitária possibilita orientações orais e interação com os moradores.",
                skills: ["LC_H3"]
            },
            {
                id: "participacao-social-informacao",
                type: "open",
                statement: "Explique como o acesso às informações divulgadas pela campanha pode contribuir para o enfrentamento coletivo da dengue.",
                expectedAnswer: "Espera-se que o estudante reconheça que a circulação de informações pode orientar práticas preventivas, ampliar o conhecimento da população e incentivar a participação dos moradores na identificação e eliminação de possíveis focos do mosquito.",
                skills: ["LC_H3"]
            }
        ],
        evaluation: {
            criteria: [
                {
                    id: "relacionamento-informacoes",
                    description: "Relacionar informações divulgadas por diferentes sistemas de comunicação.",
                    indicators: [
                        "Identifica informações comuns aos materiais.",
                        "Reconhece diferentes formas de apresentação das informações.",
                        "Explica como os sistemas contribuem para sua circulação."
                    ]
                },
                {
                    id: "compreensao-funcao-social",
                    description: "Compreender a função social dos sistemas de comunicação na divulgação de informações de interesse coletivo.",
                    indicators: [
                        "Reconhece a importância da circulação de informações de saúde pública.",
                        "Relaciona a divulgação de informações às necessidades da população."
                    ]
                },
                {
                    id: "participacao-social",
                    description: "Analisar a contribuição da comunicação para o enfrentamento de problemas coletivos.",
                    indicators: [
                        "Relaciona o acesso à informação às práticas de prevenção.",
                        "Reconhece a participação dos cidadãos nas ações coletivas."
                    ]
                }
            ],
            expectedEvidence: [
                "Identificação e relacionamento das informações presentes nos diferentes materiais.",
                "Análise das características dos sistemas de comunicação.",
                "Explicação da função social da divulgação de informações de saúde pública.",
                "Reconhecimento da relação entre informação e participação social."
            ]
        },
        skills: ["LC_H3"]
    }
];
//# sourceMappingURL=informacao.js.map