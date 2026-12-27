// ============================================================
// UNIDADE 4 — USOS SOCIAIS DAS LINGUAGENS E POSICIONAMENTO CRÍTICO
// ============================================================
export const linguagensUsosSociaisActivities = [
    // ----------------------------------------------------------
    // 1. LINGUAGEM, DISCURSO E RELAÇÕES DE PODER
    // ----------------------------------------------------------
    {
        id: "linguagem-discurso-e-relacoes-de-poder",
        title: "Linguagem, discurso e relações de poder",
        description: "Estudo das relações entre linguagem, discurso, ideologia e poder nas práticas sociais, considerando os valores, interesses e perspectivas presentes nas manifestações comunicativas.",
        type: "lesson",
        content: "A linguagem não é utilizada apenas para transmitir informações. Ela também participa da construção de valores, identidades, opiniões e relações sociais. Os discursos expressam diferentes visões de mundo e podem refletir interesses individuais, coletivos, políticos, econômicos e culturais. As escolhas de palavras, imagens, argumentos e outros recursos expressivos influenciam a maneira como determinados assuntos são apresentados e interpretados. Por isso, compreender os usos sociais das linguagens exige observar quem produz os discursos, quais interesses podem estar envolvidos, quais grupos são representados e quais perspectivas são valorizadas ou silenciadas.",
        instructions: [
            "Leia o conteúdo introdutório sobre linguagem, discurso e relações de poder.",
            "Observe como as escolhas linguísticas podem expressar valores e posicionamentos.",
            "Analise os exemplos apresentados nos materiais.",
            "Identifique os grupos sociais representados ou não representados nos discursos.",
            "Relacione as escolhas expressivas aos possíveis interesses e efeitos sociais das manifestações."
        ],
        materials: [
            {
                id: "linguagem-discurso-posicionamento",
                title: "Linguagem e construção de posicionamentos",
                type: "text",
                description: "Apresentação da relação entre escolhas linguísticas, valores e posicionamentos sociais.",
                content: "Os discursos são construídos por meio de escolhas. A seleção de palavras, imagens, argumentos, personagens e informações influencia a maneira como um assunto é apresentado.\n\nUma campanha pode utilizar expressões positivas para associar um produto a determinadas qualidades. Uma notícia pode destacar certos aspectos de um acontecimento e contextualizar outros. Uma manifestação política pode utilizar argumentos para defender uma proposta ou questionar uma decisão.\n\nEssas escolhas não são necessariamente neutras. Elas podem expressar valores, interesses e posicionamentos que precisam ser considerados durante a interpretação.\n\nAnalisar criticamente um discurso significa observar não apenas o que ele comunica, mas também como constrói seus sentidos, quais perspectivas apresenta e quais aspectos podem ser questionados."
            },
            {
                id: "relacoes-poder-representacoes",
                title: "Representações sociais e relações de poder",
                type: "text",
                description: "Exemplos de como os discursos podem representar grupos sociais e influenciar percepções.",
                content: "REPRESENTAÇÃO SOCIAL: maneira como pessoas, grupos, instituições e acontecimentos são apresentados nas manifestações comunicativas.\n\nESTEREÓTIPOS: representações simplificadas que atribuem características generalizadas a determinados grupos.\n\nEXCLUSÃO: ausência ou representação limitada de determinados grupos nos espaços de comunicação.\n\nRELAÇÕES DE PODER: situações em que determinados grupos possuem maior capacidade de influenciar discursos, decisões e representações sociais.\n\nPOSICIONAMENTO CRÍTICO: manifestação que questiona, avalia ou problematiza práticas, valores e discursos presentes na sociedade.\n\nA análise dessas questões permite reconhecer que os usos das linguagens podem contribuir tanto para reproduzir desigualdades quanto para questioná-las."
            }
        ],
        questions: [
            {
                id: "escolhas-linguisticas-posicionamentos",
                type: "single_choice",
                statement: "Uma campanha utiliza imagens de pessoas bem-sucedidas e expressões como 'quem vence escolhe o melhor' para associar determinado produto ao sucesso pessoal. Considerando a relação entre linguagem e posicionamento social, é correto afirmar que:",
                options: [
                    {
                        id: "a",
                        text: "As escolhas de palavras e imagens são recursos expressivos que ajudam a construir uma representação de sucesso associada ao produto."
                    },
                    {
                        id: "b",
                        text: "A publicidade transmite informações sem expressar valores ou posicionamentos."
                    },
                    {
                        id: "c",
                        text: "As imagens utilizadas não participam da construção dos sentidos da campanha."
                    },
                    {
                        id: "d",
                        text: "O público interpreta necessariamente a campanha de maneira idêntica."
                    }
                ],
                correctAnswers: ["a"],
                explanation: "As escolhas verbais e visuais participam da construção do discurso publicitário. Nesse caso, a campanha associa o consumo do produto a uma representação específica de sucesso pessoal.",
                skills: ["LC_H4"]
            },
            {
                id: "analise-relacoes-poder",
                type: "open",
                statement: "Explique como a ausência de determinados grupos sociais em campanhas publicitárias, programas de televisão ou outras manifestações midiáticas pode ser questionada criticamente.",
                expectedAnswer: "Espera-se que o estudante reconheça que a ausência ou representação limitada de grupos pode contribuir para sua invisibilização social. Deve relacionar essa situação às escolhas dos produtores dos discursos e à possibilidade de questionar padrões de representação e relações de poder.",
                skills: ["LC_H4"]
            }
        ],
        evaluation: {
            criteria: [
                {
                    id: "compreensao-discurso",
                    description: "Compreender a relação entre linguagem, discurso e construção de sentidos.",
                    indicators: [
                        "Reconhece que os discursos expressam valores e posicionamentos.",
                        "Identifica a participação dos recursos verbais e não verbais na construção dos sentidos."
                    ]
                },
                {
                    id: "reconhecimento-representacoes",
                    description: "Reconhecer representações sociais e possíveis relações de poder nos discursos.",
                    indicators: [
                        "Identifica grupos representados ou pouco representados.",
                        "Reconhece possíveis estereótipos e formas de exclusão."
                    ]
                },
                {
                    id: "posicionamento-critico",
                    description: "Compreender possibilidades de questionamento dos usos sociais das linguagens.",
                    indicators: [
                        "Identifica aspectos que podem ser questionados em uma manifestação.",
                        "Relaciona escolhas linguísticas a valores e interesses sociais."
                    ]
                }
            ],
            expectedEvidence: [
                "Identificação de valores e posicionamentos presentes nos discursos.",
                "Reconhecimento de representações sociais e possíveis estereótipos.",
                "Explicação de como escolhas expressivas participam da construção dos sentidos.",
                "Reconhecimento de possibilidades de questionamento crítico."
            ]
        },
        skills: ["LC_H4"]
    },
    // ----------------------------------------------------------
    // 2. IDENTIFICANDO POSICIONAMENTOS CRÍTICOS
    // ----------------------------------------------------------
    {
        id: "identificacao-de-posicionamentos-criticos",
        title: "Identificando posicionamentos críticos",
        description: "Exercício de reconhecimento e interpretação de posicionamentos críticos sobre os usos sociais das linguagens e dos sistemas de comunicação.",
        type: "exercise",
        content: "Os posicionamentos críticos podem aparecer em artigos de opinião, charges, campanhas, manifestações de organizações sociais, comentários públicos e outras formas de comunicação. Essas manifestações questionam práticas, discursos e comportamentos presentes na sociedade. Para reconhecer um posicionamento crítico, é necessário identificar o problema abordado, a perspectiva defendida e os argumentos ou recursos expressivos utilizados para sustentar a crítica. Não basta identificar o assunto: é preciso compreender o que está sendo questionado e por quais razões.",
        instructions: [
            "Leia as manifestações apresentadas nos materiais.",
            "Identifique o assunto discutido em cada manifestação.",
            "Localize as críticas formuladas pelos seus autores.",
            "Observe os argumentos e recursos expressivos utilizados.",
            "Explique qual prática social ou comunicativa está sendo questionada.",
            "Relacione os posicionamentos críticos às questões sociais abordadas."
        ],
        materials: [
            {
                id: "manifestacoes-criticas-usos-linguagens",
                title: "Diferentes críticas aos usos das linguagens",
                type: "text",
                description: "Conjunto de manifestações fictícias para identificação de posicionamentos críticos.",
                content: "MANIFESTAÇÃO 1 — REDES SOCIAIS:\n\n'Quando uma publicação apresenta apenas parte de uma informação para provocar indignação, o debate público perde qualidade. Compartilhar antes de verificar pode contribuir para a circulação de conteúdos enganosos.'\n\nMANIFESTAÇÃO 2 — PUBLICIDADE:\n\n'Campanhas que associam beleza e sucesso a um único padrão físico reforçam expectativas excludentes e desconsideram a diversidade das pessoas.'\n\nMANIFESTAÇÃO 3 — JORNALISMO:\n\n'Uma cobertura jornalística que apresenta apenas a versão de uma das partes envolvidas em um conflito limita a compreensão do acontecimento e dificulta uma análise mais ampla.'\n\nMANIFESTAÇÃO 4 — REPRESENTAÇÃO SOCIAL:\n\n'Quando determinados grupos aparecem repetidamente em posições estereotipadas nas produções audiovisuais, suas possibilidades de representação são reduzidas.'\n\nAs quatro manifestações são exemplos didáticos fictícios elaborados para análise."
            }
        ],
        questions: [
            {
                id: "identificacao-criticas-manifestacoes",
                type: "multiple_choice",
                statement: "Considerando as quatro manifestações, selecione as afirmações corretas.",
                options: [
                    {
                        id: "a",
                        text: "A manifestação 1 questiona o compartilhamento de informações sem verificação e seus efeitos sobre o debate público."
                    },
                    {
                        id: "b",
                        text: "A manifestação 2 critica a associação de beleza e sucesso a um único padrão físico."
                    },
                    {
                        id: "c",
                        text: "A manifestação 3 questiona a apresentação de apenas uma perspectiva na cobertura de acontecimentos."
                    },
                    {
                        id: "d",
                        text: "A manifestação 4 defende que os estereótipos são necessários para representar a diversidade social."
                    },
                    {
                        id: "e",
                        text: "As quatro manifestações apresentam posicionamentos críticos sobre práticas relacionadas aos usos sociais das linguagens."
                    }
                ],
                correctAnswers: ["a", "b", "c", "e"],
                explanation: "As manifestações questionam práticas relacionadas à circulação de informações, à publicidade, à cobertura jornalística e à representação social. A manifestação 4 critica justamente a reprodução de estereótipos.",
                skills: ["LC_H4"]
            },
            {
                id: "justificativa-posicionamento-critico",
                type: "open",
                statement: "Escolha duas manifestações do material e explique o que seus autores estão questionando. Identifique os elementos do texto que permitem reconhecer cada posicionamento crítico.",
                expectedAnswer: "Espera-se que o estudante identifique duas críticas distintas e justifique sua interpretação com elementos das manifestações. Por exemplo, a manifestação 1 questiona o compartilhamento de informações sem verificação, enquanto a manifestação 2 critica a imposição de padrões físicos. A resposta deve relacionar os argumentos utilizados aos posicionamentos identificados.",
                skills: ["LC_H4"]
            }
        ],
        evaluation: {
            criteria: [
                {
                    id: "identificacao-posicionamentos",
                    description: "Identificar posicionamentos críticos presentes em diferentes manifestações.",
                    indicators: [
                        "Reconhece a perspectiva defendida pelos autores.",
                        "Diferencia o assunto abordado da crítica apresentada."
                    ]
                },
                {
                    id: "interpretacao-criticas",
                    description: "Interpretar os questionamentos apresentados nas manifestações.",
                    indicators: [
                        "Identifica práticas sociais ou comunicativas questionadas.",
                        "Relaciona os argumentos aos posicionamentos defendidos."
                    ]
                },
                {
                    id: "justificativa-interpretacao",
                    description: "Justificar a interpretação com elementos das manifestações.",
                    indicators: [
                        "Utiliza informações presentes nos textos.",
                        "Explica a relação entre os elementos identificados e a crítica apresentada."
                    ]
                }
            ],
            expectedEvidence: [
                "Identificação correta dos posicionamentos críticos.",
                "Reconhecimento das práticas sociais questionadas.",
                "Justificativa baseada em elementos das manifestações.",
                "Diferenciação entre tema e posicionamento crítico."
            ]
        },
        skills: ["LC_H4"]
    },
    // ----------------------------------------------------------
    // 3. PUBLICIDADE, REPRESENTAÇÕES SOCIAIS E CONSUMO
    // ----------------------------------------------------------
    {
        id: "publicidade-representacoes-e-consumo",
        title: "Publicidade, representações sociais e consumo",
        description: "Análise crítica da construção de representações sociais e da influência dos discursos publicitários sobre valores, comportamentos e padrões de consumo.",
        type: "question",
        content: "A publicidade utiliza diferentes recursos verbais e não verbais para apresentar produtos, serviços e ideias. Imagens, cores, personagens, slogans e argumentos podem associar o consumo a valores como beleza, sucesso, felicidade e reconhecimento social. Essas representações influenciam a maneira como determinados produtos e estilos de vida são apresentados ao público. Entretanto, campanhas publicitárias também podem reproduzir estereótipos, reforçar padrões excludentes ou associar a realização pessoal ao consumo. Reconhecer posicionamentos críticos sobre essas práticas exige observar como as manifestações constroem suas representações e quais aspectos são questionados por outras vozes sociais.",
        instructions: [
            "Leia a situação apresentada.",
            "Identifique as representações sociais construídas pela campanha.",
            "Leia o posicionamento crítico da organização.",
            "Reconheça quais aspectos da publicidade estão sendo questionados.",
            "Responda às questões utilizando elementos da situação apresentada."
        ],
        materials: [
            {
                id: "campanha-publicitaria-representacoes",
                title: "Campanha publicitária e padrões de representação",
                type: "text",
                description: "Situação fictícia sobre publicidade, consumo e representações sociais.",
                content: "Uma empresa lança uma campanha publicitária para divulgar uma linha de produtos de beleza. As peças apresentam exclusivamente pessoas jovens, com características físicas muito semelhantes. As imagens associam o uso dos produtos a expressões como 'beleza de verdade', 'sucesso em qualquer lugar' e 'seja admirado por todos'.\n\nApós a divulgação, uma organização da sociedade civil publica uma manifestação:\n\n'A campanha reforça a ideia de que existe um único padrão de beleza e associa o reconhecimento social à aparência física e ao consumo. Ao limitar a representação da diversidade das pessoas, a publicidade contribui para reproduzir padrões excludentes. É necessário questionar manifestações que apresentam um modelo restrito de aparência como se fosse universal.'\n\nA situação e os textos apresentados são fictícios e foram elaborados para fins didáticos."
            }
        ],
        questions: [
            {
                id: "identificacao-posicionamento-publicidade",
                type: "single_choice",
                statement: "Qual é o principal posicionamento crítico apresentado pela organização da sociedade civil?",
                options: [
                    {
                        id: "a",
                        text: "A publicidade deveria apresentar exclusivamente produtos de beleza destinados ao público jovem."
                    },
                    {
                        id: "b",
                        text: "A campanha reforça um padrão restrito de beleza e associa o reconhecimento social ao consumo e à aparência."
                    },
                    {
                        id: "c",
                        text: "A utilização de imagens em campanhas publicitárias deve ser completamente eliminada."
                    },
                    {
                        id: "d",
                        text: "A publicidade não participa da construção de representações sociais."
                    }
                ],
                correctAnswers: ["b"],
                explanation: "A organização questiona a representação limitada da diversidade e a associação entre aparência, consumo e reconhecimento social. Sua manifestação apresenta um posicionamento crítico sobre os efeitos sociais do discurso publicitário.",
                skills: ["LC_H4"]
            },
            {
                id: "analise-recursos-publicitarios",
                type: "open",
                statement: "Identifique dois recursos verbais ou visuais utilizados pela campanha e explique como eles contribuem para construir a representação social questionada pela organização.",
                expectedAnswer: "Espera-se que o estudante identifique elementos como a seleção de personagens com características físicas semelhantes e expressões como 'beleza de verdade' e 'seja admirado por todos'. Deve explicar como esses elementos associam beleza, consumo e reconhecimento social a um padrão específico.",
                skills: ["LC_H4"]
            },
            {
                id: "critica-representacoes-consumo",
                type: "open",
                statement: "Explique por que a organização considera necessário questionar a campanha e qual problema social ela identifica no uso da linguagem publicitária.",
                expectedAnswer: "Espera-se que o estudante reconheça que a campanha apresenta um padrão restrito de beleza como referência universal e associa o consumo ao reconhecimento social. Deve relacionar essa representação à reprodução de padrões excludentes e à limitação da diversidade.",
                skills: ["LC_H4"]
            }
        ],
        evaluation: {
            criteria: [
                {
                    id: "reconhecimento-representacoes",
                    description: "Reconhecer as representações sociais construídas pela manifestação publicitária.",
                    indicators: [
                        "Identifica os padrões apresentados na campanha.",
                        "Reconhece as associações entre aparência, consumo e reconhecimento social."
                    ]
                },
                {
                    id: "identificacao-posicionamento",
                    description: "Identificar e interpretar o posicionamento crítico da organização.",
                    indicators: [
                        "Reconhece o principal questionamento apresentado.",
                        "Relaciona os argumentos da organização aos problemas identificados na campanha."
                    ]
                },
                {
                    id: "analise-recursos-expressivos",
                    description: "Analisar a contribuição dos recursos verbais e visuais para a construção dos sentidos.",
                    indicators: [
                        "Identifica escolhas verbais e visuais.",
                        "Explica como essas escolhas participam da construção de representações sociais."
                    ]
                }
            ],
            expectedEvidence: [
                "Identificação do padrão de representação utilizado na campanha.",
                "Reconhecimento do posicionamento crítico da organização.",
                "Análise dos recursos verbais e visuais.",
                "Explicação dos problemas sociais questionados na manifestação."
            ]
        },
        skills: ["LC_H4"]
    },
    // ----------------------------------------------------------
    // 4. ANALISANDO CRITICAMENTE OS DISCURSOS MIDIÁTICOS
    // ----------------------------------------------------------
    {
        id: "analise-critica-dos-discursos-midiaticos",
        title: "Analisando criticamente os discursos midiáticos",
        description: "Atividade prática de interpretação de diferentes posicionamentos sobre um mesmo assunto, considerando os interesses, valores e recursos expressivos presentes nos discursos.",
        type: "practice",
        content: "As manifestações midiáticas podem apresentar diferentes interpretações sobre um mesmo acontecimento ou problema social. Uma reportagem, uma campanha publicitária, uma publicação em rede social e um vídeo institucional podem destacar aspectos distintos de uma questão. A análise crítica exige reconhecer as perspectivas apresentadas, identificar os argumentos utilizados e compreender quais valores e interesses estão envolvidos. Também é importante reconhecer posicionamentos críticos formulados por outras pessoas ou organizações, observando como questionam determinadas práticas e discursos. Comparar essas perspectivas permite compreender que os usos sociais das linguagens participam das disputas por sentidos presentes na sociedade.",
        instructions: [
            "Leia os materiais que apresentam diferentes posicionamentos sobre um mesmo problema.",
            "Identifique o assunto comum às manifestações.",
            "Reconheça a perspectiva defendida em cada texto.",
            "Localize os argumentos e recursos expressivos utilizados.",
            "Identifique as críticas formuladas por outras pessoas ou organizações.",
            "Compare os posicionamentos e explique quais aspectos são questionados.",
            "Produza uma análise crítica fundamentada nos elementos dos materiais."
        ],
        materials: [
            {
                id: "discursos-midiaticos-uso-redes-sociais",
                title: "Redes sociais e circulação de informações",
                type: "text",
                description: "Conjunto de manifestações fictícias com diferentes perspectivas sobre o uso das redes sociais.",
                content: "CONTEXTO:\n\nUma discussão pública é iniciada sobre a circulação de informações nas redes sociais e seus efeitos na sociedade.\n\nMANIFESTAÇÃO 1 — POSICIONAMENTO FAVORÁVEL:\n\n'As redes sociais ampliam as possibilidades de participação pública. Pessoas e organizações podem divulgar informações, compartilhar experiências e participar de debates sobre questões coletivas.'\n\nMANIFESTAÇÃO 2 — POSICIONAMENTO CRÍTICO:\n\n'A velocidade de circulação das publicações não garante a qualidade das informações. Conteúdos sem verificação podem alcançar muitas pessoas e prejudicar a compreensão de acontecimentos importantes.'\n\nMANIFESTAÇÃO 3 — POSICIONAMENTO CRÍTICO:\n\n'Os sistemas de recomendação podem ampliar a exposição dos usuários a conteúdos semelhantes aos que já consomem. É importante questionar como essas escolhas influenciam o acesso a diferentes perspectivas e a diversidade do debate público.'\n\nMANIFESTAÇÃO 4 — POSICIONAMENTO CRÍTICO DE UMA ORGANIZAÇÃO SOCIAL:\n\n'As plataformas digitais precisam assumir maior responsabilidade pela circulação de conteúdos que promovem discriminação e violência. A liberdade de expressão não deve ser utilizada como justificativa para ignorar os impactos sociais das práticas comunicativas.'\n\nAs manifestações são fictícias e representam perspectivas distintas para fins de análise."
            }
        ],
        questions: [
            {
                id: "comparacao-posicionamentos-redes",
                type: "multiple_choice",
                statement: "Considerando as manifestações apresentadas, selecione as afirmações corretas.",
                options: [
                    {
                        id: "a",
                        text: "A manifestação 1 destaca possibilidades de participação e circulação de informações proporcionadas pelas redes sociais."
                    },
                    {
                        id: "b",
                        text: "A manifestação 2 questiona a circulação de conteúdos sem verificação."
                    },
                    {
                        id: "c",
                        text: "A manifestação 3 problematiza a influência dos sistemas de recomendação sobre a diversidade de perspectivas."
                    },
                    {
                        id: "d",
                        text: "A manifestação 4 questiona a responsabilidade das plataformas diante dos impactos sociais dos conteúdos divulgados."
                    },
                    {
                        id: "e",
                        text: "Todas as manifestações defendem que a circulação de informações nas redes sociais não apresenta problemas."
                    }
                ],
                correctAnswers: ["a", "b", "c", "d"],
                explanation: "As manifestações apresentam perspectivas diferentes. A primeira destaca possibilidades de participação, enquanto as demais formulam críticas sobre verificação de informações, diversidade de perspectivas e responsabilidade das plataformas.",
                skills: ["LC_H4"]
            },
            {
                id: "identificacao-critica-organizacao",
                type: "open",
                statement: "Identifique o posicionamento crítico apresentado pela organização social na manifestação 4. Explique qual prática está sendo questionada e qual argumento sustenta a crítica.",
                expectedAnswer: "Espera-se que o estudante reconheça que a organização questiona a falta de responsabilidade das plataformas diante da circulação de conteúdos discriminatórios e violentos. O argumento central é que a liberdade de expressão não elimina a necessidade de considerar os impactos sociais das práticas comunicativas.",
                skills: ["LC_H4"]
            },
            {
                id: "analise-posicionamentos-discursos",
                type: "open",
                statement: "Compare as manifestações 2 e 3. Explique quais problemas cada uma identifica no funcionamento das redes sociais e como esses posicionamentos contribuem para uma análise crítica dos sistemas de comunicação.",
                expectedAnswer: "Espera-se que o estudante identifique que a manifestação 2 questiona a circulação rápida de informações sem verificação, enquanto a manifestação 3 problematiza a influência dos sistemas de recomendação sobre a diversidade de perspectivas. Deve relacionar essas críticas aos efeitos sociais dos sistemas de comunicação.",
                skills: ["LC_H4"]
            },
            {
                id: "producao-analise-critica",
                type: "open",
                statement: "Produza uma análise crítica sobre os usos sociais das redes sociais, considerando pelo menos dois posicionamentos apresentados nos materiais. Utilize argumentos e elementos das manifestações para justificar sua interpretação.",
                expectedAnswer: "Espera-se que o estudante construa uma análise fundamentada, relacionando diferentes perspectivas. Deve reconhecer tanto as possibilidades de participação e circulação de informações quanto os problemas relacionados à desinformação, à diversidade de perspectivas e à responsabilidade das plataformas.",
                skills: ["LC_H4"]
            }
        ],
        evaluation: {
            criteria: [
                {
                    id: "reconhecimento-posicionamentos",
                    description: "Reconhecer diferentes posicionamentos sobre um mesmo assunto.",
                    indicators: [
                        "Identifica a perspectiva defendida em cada manifestação.",
                        "Diferencia argumentos favoráveis de posicionamentos críticos."
                    ]
                },
                {
                    id: "interpretacao-critica",
                    description: "Interpretar os questionamentos apresentados nas manifestações.",
                    indicators: [
                        "Identifica as práticas sociais ou comunicativas questionadas.",
                        "Reconhece os argumentos utilizados para sustentar as críticas."
                    ]
                },
                {
                    id: "comparacao-discursos",
                    description: "Relacionar e comparar diferentes perspectivas sobre os usos sociais das linguagens.",
                    indicators: [
                        "Identifica aproximações e diferenças entre os posicionamentos.",
                        "Relaciona os argumentos aos problemas sociais discutidos."
                    ]
                },
                {
                    id: "analise-fundamentada",
                    description: "Elaborar uma análise crítica fundamentada nos materiais apresentados.",
                    indicators: [
                        "Utiliza elementos das manifestações para justificar sua interpretação.",
                        "Constrói relações coerentes entre os posicionamentos analisados."
                    ]
                }
            ],
            expectedEvidence: [
                "Identificação de diferentes perspectivas sobre o mesmo assunto.",
                "Reconhecimento dos posicionamentos críticos formulados pelas manifestações.",
                "Comparação fundamentada dos argumentos apresentados.",
                "Produção de análise crítica baseada nos materiais."
            ]
        },
        skills: ["LC_H4"]
    },
    // ----------------------------------------------------------
    // 5. AVALIAÇÃO: USOS SOCIAIS DAS LINGUAGENS E POSICIONAMENTO CRÍTICO
    // ----------------------------------------------------------
    {
        id: "avaliacao-usos-sociais-e-posicionamento-critico",
        title: "Avaliação: usos sociais das linguagens e posicionamento crítico",
        description: "Avaliação da capacidade de reconhecer, interpretar e analisar posicionamentos críticos relacionados aos usos sociais das linguagens e dos sistemas de comunicação e informação.",
        type: "assessment",
        content: "Os usos sociais das linguagens envolvem diferentes formas de expressão, representação e participação na sociedade. Os discursos podem reproduzir valores, estereótipos e relações de poder, mas também podem questionar práticas sociais e ampliar a diversidade de perspectivas. Reconhecer posicionamentos críticos exige compreender o que está sendo questionado, identificar os argumentos utilizados e relacionar as manifestações aos contextos sociais em que circulam. A análise crítica contribui para uma participação mais consciente nas práticas comunicativas e para a compreensão dos efeitos sociais dos discursos.",
        instructions: [
            "Leia atentamente as manifestações apresentadas.",
            "Identifique o assunto discutido e os posicionamentos presentes.",
            "Reconheça quais práticas sociais ou comunicativas estão sendo questionadas.",
            "Analise os recursos expressivos e os argumentos utilizados.",
            "Justifique suas respostas com elementos dos materiais.",
            "Explique como os posicionamentos críticos contribuem para a compreensão dos usos sociais das linguagens."
        ],
        materials: [
            {
                id: "avaliacao-representacao-diversidade",
                title: "Representação da diversidade nos meios de comunicação",
                type: "text",
                description: "Situação didática fictícia sobre representações sociais e posicionamentos críticos.",
                content: "Uma emissora de televisão lança uma campanha institucional sobre diversidade cultural. Entretanto, a maior parte das pessoas apresentadas na campanha pertence a um mesmo grupo social, enquanto outras comunidades aparecem apenas em imagens secundárias e sem falas.\n\nApós a divulgação, uma associação cultural publica a seguinte manifestação:\n\n'A diversidade não pode ser apresentada apenas como elemento decorativo. Quando determinados grupos aparecem sem voz ou participação efetiva, a comunicação mantém uma representação desigual da sociedade. É necessário questionar produções que utilizam a diversidade como discurso, mas não garantem espaço para diferentes perspectivas.'\n\nA associação defende que os grupos representados devem participar efetivamente da produção das manifestações culturais e comunicativas.\n\nA situação e a manifestação são fictícias e foram elaboradas para fins didáticos."
            },
            {
                id: "avaliacao-posicionamentos-diversidade",
                title: "Diferentes perspectivas sobre a representação social",
                type: "text",
                description: "Manifestações fictícias com diferentes posicionamentos sobre a campanha institucional.",
                content: "MANIFESTAÇÃO 1 — DEFESA DA CAMPANHA:\n\n'A campanha utiliza o tema da diversidade para estimular o reconhecimento das diferenças culturais e promover uma mensagem de respeito entre os grupos sociais.'\n\nMANIFESTAÇÃO 2 — CRÍTICA DA ASSOCIAÇÃO CULTURAL:\n\n'Embora a campanha apresente a diversidade como tema central, a participação limitada de determinados grupos revela uma contradição entre a mensagem defendida e as representações efetivamente construídas.'\n\nMANIFESTAÇÃO 3 — POSICIONAMENTO DE UM GRUPO DE PESQUISA:\n\n'A análise de uma produção audiovisual deve considerar não apenas os temas abordados, mas também quem participa da produção, quais vozes são ouvidas e como os diferentes grupos são representados.'\n\nAs manifestações são fictícias e representam perspectivas distintas sobre a mesma campanha."
            }
        ],
        questions: [
            {
                id: "identificacao-posicionamento-avaliacao",
                type: "single_choice",
                statement: "Qual é o principal aspecto questionado pela associação cultural na manifestação apresentada?",
                options: [
                    {
                        id: "a",
                        text: "A utilização de produções audiovisuais para discutir temas culturais."
                    },
                    {
                        id: "b",
                        text: "A contradição entre o discurso de valorização da diversidade e a representação limitada de determinados grupos."
                    },
                    {
                        id: "c",
                        text: "A necessidade de eliminar manifestações culturais dos meios de comunicação."
                    },
                    {
                        id: "d",
                        text: "A impossibilidade de representar diferentes grupos em uma mesma campanha."
                    }
                ],
                correctAnswers: ["b"],
                explanation: "A associação questiona a diferença entre a mensagem de valorização da diversidade e a maneira como os grupos são efetivamente representados. Sua crítica destaca a ausência de participação e de voz de determinadas comunidades.",
                skills: ["LC_H4"]
            },
            {
                id: "comparacao-posicionamentos-avaliacao",
                type: "multiple_choice",
                statement: "Considerando as três manifestações do segundo material, selecione as afirmações corretas.",
                options: [
                    {
                        id: "a",
                        text: "A manifestação 1 destaca a intenção de promover o respeito às diferenças culturais."
                    },
                    {
                        id: "b",
                        text: "A manifestação 2 identifica uma contradição entre a mensagem da campanha e as representações construídas."
                    },
                    {
                        id: "c",
                        text: "A manifestação 3 defende que a análise de uma produção deve considerar as vozes representadas e a participação dos grupos."
                    },
                    {
                        id: "d",
                        text: "As três manifestações apresentam exatamente o mesmo posicionamento sobre a campanha."
                    }
                ],
                correctAnswers: ["a", "b", "c"],
                explanation: "As manifestações apresentam perspectivas diferentes e complementares. A primeira destaca a intenção da campanha, a segunda questiona sua execução e a terceira propõe critérios para analisar a representação social nas produções audiovisuais.",
                skills: ["LC_H4"]
            },
            {
                id: "analise-argumentos-diversidade",
                type: "open",
                statement: "Explique a relação entre a mensagem defendida pela campanha e a crítica apresentada pela associação cultural. Utilize elementos dos materiais para justificar sua resposta.",
                expectedAnswer: "Espera-se que o estudante identifique que a campanha defende a valorização da diversidade, mas apresenta determinados grupos de maneira limitada. A associação questiona essa contradição e argumenta que a representação da diversidade exige participação efetiva e espaço para diferentes perspectivas.",
                skills: ["LC_H4"]
            },
            {
                id: "analise-critica-usos-linguagens",
                type: "open",
                statement: "Explique por que reconhecer os posicionamentos críticos presentes nas manifestações midiáticas contribui para uma participação mais consciente nas práticas comunicativas.",
                expectedAnswer: "Espera-se que o estudante reconheça que a identificação de diferentes posicionamentos permite compreender os valores, interesses e perspectivas presentes nos discursos. Essa análise ajuda a questionar estereótipos, reconhecer contradições e avaliar criticamente as formas de representação e circulação das mensagens.",
                skills: ["LC_H4"]
            }
        ],
        evaluation: {
            criteria: [
                {
                    id: "reconhecimento-posicionamento-critico",
                    description: "Reconhecer posicionamentos críticos presentes nas manifestações comunicativas.",
                    indicators: [
                        "Identifica a perspectiva defendida pela associação cultural.",
                        "Reconhece as práticas de representação social questionadas."
                    ]
                },
                {
                    id: "comparacao-perspectivas",
                    description: "Comparar diferentes perspectivas sobre os usos sociais das linguagens.",
                    indicators: [
                        "Diferencia os posicionamentos apresentados.",
                        "Reconhece aproximações, divergências e contradições entre as manifestações."
                    ]
                },
                {
                    id: "interpretacao-argumentos",
                    description: "Interpretar os argumentos utilizados para sustentar os posicionamentos.",
                    indicators: [
                        "Identifica os argumentos centrais das manifestações.",
                        "Relaciona os argumentos aos questionamentos apresentados."
                    ]
                },
                {
                    id: "analise-critica-fundamentada",
                    description: "Analisar criticamente os usos sociais das linguagens com base nos materiais apresentados.",
                    indicators: [
                        "Utiliza elementos dos textos para justificar suas interpretações.",
                        "Relaciona as representações sociais aos seus possíveis efeitos.",
                        "Explica a importância do reconhecimento de diferentes perspectivas."
                    ]
                }
            ],
            expectedEvidence: [
                "Identificação do posicionamento crítico da associação cultural.",
                "Comparação entre diferentes perspectivas sobre a campanha.",
                "Reconhecimento dos argumentos que sustentam as críticas.",
                "Análise da relação entre discurso, representação social e participação.",
                "Justificativa das interpretações com elementos dos materiais."
            ]
        },
        skills: ["LC_H4"]
    }
];
//# sourceMappingURL=usos-sociais.js.map