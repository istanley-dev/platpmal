/* Treino anti-pegadinha Cebraspe 2026.
   Itens autorais no padrão das provas Cebraspe de 2026 (PC/AL Agente e
   Escrivão, DETRAN/AL e PM/MA), só nos assuntos do edital da PMAL. Cada
   item traz o "truque" da banca (campo tq). Entram no banco geral, numa
   tarefa diária de 12 itens e em flashcards de pares que a banca troca. */
(function(){
  var T={
    1:'Conceitos invertidos',2:'Justificativa falsa',3:'Definição de outro instituto',
    4:'Absolutização',5:'Sujeito ou órgão trocado',6:'Consequência jurídica errada',
    7:'Extrapolação ou inversão do texto',0:'Item certo: lei com as ressalvas'
  };
  window.PMAL_TRUQUES=T;
  var P='Língua Portuguesa',M='Matemática',I='Noções de Informática',A='Conhecimentos de Alagoas',
      L='Legislação Institucional PMAL',DP='Direito Penal',LPE='Legislação Penal Especial',
      ADM='Direito Administrativo',CF='Direito Constitucional',PP='Direito Processual Penal',DH='Direitos Humanos';
  var raw=[
  // ---------- Português ----------
  [P,'Semântica — sinônimo falso','Em "É cediço que a investigação pode repercutir na vida do investigado", a expressão "É cediço" poderia ser trocada por "É controverso" sem alterar o sentido.','E','"Cediço" significa sabido, notório. "Controverso" é o oposto: algo discutido. A banca escolhe a palavra de registro alto e oferece um falso sinônimo.',3],
  [P,'Semântica — sinônimo falso','Em "esperar certezas significa elidir a dúvida", o verbo "elidir" tem o mesmo sentido de "atenuar".','E','"Elidir" é eliminar, suprimir. "Atenuar" é diminuir. A diferença de intensidade torna a troca inadequada.',3],
  [P,'Semântica — sinônimo','Em "o rio tem múltiplas camadas simultâneas de contaminação", "simultâneas" tem o mesmo sentido de "concomitantes".','C','Simultâneo e concomitante indicam o que ocorre ao mesmo tempo. A troca mantém o sentido.',0],
  [P,'Conectivos — "por sua vez"','Em "Tais direitos, por sua vez, são identificados como garantias", a expressão "por sua vez" estabelece oposição entre os direitos citados e as garantias.','E','"Por sua vez" encadeia uma nova informação sobre o mesmo assunto (sequência), sem oposição. Oposição seria "contudo", "no entanto".',1],
  [P,'Conectivos — "em virtude de"','Em "as garantias são mitigadas no inquérito, em virtude de suas limitações", o trecho introduzido por "em virtude de" expressa a causa da mitigação.','C','"Em virtude de" equivale a "por causa de": introduz a justificativa do que foi dito antes.',0],
  [P,'Conectivos — "enquanto" contrastivo','Em "lá o transporte é prioridade, enquanto aqui a infraestrutura é inadequada", a conjunção "enquanto" estabelece relação temporal.','E','Aqui "enquanto" compara duas realidades: contraste, oposição. Seria temporal em "enquanto chovia, estudava".',1],
  [P,'Conectivos — "conforme"','Em "Conforme o órgão, o objetivo é reduzir as mortes", o vocábulo "Conforme" expressa causa.','E','"Conforme" aqui indica conformidade ou fonte da informação ("segundo o órgão"), não causa.',3],
  [P,'Conectivos — "e" adversativo','Em "Sempre se pensou que o esgoto era o problema, e o estudo mostra que é mais complexo", a conjunção "e" tem valor de oposição.','C','O "e" liga ideias que se contrapõem; equivale a "mas". É o "e" adversativo, cobrado com frequência.',0],
  [P,'Regência — implicar','Na frase "Pensar a pesquisa implica no conceito de ciência", a expressão "implica no" poderia ser corretamente substituída por "implica o".','C','No sentido de acarretar, "implicar" é transitivo direto: implica algo. "Implica o conceito" é a forma recomendada pela norma.',0],
  [P,'Regência — submeter-se','Reescrever "as doses mitigadas submetem-se à densidade modulável" como "as doses mitigadas são submetidas a densidade modulável" mantém a correção, porque o verbo submeter, nesse contexto, não exige preposição.','E','"Submeter-se a" exige preposição; por isso havia crase. A reescrita até pode ser aceitável, mas a justificativa dada é falsa, e o item cai por ela.',2],
  [P,'Concordância — haver x existir','Em "não houve programas de incentivo", a troca de "houve" por "existiu" manteria a correção gramatical.','E','"Haver" (existir) é impessoal e fica no singular. "Existir" é pessoal e concorda com o sujeito: "não existiram programas".',2],
  [P,'Concordância — voz passiva sintética','A frase "foram identificados microplásticos em todos os pontos" pode ser reescrita corretamente como "identificou-se microplásticos em todos os pontos".','E','Com verbo transitivo direto + "se" (voz passiva sintética), o verbo concorda com o sujeito: "identificaram-se microplásticos".',2],
  [P,'Concordância — numeral','Em "ao longo de mais de 1,1 mil quilômetros", o plural de "quilômetros" justifica-se pela concordância com o termo "mais".','E','O plural decorre da quantidade (1,1 mil, maior que um), não de "mais". A banca dá a explicação errada para uma forma correta.',2],
  [P,'Coesão — pronome relativo','Em "Urge superar a lógica binária, segundo a qual o rótulo inquisitivo é antítese do acusatório", a expressão "a qual" retoma "dicotomia inquisitivo-acusatório", citada antes.','E','"A qual" retoma o termo imediatamente anterior com sentido compatível: "a lógica binária". A banca oferece outro antecedente como isca.',5],
  [P,'Coesão — pronome oblíquo','Em "não há atividade humana importante destituída de regras para exercê-la", o pronome "la" retoma "forma de controle", citada antes no período.','E','Exerce-se a atividade, não a forma de controle. O pronome retoma "atividade humana".',5],
  [P,'Sintaxe — funções do "que"','Em "uma atividade que questiona" e "discutir o que estamos pesquisando", o pronome relativo "que" exerce funções sintáticas diferentes.','C','No primeiro, "que" é sujeito (a atividade questiona). No segundo, é objeto direto (estamos pesquisando o que).',0],
  [P,'Pontuação — travessões','Em "Não se trata — na maioria das vezes — de uma escolha consciente", trocar os travessões por vírgulas mantém a correção e o sentido.','C','Travessões duplos e vírgulas podem isolar a mesma intercalação adverbial sem mudar o sentido.',0],
  [P,'Pontuação — dois-pontos','Em um texto em que os dois-pontos aparecem uma vez antes de uma alternativa ("ele será o espectador ou o sujeito") e outra antes de uma explicação, afirmar que ambos introduzem consequências está correto.','E','Dois-pontos introduzem explicação, enumeração ou esclarecimento. Generalizar "ambos introduzem consequência" é absolutização.',4],
  [P,'Pontuação — oração adjetiva','Retirar as vírgulas de "o ambiente normativo, que às vezes nos sufoca, garante segurança" preserva a correção gramatical, mas altera o sentido.','C','Com vírgulas, a oração é explicativa (vale para todo ambiente normativo). Sem elas, vira restritiva (só o que sufoca). Correto, mas com outro sentido.',0],
  [P,'Colocação pronominal — próclise','Em "o ambiente, que às vezes nos sufoca, garante segurança", a próclise de "nos" justifica-se pelo pronome relativo e pela expressão adverbial antes do verbo.','C','Pronome relativo e advérbio são fatores de atração. Os dois motivos estão presentes.',0],
  [P,'Reescrita — tempo verbal','Em "Ainda que tenha havido queda nas mortes, o ritmo não é suficiente", trocar "tenha havido" por "houvesse" mantém a correção e o sentido.','E','"Tenha havido" afirma um fato passado; "houvesse" cria hipótese e quebra a correlação com "não é". Muda o sentido.',6],
  [P,'Reescrita — rearranjo de períodos','Juntar dois períodos acrescentando "uma vez que" entre eles mantém o sentido original, ainda que o texto não apresente relação de causa entre as ideias.','E','"Uma vez que" cria relação de causa que o original não tinha. Acrescentar conector muda o sentido.',7],
  [P,'Interpretação — inversão','Se o texto afirma que nos enganamos ao esperar os resultados para só então escrever, é correto inferir que o autor recomenda aguardar os resultados para evitar a dúvida.','E','O autor critica esperar certezas. O item inverte a tese do texto.',7],
  [P,'Interpretação — opinião atribuída','Ao relacionar carros maiores e mais rápidos a status no trânsito, o autor expressa a opinião de que as pessoas deveriam comprar carros maiores.','E','O texto descreve uma percepção social; não recomenda nada. Atribuir ao autor uma opinião que ele só descreve é extrapolação.',7],
  [P,'Tipologia textual','Um texto que defende a prioridade do transporte público, comparando o Brasil com outros países e criticando a falta de programas, é predominantemente narrativo.','E','Defender uma tese com argumentos caracteriza o texto dissertativo-argumentativo. Narrativo exige personagens e sequência de acontecimentos.',3],
  // ---------- Matemática e lógica ----------
  [M,'Lógica — negação do condicional','A negação de "Se as digitais foram encontradas, então o suspeito foi incluído na lista" é "Se as digitais não foram encontradas, então o suspeito não foi incluído".','E','~(P→Q) ≡ P ∧ ~Q: "as digitais foram encontradas e o suspeito não foi incluído". A forma do item é a inversa, que nem é equivalente.',3],
  [M,'Lógica — equivalência','"Se a vistoria não é aprovada, então o carro tem pendências ou os pneus estão carecas" equivale a "Se a vistoria não é aprovada e os pneus não estão carecas, então o carro tem pendências".','C','P→(Q∨R) ≡ (P∧~R)→Q. Só é falsa quando P é verdadeira e Q e R são falsas, nas duas formas.',0],
  [M,'Lógica — validade','O argumento "Sempre que há acidente, o DETRAN está na via. O DETRAN está na via. Logo, houve acidente" é válido.','E','É a falácia da afirmação do consequente. De P→Q e Q não se conclui P.',2],
  [M,'Lógica — tabela-verdade','A tabela-verdade de uma proposição com 5 proposições simples distintas tem mais de 30 linhas.','C','Número de linhas = 2^n = 2^5 = 32.',0],
  [M,'Lógica — quantificadores','A expressão ∀x[S(x) → ∃y(I(y) ∧ Q(y,x))], com S = suspeito, I = investigador e Q(y,x) = y interrogou x, corresponde a "todo suspeito foi interrogado por pelo menos um investigador".','C','Para todo x que é suspeito existe ao menos um y investigador que o interrogou.',0],
  [M,'Probabilidade — pelo menos um','Um sistema funciona se ao menos 1 de 4 componentes funcionar; as falhas são independentes, com probabilidades 20%, 30%, 40% e 50%. A chance de o sistema funcionar é superior a 99%.','E','P(todos falham) = 0,2 · 0,3 · 0,4 · 0,5 = 0,012. P(funciona) = 98,8%, abaixo de 99%.',4],
  [M,'Probabilidade — pelo menos um','A probabilidade de Maria ser parada numa blitz é 25% e a de Flora NÃO ser parada é 40%. A chance de pelo menos uma ser parada é 65%.','E','P(nenhuma) = 0,75 · 0,40 = 0,30. P(pelo menos uma) = 70%. O 65% vem de somar 25% + 40% sem critério.',2],
  [M,'Contagem — princípio multiplicativo','Com 7 chaves e só uma certa, testando sem repetir, há 120 sequências em que a porta abre exatamente na 4ª tentativa.','C','As 3 primeiras são erradas: 6 · 5 · 4 = 120; a 4ª é a certa (1 modo).',0],
  [M,'Contagem — variação percentual','Se um padrão de placas passa de 4 letras e 3 números para 5 letras e 2 números, a quantidade de placas aumenta 160%.','C','Razão: (26⁵ · 10²)/(26⁴ · 10³) = 26/10 = 2,6, ou seja, aumento de 160%.',0],
  [M,'Equações — retângulo','Um retângulo tem perímetro 54 m e área 180 m². A diferença entre comprimento e largura é superior a 4 m.','E','x + y = 27 e xy = 180 → lados 15 e 12; diferença 3 m. A armadilha é o número vizinho.',4],
  [M,'Médias','Dez carros pesam em média 1.500 kg. Retirados 2, a média dos 8 restantes passa a 1.400 kg. A média dos 2 retirados é 1.900 kg.','C','Total 15.000; restam 8 · 1.400 = 11.200; retirados somam 3.800 → média 1.900 kg.',0],
  // ---------- Informática ----------
  [I,'Excel — PROCV','No Excel, PROCV procura um valor na primeira coluna de uma matriz e devolve o valor da mesma linha em outra coluna indicada.','C','É a definição literal de PROCV (busca vertical).',0],
  [I,'Excel — referências','No Excel, a tecla F4 alterna, ao editar uma fórmula, entre referência relativa, absoluta e mista.','C','F4 cicla entre A1, $A$1, A$1 e $A1.',0],
  [I,'Windows — ferramentas','No Windows, o Painel de Controle é o aplicativo específico para monitorar recursos em tempo real e encerrar processos travados.','E','Essa é a função do Gerenciador de Tarefas. A banca descreve uma ferramenta e dá o nome de outra.',3],
  [I,'Windows — permissões','O Explorador de Arquivos usa permissões do BIOS para restringir o acesso de usuários a pastas.','E','Permissões de pastas são do sistema de arquivos (NTFS). O BIOS é firmware de inicialização.',3],
  [I,'Redes — DNS x DHCP','O DNS atribui automaticamente endereços IP aos dispositivos de uma rede.','E','Quem atribui IP é o DHCP. O DNS traduz nomes (domínios) em endereços IP.',1],
  [I,'Redes — roteador x switch','O roteador encaminha pacotes entre redes distintas, e o switch encaminha dados entre dispositivos da mesma rede.','C','Roteador = entre redes (camada 3); switch = dentro da rede local.',0],
  [I,'Redes — proxy','Um servidor proxy pode atuar como intermediário entre clientes e servidores, aplicando controle de acesso e registrando requisições.','C','Item com "pode" e funções corretas do proxy.',0],
  [I,'Segurança — segmentação','A segmentação de rede pode limitar a movimentação lateral de invasores entre setores de uma organização.','C','Dividir a rede em segmentos com regras próprias reduz a propagação de ataques.',0],
  [I,'Malware — ransomware','O ransomware caracteriza-se por interceptar o tráfego entre dois dispositivos para monitorar comunicações.','E','Ransomware criptografa (sequestra) dados e exige resgate. Interceptar tráfego é sniffing ou ataque man-in-the-middle.',3],
  [I,'Malware — worm x vírus','O worm depende de um arquivo hospedeiro executável para se propagar, o que o diferencia do vírus.','E','É o contrário: o worm se propaga sozinho pela rede; o vírus precisa de hospedeiro.',1],
  [I,'Golpes — spear phishing','O spear phishing é o envio indiscriminado de mensagens a muitos destinatários, enquanto o phishing comum personaliza o ataque contra alvos escolhidos.','E','Invertido: spear phishing é direcionado e personalizado; o phishing comum é em massa.',1],
  [I,'Golpes — pharming','O pharming pode levar o usuário a página falsa manipulando a resolução de nomes (DNS), mesmo que ele digite o endereço correto.','C','Pharming envenena o DNS ou o arquivo hosts; o usuário digita certo e cai no site falso.',0],
  [I,'Autenticação — MFA','O uso simultâneo de senha e PIN, por si só, não caracteriza autenticação multifator.','C','Senha e PIN são da mesma categoria (algo que você sabe). MFA exige categorias distintas: saber, ter, ser.',0],
  [I,'Autenticação — MFA e sessão','Validar os fatores de autenticação no login impede que um terceiro use um identificador de sessão válido roubado depois da autenticação.','E','O MFA protege o login, não a sessão já aberta. O roubo de sessão contorna o MFA. "Impede" é absolutização.',4],
  [I,'Certificação digital','Na ICP, a autoridade certificadora guarda as chaves privadas dos titulares para verificar assinaturas.','E','A chave privada fica só com o titular. A verificação usa a chave pública, que está no certificado.',3],
  [I,'Nuvem — backup','Em nuvem, fazer cópias de segurança dispensa criptografia e controle de acesso, pois o backup garante a confidencialidade.','E','Backup garante disponibilidade, não confidencialidade. "Dispensa" é absolutização com justificativa falsa.',4],
  [I,'Nuvem — OneDrive sob demanda','No OneDrive, os Arquivos sob Demanda exigem que todos os arquivos estejam baixados no disco local.','E','O recurso mostra os arquivos sem ocupar espaço; baixa só quando abertos.',4],
  [I,'Antivírus — heurística','Antivírus com análise heurística podem detectar ameaças desconhecidas pelo comportamento suspeito do código.','C','Heurística analisa comportamento, não só assinaturas conhecidas.',0],
  // ---------- Alagoas ----------
  [A,'Patrimônio — Serra da Barriga','O dia 20 de novembro, data da peregrinação à Serra da Barriga, foi escolhido em referência à assinatura da Lei Áurea.','E','20 de novembro marca a morte de Zumbi (1695). A Lei Áurea é de 13 de maio de 1888.',6],
  [A,'Patrimônio — Serra da Barriga','O tombamento da Serra da Barriga, nos anos 1980, onde ficava o Quilombo dos Macacos, sede de Palmares, foi marco da preservação do patrimônio alagoano.','C','A serra foi tombada pelo Iphan em 1986; Macacos era a capital de Palmares.',0],
  [A,'Patrimônio — Parque Memorial','O Parque Memorial Quilombo dos Palmares foi implantado em 1985, logo após o tombamento da Serra da Barriga.','E','O parque foi inaugurado em 2007, mais de 20 anos depois do tombamento. A banca troca a data.',6],
  // ---------- Direitos Humanos ----------
  [DH,'Teoria — duplo controle','Pela teoria do duplo controle, um ato válido perante a Constituição pode ser incompatível com tratados de direitos humanos, pois os controles têm parâmetros próprios.','C','Controle de constitucionalidade e de convencionalidade convivem e são autônomos.',0],
  [DH,'Teoria — proteção insuficiente','A proibição da proteção insuficiente, face da proporcionalidade, permite reconhecer a inconstitucionalidade de omissões estatais.','C','O Estado viola direitos tanto pelo excesso quanto pela proteção deficiente.',0],
  [DH,'Teoria — dimensão objetiva','A dimensão objetiva dos direitos fundamentais, por ser apenas interpretativa, não fundamenta deveres estatais de proteção.','E','A dimensão objetiva gera deveres de proteção do Estado. "Exclusivamente interpretativa" é absolutização.',4],
  [DH,'Incidente de deslocamento','O procurador-geral da República pode suscitar, perante o STF e após ouvir o CNMP, incidente de deslocamento de competência para a justiça federal.','E','O IDC é suscitado perante o STJ (CF, art. 109, §5º), sem exigência de ouvir o CNMP.',5],
  [DH,'Comissão Interamericana','Petições à Comissão Interamericana independem do esgotamento dos recursos internos.','E','O esgotamento dos recursos internos é requisito (CADH, art. 46), com exceções previstas.',4],
  [DH,'Tratados — hierarquia','Para o STF, tratados de direitos humanos não aprovados pelo rito qualificado têm natureza supralegal.','C','Ficam abaixo da CF e acima das leis ordinárias (RE 466.343).',0],
  // ---------- Constitucional ----------
  [CF,'Segurança pública — PC','Às polícias civis incumbem, ressalvada a competência da União, a polícia judiciária e a apuração de infrações penais, inclusive as militares, além da preservação da ordem pública.','E','As PCs apuram infrações EXCETO as militares; preservar a ordem pública é das PMs (art. 144, §§4º e 5º).',1],
  [CF,'Segurança pública — subordinação','As polícias civis e militares subordinam-se diretamente ao Presidente da República.','E','Subordinam-se aos Governadores dos estados e do DF (art. 144, §6º).',5],
  [CF,'Segurança pública — PF','A Polícia Federal exerce, com exclusividade, as funções de polícia judiciária da União.','C','Literal do art. 144, §1º, IV.',0],
  [CF,'Art. 5º — tortura','Ninguém será submetido a tortura, ressalvadas situações de grave ameaça à segurança pública.','E','A vedação da tortura é absoluta; a CF não traz essa ressalva.',6],
  [CF,'Art. 5º — anonimato','A livre manifestação do pensamento protege críticas feitas por perfil anônimo em rede social.','E','A CF veda o anonimato (art. 5º, IV).',6],
  [CF,'Art. 5º — imprescritibilidade','Tortura e terrorismo são inafiançáveis e insuscetíveis de graça ou anistia, mas a CF não os declara imprescritíveis, diferentemente do racismo e da ação de grupos armados.','C','Imprescritíveis na CF: só racismo e ação de grupos armados contra a ordem constitucional.',0],
  [CF,'Nacionalidade','O nascido no Brasil, filho de pais estrangeiros que estejam a serviço do seu país, é brasileiro nato.','E','É a exceção do art. 12, I, "a": não é nato.',6],
  [CF,'Direitos políticos','O alistamento eleitoral é facultativo para estrangeiros residentes no Brasil.','E','Estrangeiros são inalistáveis (art. 14, §2º). Facultativo: analfabetos, maiores de 70 e de 16 a 18 anos.',6],
  [CF,'Remédios — certidão','O habeas data é o remédio cabível para garantir o direito de obter certidão.','E','Negada certidão, cabe mandado de segurança. HD é para informações pessoais em bancos de dados.',3],
  [CF,'Controle — lei municipal','Cabe ADI no STF contra lei municipal que viole a Constituição Federal.','E','Lei municipal frente à CF: ADPF (ou controle difuso). ADI no STF só contra lei federal ou estadual.',3],
  [CF,'Organização — Senado','Os senadores são eleitos pelo sistema proporcional.','E','Senado: sistema majoritário. Proporcional: Câmara, assembleias e câmaras municipais.',1],
  // ---------- Administrativo ----------
  [ADM,'Organização — empresa pública','Admite-se capital privado minoritário na empresa pública.','E','O capital da empresa pública é 100% público. Capital misto é a sociedade de economia mista.',1],
  [ADM,'Organização — órgãos','A criação de um órgão público não cria, por si só, nova pessoa jurídica.','C','Órgão é centro de competência sem personalidade jurídica própria.',0],
  [ADM,'Atributos — autoexecutoriedade','A autoexecutoriedade do ato administrativo só existe quando prevista expressamente em lei.','E','Também existe em situações de urgência, mesmo sem previsão. "Só" aqui é absolutização.',4],
  [ADM,'Agentes — comissão x confiança','Funções de confiança e cargos em comissão são reservados a servidores de cargo efetivo.','E','Só as funções de confiança são exclusivas de efetivos; cargos em comissão admitem pessoas de fora, respeitado o mínimo legal.',4],
  [ADM,'Responsabilidade civil — culpa da vítima','A culpa concorrente da vítima, assim como a exclusiva, afasta a responsabilidade do Estado.','E','A culpa exclusiva afasta; a concorrente apenas atenua (reduz a indenização).',6],
  [ADM,'Responsabilidade civil — omissão','A responsabilidade do Estado por omissão pressupõe dever e possibilidade de agir, aferidos pelo que é razoável exigir no caso.','C','Item longo, com ressalvas equilibradas: padrão de item certo.',0],
  [ADM,'Licitação — inexigibilidade','A Administração pode contratar por inexigibilidade mesmo quando a competição for viável.','E','Inexigibilidade pressupõe competição inviável.',3],
  [ADM,'Controle externo','O controle externo do Congresso, com o TCU, restringe-se à legalidade.','E','Abrange legalidade, legitimidade e economicidade (CF, art. 70).',4],
  [ADM,'Lei 9.784 — recurso','Pela Lei 9.784, o recurso administrativo é interposto em 10 dias, independe de caução e, em regra, não tem efeito suspensivo.','C','Arts. 56, 59 e 61 da Lei 9.784/1999.',0],
  [ADM,'Lei 9.784 — documentos','Se o documento está em outro órgão da Administração, o próprio interessado deve buscá-lo, sob pena de arquivamento.','E','O órgão responsável pela instrução deve obtê-lo de ofício (art. 37).',5],
  [ADM,'Lei 9.784 — delegação','A delegação de competência exige subordinação hierárquica entre delegante e delegado.','E','Pode haver delegação a órgão não subordinado (art. 12).',6],
  [ADM,'Lei 9.784 — anulação','A Administração pode anular, após 8 anos, ato que deu vantagem patrimonial contínua a servidor de boa-fé.','E','O prazo decadencial é de 5 anos (art. 54).',6],
  [ADM,'Lei 9.784 — intimação','Interessados indeterminados ou com domicílio desconhecido devem ser intimados por carta com aviso de recebimento.','E','Nesse caso, a intimação é por publicação oficial (art. 26, §4º).',6],
  [ADM,'Lei 9.784 — impedimento','Servidor que instrui processo em que seu tio é interessado deve comunicar o impedimento; a omissão é falta grave.','C','Parente colateral até 3º grau gera impedimento (arts. 18 e 19).',0],
  // ---------- Penal ----------
  [DP,'Lesão corporal — gravidade','Agressão que causa debilidade permanente de membro, sem perda ou inutilização, é lesão corporal gravíssima.','E','Debilidade permanente = lesão GRAVE (art. 129, §1º, III). Gravíssima é a perda ou inutilização.',6],
  [DP,'Preterdolo','Quem agride para lesionar e, de forma previsível, causa a morte, sem querer nem assumir o risco, responde por homicídio culposo.','E','É lesão corporal seguida de morte (art. 129, §3º): dolo na lesão, culpa na morte.',6],
  [DP,'Lugar do crime','Disparos no Brasil e morte da vítima no Paraguai: o crime considera-se praticado exclusivamente no Brasil.','E','O CP adota a ubiquidade: lugar da ação e do resultado (art. 6º).',4],
  [DP,'Tempo do crime','Conduta praticada no último dia de vigência de lei temporária, com resultado no dia seguinte, continua regida por essa lei.','C','Teoria da atividade (art. 4º) somada à ultratividade da lei temporária (art. 3º).',0],
  [DP,'Lei penal no tempo','Lei posterior que reduz a pena retroage mesmo para fatos com sentença transitada em julgado.','C','A lei mais benéfica retroage sempre (art. 2º, parágrafo único).',0],
  [DP,'Furto privilegiado','O privilégio do furto pode ser aplicado ao furto qualificado pelo rompimento de obstáculo, mas não ao qualificado pelo abuso de confiança.','C','Súmula 511 do STJ: só com qualificadora de ordem objetiva.',0],
  [DP,'Roubo impróprio','Quem furta e, logo depois, ameaça a vítima para ficar com o bem comete roubo.','C','Roubo impróprio (art. 157, §1º).',0],
  [DP,'Peculato — comunicação','O particular que, sabendo da condição do servidor, ajusta com ele o furto de bens públicos responde por furto, pois a condição de funcionário não se comunica.','E','A condição de funcionário é elementar e se comunica ao particular ciente (art. 30): ambos respondem por peculato.',2],
  [DP,'Peculato culposo','No peculato culposo, a reparação do dano antes da sentença irrecorrível só reduz a pena pela metade.','E','Antes da sentença irrecorrível, extingue a punibilidade; depois, reduz a pena pela metade (art. 312, §3º).',6],
  // ---------- Leis penais especiais ----------
  [LPE,'Hediondos — apelação','Condenado por crime hediondo não pode apelar em liberdade.','E','O juiz decide fundamentadamente se o réu pode apelar em liberdade (Lei 8.072, art. 2º, §3º).',6],
  [LPE,'Tortura — omissão','Quem se omite diante da tortura, tendo o dever de evitá-la, recebe a mesma pena de quem a pratica.','E','A omissão tem pena menor: detenção de 1 a 4 anos (art. 1º, §2º).',6],
  [LPE,'Tortura — extraterritorialidade','A Lei de Tortura aplica-se ao crime fora do Brasil se a vítima for brasileira ou o agente estiver em local sob jurisdição brasileira.','C','Literal do art. 2º da Lei 9.455/1997.',0],
  [LPE,'Racismo — perda do cargo','A perda do cargo é efeito automático da condenação do servidor por crime de racismo.','E','Exige declaração motivada na sentença (Lei 7.716, arts. 16 e 18).',4],
  [LPE,'Drogas — cultivo para consumo','Plantar para consumo pessoal pequena quantidade de planta entorpecente sujeita à pena de detenção.','E','Aplicam-se as medidas do art. 28 (advertência, serviços, curso), sem pena de prisão.',6],
  [LPE,'Organização criminosa — colaboração','A colaboração premiada pode ocorrer em qualquer fase da persecução penal, como meio de obtenção de prova.','C','Lei 12.850/2013, arts. 3º-A e 4º.',0],
  [LPE,'Desarmamento — agente disfarçado','Vender arma a policial disfarçado configura comércio ilegal se houver elementos de conduta criminosa preexistente.','C','Estatuto do Desarmamento, art. 17, §2º (Pacote Anticrime).',0],
  [LPE,'Desarmamento — adulteração','Trocar o cano de arma registrada para fraudar o confronto balístico equipara a conduta à de arma de uso restrito.','C','Art. 16, §1º: modificar características da arma para dificultar a perícia.',0],
  [LPE,'Lei 9.099 — termo circunstanciado','Lavrado o termo circunstanciado e assumido o compromisso de comparecer, o autor não será preso em flagrante, mas pode ter de pagar fiança.','E','Com o compromisso, não se impõe flagrante NEM se exige fiança (art. 69, parágrafo único).',6],
  [LPE,'CTB — socorro','O condutor que presta socorro imediato à vítima não será preso em flagrante nem terá fiança exigida, embora possa responder pelo crime.','C','CTB, art. 301.',0],
  [LPE,'Idoso — apropriação de rendimentos','Apropriar-se de pensão de pessoa idosa, dando-lhe outro destino, é crime de ação pública incondicionada punido com reclusão.','C','Estatuto da Pessoa Idosa, arts. 95 e 102.',0],
  // ---------- Processo Penal ----------
  [PP,'Inquérito — indiciamento','O MP pode requisitar ao delegado o indiciamento de investigado, e a autoridade deve cumprir.','E','O indiciamento é ato privativo do delegado, fundamentado (Lei 12.830, art. 2º, §6º).',5],
  [PP,'Inquérito — arquivamento','Concluído o inquérito sem elementos suficientes, o delegado relata o que apurou, mas não pode mandar arquivar os autos.','C','O delegado nunca arquiva o IP (CPP, art. 17).',0],
  [PP,'Inquérito — ação condicionada','Em crime de ação pública condicionada, o inquérito só pode ser instaurado depois da representação do ofendido.','C','CPP, art. 5º, §4º. "Só" aqui reproduz a lei.',0],
  [PP,'Prisão — conversão de ofício','Na audiência de custódia, o juiz pode converter de ofício o flagrante em preventiva, desde que fundamente.','E','Após o Pacote Anticrime, a preventiva depende de requerimento ou representação (CPP, art. 311; STF e STJ).',5],
  [PP,'Prisão — relaxamento e preventiva','Relaxada a prisão ilegal, nada impede, por si só, que se decrete a preventiva com base em elementos autônomos e a pedido do MP.','C','"Não impede, por si só" + requisitos legais: padrão de item certo.',0],
  [PP,'Flagrante — crime permanente','Nos crimes permanentes, o flagrante dura enquanto não cessar a permanência.','C','CPP, art. 303.',0],
  [PP,'Auto de flagrante — assinaturas','Recusando-se o preso a assinar, o auto será assinado por duas testemunhas que tenham presenciado apenas a apresentação do preso, mesmo sem ouvir a leitura.','E','As testemunhas devem ter ouvido a leitura do auto na presença do preso (CPP, art. 304, §3º).',6],
  [PP,'Tratados e CPP','O CPP prevalece sobre tratados internacionais quando o ato é praticado no Brasil.','E','O CPP ressalva expressamente os tratados (art. 1º, I).',6],
  [PP,'Busca — comunicação dos motivos','Na busca de dispositivos eletrônicos, é vedado informar ao morador os motivos da diligência.','E','O executor deve mostrar e ler o mandado e intimar o morador (CPP, art. 245).',6],
  // ---------- Legislação PM (Lei 14.751/2023) ----------
  [L,'Lei 14.751 — princípios x diretrizes','Na Lei 14.751/2023, o uso racional da força e o uso progressivo dos meios aparecem como diretrizes, e não como princípios básicos.','C','A lei separa os princípios (art. 3º) das diretrizes (art. 4º). Reveja as duas listas.',0],
  [L,'Lei 14.751 — comando','As polícias militares são comandadas por oficial da ativa do último posto do Quadro de Oficiais de Estado-Maior.','C','Regra da Lei Orgânica Nacional para escolha do comandante-geral.',0],
  [L,'Lei 14.751 — atribuições','Compete à polícia militar fiscalizar a segurança contra incêndio e pânico em eventos e locais de concentração de público.','E','Essa é atribuição típica dos corpos de bombeiros militares. A banca troca PM e CBM.',5],
  [L,'Lei 14.751 — SIGMA','O SIGMA cadastra apenas as armas institucionais, e não as armas particulares dos militares.','E','O SIGMA também registra as armas particulares dos militares. "Apenas" é a peça trocada.',4],
  [L,'Mandato eletivo','O militar com menos de 10 anos de serviço que se candidata é agregado ao quadro até o fim do pleito.','E','Com menos de 10 anos, deve afastar-se da atividade (CF, art. 14, §8º, I). Com mais de 10, é agregado.',6]
  ];
  var out=[];
  raw.forEach(function(r,i){
    var n=('00'+(i+1)).slice(-3);
    out.push({id:'cb26_'+n,m:r[0],a:r[1],n:'medio',e:r[2],g:r[3]==='C'?'CERTO':'ERRADO',
      c:(r[3]==='C'?'CERTO. ':'ERRADO. ')+r[4]+' Truque: '+T[r[5]]+'.',p:r[5]?T[r[5]]:'',f:r[1],d:'Padrão Cebraspe 2026 — '+T[r[5]],
      ce:r[0]===P?'interpretação':'conteúdo',tq:r[5],src:'Padrão Cebraspe 2026 (item autoral)'});
  });
  window.PMAL_CB26=out;
  try{if(typeof QQ!=='undefined'&&Array.isArray(QQ)&&!QQ.some(function(q){return q.id==='cb26_001';}))out.forEach(function(q){QQ.push(q);});}catch(e){}

  // Flashcards: pares que a banca troca.
  var pares=[
    ['Desconcentração × descentralização','Desconcentração: dentro da MESMA pessoa jurídica (cria órgãos). Descentralização: para OUTRA pessoa (entidades ou particulares).'],
    ['Outorga × delegação','Outorga: por lei, transfere titularidade + execução. Delegação: por contrato ou ato, só a execução.'],
    ['Estado de defesa × estado de sítio','Defesa: locais restritos, ordem pública ou calamidade; decreta e depois o Congresso aprecia. Sítio: comoção grave nacional ou guerra; autorização PRÉVIA do Congresso.'],
    ['DNS × DHCP','DNS traduz nomes em IP. DHCP atribui IP automaticamente.'],
    ['Worm × vírus','Worm se espalha sozinho pela rede. Vírus precisa de arquivo hospedeiro.'],
    ['Spear phishing × phishing comum','Spear: direcionado, personalizado. Comum: em massa, indiscriminado.'],
    ['Crime cibernético próprio × impróprio','Próprio: o alvo é o sistema ou o dado. Impróprio: o computador é só o meio para crime comum.'],
    ['Direitos humanos × fundamentais','Humanos: plano internacional (tratados). Fundamentais: positivados na Constituição.'],
    ['Polícia civil × militar (art. 144)','PC: polícia judiciária e apuração, EXCETO militares. PM: polícia ostensiva e preservação da ordem pública.'],
    ['Lesão grave × gravíssima','Grave: debilidade permanente, perigo de vida, mais de 30 dias. Gravíssima: perda ou inutilização, incapacidade permanente, deformidade.'],
    ['Peculato culposo: reparar antes × depois','Antes da sentença irrecorrível: extingue a punibilidade. Depois: reduz a pena pela metade.'],
    ['Culpa exclusiva × concorrente da vítima','Exclusiva: afasta a responsabilidade do Estado. Concorrente: só atenua.'],
    ['Empresa pública × sociedade de economia mista','Empresa pública: 100% capital público, qualquer forma societária. SEM: maioria pública com voto, sempre S.A.'],
    ['Função de confiança × cargo em comissão','Função de confiança: só servidor efetivo. Cargo em comissão: admite gente de fora, com percentual mínimo de efetivos.'],
    ['Mandado de segurança × habeas data','MS: direito líquido e certo, inclusive certidão negada. HD: informação pessoal em banco de dados.'],
    ['Inexigibilidade × dispensa','Inexigível: competição inviável. Dispensa: competição possível, mas a lei permite não licitar.'],
    ['Tortura: quem pratica × quem se omite','Quem pratica: reclusão de 2 a 8 anos. Quem se omite tendo o dever de evitar: detenção de 1 a 4 anos.'],
    ['Negação × contrapositiva do condicional','Negação de P→Q: P e não Q. Equivalente (contrapositiva): ~Q→~P. Também ≡ ~P ou Q.'],
    ['Delegado × MP × juiz no inquérito','Delegado: instaura, indicia, relata; nunca arquiva. MP: requisita diligências, não o indiciamento. Juiz: não decreta preventiva de ofício.'],
    ['Senado × Câmara','Senado: sistema majoritário. Câmara: proporcional.']
  ];
  window.PMAL_CARDS=window.PMAL_CARDS||[];
  if(!window.PMAL_CARDS.some(function(c){return c.k==='par';}))
    pares.forEach(function(p,i){window.PMAL_CARDS.push({id:'par#'+(i+1),k:'par',f:p[0]+': qual é a diferença?',b:p[1]});});

  // Tarefa diária: 12 itens anti-pegadinha (novos primeiro, depois os errados).
  var KEY='pmal26_anti';
  function today(){return typeof localDateKey==='function'?localDateKey(new Date()):new Date().toISOString().slice(0,10);}
  function st(){try{return JSON.parse(localStorage.getItem(KEY)||'{}')||{};}catch(e){return {};}}
  function save(o){try{localStorage.setItem(KEY,JSON.stringify(o));}catch(e){}}
  function pick(n){
    var seen={},last={};(window.S&&S.ha||[]).forEach(function(a){seen[a.id]=(seen[a.id]||0)+1;last[a.id]=a;});
    var pool=out.filter(function(q){return typeof questionUsable!=='function'||questionUsable(q);});
    var fresh=pool.filter(function(q){return !seen[q.id];}),wrong=pool.filter(function(q){return last[q.id]&&!last[q.id].ok;});
    var shuffle=function(a){return a.map(function(x){return [Math.random(),x];}).sort(function(x,y){return x[0]-y[0];}).map(function(x){return x[1];});};
    var sel=shuffle(wrong).slice(0,4);
    shuffle(fresh).forEach(function(q){if(sel.length<n&&sel.indexOf(q)<0)sel.push(q);});
    shuffle(pool).forEach(function(q){if(sel.length<n&&sel.indexOf(q)<0)sel.push(q);});
    return sel;
  }
  window.antiTaskInfo=function(){
    var d=st(),done=d.day===today()&&d.done;
    var seen={};(window.S&&S.ha||[]).forEach(function(a){seen[a.id]=1;});
    var left=out.filter(function(q){return !seen[q.id];}).length;
    return {title:'Anti-pegadinha Cebraspe',subtitle:'12 itens no padrão das provas de 2026 · '+left+' inéditos',minutes:12,done:!!done};
  };
  window.startAnti=function(){
    var qs=pick(12);if(!qs.length)return;
    S.reviewActive=null;S._adaptiveContext=null;S._antiCtx=1;S.mode='review';S.sim=false;S.sq=qs;S.ci=0;S.sa=[];S.round=(S.round||0)+1;
    if(typeof sv==='function')sv('quiz');if(typeof renderQ==='function')renderQ();
  };
  function hook(){
    var baseRes=window.showRes;
    if(typeof baseRes==='function'&&!baseRes.__anti){
      var w=function(){var on=S._antiCtx;S._antiCtx=null;var r=baseRes.apply(this,arguments);if(on&&(S.sa||[]).length){save({day:today(),done:true});}return r;};
      w.__anti=1;showRes=window.showRes=w;
    }
    var baseFB=window.showFB;
    if(typeof baseFB==='function'&&!baseFB.__anti){
      var f=function(q){var r=baseFB.apply(this,arguments);try{
        var el=document.getElementById('fb-truque');
        if(q&&q.tq!==undefined&&window.PMAL_TRUQUES){
          if(!el){var a=document.getElementById('fb-gb');if(a){el=document.createElement('div');el.id='fb-truque';el.style.cssText='margin:8px 0;padding:8px 10px;border-radius:8px;background:rgba(194,176,122,.15);font-size:14px';(a.closest('.card')||a.parentNode).appendChild(el);}}
          if(el){el.style.display='';el.textContent='🎯 Truque da banca: '+PMAL_TRUQUES[q.tq];}
        }else if(el)el.style.display='none';
      }catch(e){}return r;};
      f.__anti=1;showFB=window.showFB=f;
    }
  }
  if(typeof window.addEventListener==='function')window.addEventListener('load',hook);
})();
