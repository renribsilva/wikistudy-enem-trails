// ============================================================
// UNIDADE 1 — LINGUAGENS E SUAS MANIFESTAÇÕES
// ============================================================
// ------------------------------------------------------------
// 1. O QUE É LINGUAGEM?
// ------------------------------------------------------------
export const linguagensManifestacoesActivities = [
    {
        id: "introducao-ao-conceito-de-linguagem",
        title: "O que é linguagem?",
        description: "Introdução ao conceito de linguagem e à sua função nos processos de expressão, interação e comunicação humana.",
        type: "lesson",
        content: "A linguagem é um sistema de signos e recursos utilizados para produzir e compartilhar sentidos. Ela permite expressar ideias, sentimentos, experiências e informações. Suas manifestações podem ocorrer por meio de palavras, imagens, sons, gestos, movimentos e outras formas de expressão. A linguagem está presente nas relações sociais e assume diferentes características conforme o contexto, a finalidade e os participantes da comunicação.",
        instructions: [
            "Leia o conteúdo introdutório.",
            "Observe os exemplos de manifestações da linguagem.",
            "Identifique os diferentes recursos utilizados na comunicação.",
            "Relacione o conceito de linguagem às situações presentes no cotidiano."
        ],
        materials: [
            {
                id: "linguagem-conceito-signos",
                title: "Linguagem e produção de sentidos",
                type: "text",
                description: "Material introdutório sobre linguagem, signos e comunicação.",
                content: "A linguagem pode ser compreendida como uma forma de interação por meio da qual os indivíduos produzem e compartilham sentidos. Um gesto, uma palavra, uma imagem, um som ou um símbolo podem funcionar como signos quando utilizados para representar algo e produzir significados. A compreensão desses signos depende de convenções, experiências e contextos sociais compartilhados."
            },
            {
                id: "linguagem-exemplos-cotidianos",
                title: "Exemplos de manifestações da linguagem",
                type: "text",
                description: "Exemplos de diferentes formas de expressão e comunicação.",
                content: "Uma conversa utiliza palavras e entonação; uma placa de trânsito utiliza símbolos e cores; uma fotografia pode comunicar uma situação sem palavras; uma apresentação musical combina sons, ritmos e movimentos; uma propaganda audiovisual pode integrar imagens, textos, sons e falas."
            }
        ],
        skills: ["LC_H1"]
    },
    // ----------------------------------------------------------
    // 2. IDENTIFICANDO MANIFESTAÇÕES DA LINGUAGEM
    // ----------------------------------------------------------
    {
        id: "identificacao-das-manifestacoes-da-linguagem",
        title: "Identificando manifestações da linguagem",
        description: "Exercício de identificação e classificação de diferentes manifestações da linguagem, considerando seus recursos expressivos e suas formas de produção de sentidos.",
        type: "exercise",
        content: "As manifestações da linguagem podem utilizar diferentes recursos expressivos. Algumas situações comunicativas são construídas predominantemente por palavras; outras utilizam imagens, gestos, sons ou símbolos. Também existem manifestações que combinam diferentes recursos. A identificação dessas formas exige observar os elementos presentes nas mensagens e compreender como participam da comunicação.",
        instructions: [
            "Leia atentamente cada situação apresentada.",
            "Identifique os recursos expressivos utilizados.",
            "Classifique cada manifestação como verbal, não verbal ou mista.",
            "Justifique suas respostas considerando os elementos que compõem cada situação."
        ],
        materials: [
            {
                id: "exemplos-manifestacoes-linguagem",
                title: "Situações comunicativas do cotidiano",
                type: "text",
                description: "Conjunto de situações utilizadas para identificar diferentes manifestações da linguagem.",
                content: "Situação 1: uma pessoa envia uma mensagem escrita para comunicar que chegará atrasada.\n\nSituação 2: uma placa apresenta o desenho de uma pessoa caminhando sobre uma faixa, indicando uma travessia de pedestres.\n\nSituação 3: um cartaz apresenta a fotografia de uma floresta acompanhada da frase 'Preservar hoje é garantir o amanhã'.\n\nSituação 4: um músico realiza uma apresentação instrumental utilizando ritmo, melodia e variações de intensidade sonora.\n\nSituação 5: um vídeo publicitário combina imagens, narração, música e textos apresentados na tela."
            }
        ],
        questions: [
            {
                id: "classificacao-situacoes-comunicativas",
                type: "multiple_choice",
                statement: "Considerando as situações apresentadas, selecione as alternativas que representam manifestações de linguagem mista.",
                options: [
                    {
                        id: "a",
                        text: "A mensagem escrita enviada por uma pessoa."
                    },
                    {
                        id: "b",
                        text: "A placa que utiliza exclusivamente um símbolo visual."
                    },
                    {
                        id: "c",
                        text: "O cartaz que combina fotografia e frase escrita."
                    },
                    {
                        id: "d",
                        text: "A apresentação musical instrumental."
                    },
                    {
                        id: "e",
                        text: "O vídeo publicitário que combina imagens, narração, música e textos."
                    }
                ],
                correctAnswers: ["c", "e"],
                explanation: "O cartaz combina elementos visuais e verbais. O vídeo publicitário integra diferentes recursos expressivos, como imagens, palavras escritas, narração e música. As duas situações apresentam combinações de linguagens.",
                skills: ["LC_H1"]
            },
            {
                id: "justificativa-classificacao-linguagem",
                type: "open",
                statement: "Escolha uma das situações apresentadas e explique como os recursos expressivos utilizados contribuem para a construção da mensagem.",
                expectedAnswer: "Espera-se que o estudante identifique os recursos expressivos presentes e explique sua participação na comunicação. Por exemplo, no cartaz, a fotografia apresenta visualmente a floresta, enquanto a frase escrita reforça a mensagem de preservação ambiental.",
                explanation: "A identificação dos recursos expressivos deve considerar não apenas sua presença, mas também sua contribuição para a produção de sentidos.",
                skills: ["LC_H1"]
            }
        ],
        evaluation: {
            criteria: [
                {
                    id: "identificacao-manifestacoes",
                    description: "Reconhecer diferentes manifestações da linguagem e os recursos expressivos utilizados.",
                    indicators: [
                        "Identifica a presença de palavras, imagens, sons, gestos e símbolos.",
                        "Distingue manifestações predominantemente verbais e não verbais."
                    ]
                },
                {
                    id: "classificacao-manifestacoes",
                    description: "Classificar adequadamente as manifestações da linguagem.",
                    indicators: [
                        "Distingue linguagem verbal, não verbal e mista.",
                        "Reconhece situações que combinam diferentes recursos expressivos."
                    ]
                },
                {
                    id: "compreensao-recursos-expressivos",
                    description: "Compreender a contribuição dos recursos expressivos para a produção de sentidos.",
                    indicators: [
                        "Relaciona os recursos identificados à mensagem transmitida.",
                        "Justifica as classificações com base nos elementos presentes nas situações."
                    ]
                }
            ],
            expectedEvidence: [
                "Classificação adequada das situações comunicativas.",
                "Identificação dos recursos expressivos utilizados.",
                "Justificativa que demonstre compreensão da relação entre linguagem e produção de sentidos."
            ]
        },
        skills: ["LC_H1"]
    },
    // ----------------------------------------------------------
    // 3. LINGUAGEM VERBAL, NÃO VERBAL E MISTA
    // ----------------------------------------------------------
    {
        id: "linguagem-verbal-nao-verbal-e-mista",
        title: "Linguagem verbal, não verbal e mista",
        description: "Analisar diferentes formas de manifestação da linguagem, identificando como elementos verbais e não verbais participam da construção de sentidos.",
        type: "question",
        content: "As linguagens podem se manifestar por meio de palavras, imagens, gestos, sons e outros recursos expressivos. Na linguagem verbal, a comunicação utiliza palavras; na não verbal, utiliza outros elementos expressivos; e, na linguagem mista, combina diferentes formas de expressão. A compreensão dessas manifestações exige observar não apenas os elementos isolados, mas também como eles se relacionam na construção de sentidos.",
        instructions: [
            "Observe atentamente o material apresentado.",
            "Identifique os elementos verbais e não verbais presentes.",
            "Analise como esses elementos se relacionam para produzir sentido.",
            "Responda à questão considerando a função de cada elemento na comunicação."
        ],
        materials: [
            {
                id: "campanha-conscientizacao",
                title: "Exemplo de campanha de conscientização",
                type: "text",
                description: "Representação textual de uma campanha que combina fotografia e mensagem escrita.",
                content: "Imagine uma campanha de conscientização que apresenta a fotografia de uma torneira aberta, desperdiçando água, acompanhada da frase: 'Cada gota conta. Evite o desperdício.'"
            }
        ],
        questions: [
            {
                id: "identificacao-linguagem-mista",
                type: "single_choice",
                statement: "Considerando a campanha descrita, por que podemos classificá-la como uma manifestação de linguagem mista?",
                options: [
                    {
                        id: "a",
                        text: "Porque utiliza exclusivamente palavras para transmitir sua mensagem."
                    },
                    {
                        id: "b",
                        text: "Porque combina elementos visuais e verbais na construção de uma mensagem."
                    },
                    {
                        id: "c",
                        text: "Porque a fotografia transmite uma mensagem independente da frase escrita."
                    },
                    {
                        id: "d",
                        text: "Porque utiliza apenas imagens, sem recorrer a recursos verbais."
                    }
                ],
                correctAnswers: ["b"],
                explanation: "A campanha combina a fotografia, elemento não verbal, com a frase escrita, elemento verbal. A articulação entre esses recursos caracteriza a linguagem mista.",
                skills: ["LC_H1"]
            }
        ],
        evaluation: {
            criteria: [
                {
                    id: "identificacao-recursos",
                    description: "Identificar corretamente os elementos verbais e não verbais presentes no material.",
                    indicators: [
                        "Reconhece a fotografia como elemento não verbal.",
                        "Reconhece a frase escrita como elemento verbal."
                    ]
                },
                {
                    id: "compreensao-linguagem-mista",
                    description: "Compreender a combinação de diferentes recursos expressivos na produção de sentidos.",
                    indicators: [
                        "Identifica a combinação entre imagem e texto.",
                        "Relaciona essa combinação à classificação de linguagem mista."
                    ]
                }
            ],
            expectedEvidence: [
                "Identificação correta dos elementos verbais e não verbais.",
                "Reconhecimento da linguagem mista como combinação de diferentes recursos expressivos."
            ]
        },
        skills: ["LC_H1"]
    },
    // ----------------------------------------------------------
    // 4. ANALISANDO A LINGUAGEM NO COTIDIANO
    // ----------------------------------------------------------
    {
        id: "analise-de-manifestacoes-da-linguagem",
        title: "Analisando a linguagem no cotidiano",
        description: "Atividade prática de observação e análise de manifestações da linguagem em diferentes contextos sociais.",
        type: "practice",
        content: "As manifestações da linguagem estão presentes em diferentes espaços e situações sociais. Sua análise permite compreender como os indivíduos utilizam recursos expressivos para comunicar informações, manifestar opiniões, produzir sentidos e interagir com outras pessoas.",
        instructions: [
            "Selecione três manifestações da linguagem presentes no cotidiano.",
            "Escolha exemplos de contextos sociais diferentes.",
            "Identifique os recursos expressivos utilizados em cada manifestação.",
            "Explique a finalidade comunicativa e o público destinatário.",
            "Compare os exemplos e identifique semelhanças e diferenças."
        ],
        materials: [
            {
                id: "contextos-observacao-linguagem",
                title: "Contextos para observação",
                type: "text",
                description: "Sugestões de espaços e manifestações para orientar a atividade prática.",
                content: "Ambiente escolar: avisos, cartazes, apresentações e conversas.\n\nEspaço público: placas, sinalizações, anúncios e manifestações artísticas.\n\nMeios digitais: publicações, vídeos, mensagens e interfaces de aplicativos.\n\nManifestações culturais: músicas, danças, peças teatrais e produções visuais."
            }
        ],
        questions: [
            {
                id: "analise-manifestacoes-cotidianas",
                type: "open",
                statement: "Escolha uma das manifestações observadas e analise quais recursos expressivos são utilizados, qual é sua finalidade comunicativa e como esses recursos contribuem para a produção de sentidos.",
                expectedAnswer: "Espera-se que o estudante apresente um exemplo concreto, identifique seus recursos expressivos e explique como eles participam da comunicação, considerando o contexto e o público destinatário.",
                skills: ["LC_H1"]
            }
        ],
        evaluation: {
            criteria: [
                {
                    id: "observacao-recursos",
                    description: "Identificar os recursos expressivos presentes nas manifestações selecionadas.",
                    indicators: [
                        "Apresenta exemplos concretos de manifestações da linguagem.",
                        "Identifica adequadamente os recursos utilizados."
                    ]
                },
                {
                    id: "analise-comunicativa",
                    description: "Analisar a finalidade comunicativa e a produção de sentidos.",
                    indicators: [
                        "Identifica a finalidade das manifestações.",
                        "Relaciona os recursos expressivos ao contexto e ao público."
                    ]
                },
                {
                    id: "comparacao-manifestacoes",
                    description: "Comparar diferentes manifestações da linguagem.",
                    indicators: [
                        "Identifica semelhanças e diferenças entre os exemplos.",
                        "Justifica suas observações com características dos materiais analisados."
                    ]
                }
            ],
            expectedEvidence: [
                "Apresentação de três exemplos de manifestações da linguagem.",
                "Identificação dos recursos expressivos utilizados.",
                "Análise da finalidade comunicativa e do contexto social."
            ]
        },
        skills: ["LC_H1"]
    },
    // ----------------------------------------------------------
    // 5. AVALIAÇÃO: MANIFESTAÇÕES DA LINGUAGEM
    // ----------------------------------------------------------
    {
        id: "avaliacao-manifestacoes-da-linguagem",
        title: "Avaliação: manifestações da linguagem",
        description: "Avaliação da capacidade de reconhecer diferentes linguagens e seus recursos expressivos.",
        type: "assessment",
        content: "As diferentes manifestações da linguagem utilizam recursos expressivos específicos para produzir e compartilhar sentidos. A análise dessas manifestações exige reconhecer os elementos que constituem as mensagens e compreender como são organizados em diferentes sistemas de comunicação.",
        instructions: [
            "Analise atentamente cada situação apresentada.",
            "Identifique os recursos expressivos utilizados.",
            "Classifique as manifestações da linguagem.",
            "Justifique suas respostas com base nos elementos observados."
        ],
        materials: [
            {
                id: "situacoes-avaliacao-linguagens",
                title: "Situações comunicativas para análise",
                type: "text",
                description: "Situações contextualizadas para avaliação dos conhecimentos sobre manifestações da linguagem.",
                content: "Situação 1: uma notícia publicada em um jornal impresso, composta por título, texto escrito e fotografia.\n\nSituação 2: um sinal sonoro utilizado para indicar o encerramento de uma atividade escolar.\n\nSituação 3: uma conversa presencial entre duas pessoas.\n\nSituação 4: um cartaz de campanha que combina ilustração, cores, símbolos e texto escrito."
            }
        ],
        questions: [
            {
                id: "classificacao-linguagens-avaliacao",
                type: "single_choice",
                statement: "Qual das situações apresenta uma combinação de recursos verbais e não verbais?",
                options: [
                    {
                        id: "a",
                        text: "O sinal sonoro utilizado no encerramento da atividade."
                    },
                    {
                        id: "b",
                        text: "A conversa presencial entre duas pessoas."
                    },
                    {
                        id: "c",
                        text: "O cartaz de campanha que combina ilustração, cores, símbolos e texto escrito."
                    },
                    {
                        id: "d",
                        text: "Uma mensagem exclusivamente sonora."
                    }
                ],
                correctAnswers: ["c"],
                explanation: "O cartaz utiliza texto escrito e elementos visuais, combinando recursos verbais e não verbais.",
                skills: ["LC_H1"]
            },
            {
                id: "analise-recursos-avaliacao",
                type: "open",
                statement: "Explique como os recursos expressivos utilizados em uma das situações apresentadas contribuem para a comunicação da mensagem.",
                expectedAnswer: "Espera-se que o estudante identifique os recursos presentes na situação escolhida e explique como contribuem para transmitir informações e produzir sentidos.",
                skills: ["LC_H1"]
            }
        ],
        evaluation: {
            criteria: [
                {
                    id: "reconhecimento-linguagens",
                    description: "Reconhecer diferentes manifestações da linguagem.",
                    indicators: [
                        "Identifica manifestações verbais, não verbais e mistas.",
                        "Reconhece os recursos expressivos presentes nas situações."
                    ]
                },
                {
                    id: "analise-producao-sentidos",
                    description: "Analisar a contribuição dos recursos expressivos para a produção de sentidos.",
                    indicators: [
                        "Relaciona os recursos utilizados às mensagens transmitidas.",
                        "Apresenta justificativas coerentes com as situações analisadas."
                    ]
                }
            ],
            expectedEvidence: [
                "Classificação adequada das manifestações da linguagem.",
                "Identificação dos recursos expressivos.",
                "Explicação da contribuição dos recursos para a comunicação."
            ]
        },
        skills: ["LC_H1"]
    }
];
//# sourceMappingURL=manifestacoes.js.map