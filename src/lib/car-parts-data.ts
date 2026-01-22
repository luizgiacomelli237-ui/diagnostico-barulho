import type { CarPart } from "./types"

// Base de dados com informações sobre peças automotivas e seus sons característicos
export const carParts: CarPart[] = [
  {
    id: "alternador",
    name: "Alternador",
    icon: "🔌",
    description: "O alternador com problema produz um chiado ou zumbido agudo, especialmente ao acelerar. Pode causar falha na bateria e luzes fracas.",
    soundCharacteristics: "Chiado ou zumbido agudo e contínuo, aumenta com a rotação do motor.",
    recommendation: "Verifique o alternador e a correia. Alternador ruim pode deixar você sem bateria.",
    audioUrl: "/sounds/alternador.mp3"
  },
  {
    id: "bateria",
    name: "Bateria",
    icon: "🔋",
    description: "Bateria fraca causa dificuldade para dar partida, com som de motor girando devagar. Pode haver cliques ao tentar ligar.",
    soundCharacteristics: "Motor gira lentamente ao dar partida, ou apenas cliques repetidos.",
    recommendation: "Teste a bateria. Se estiver fraca ou velha, substitua para evitar ficar na mão.",
    audioUrl: "/sounds/bateria.mp3"
  },
  {
    id: "embreagem",
    name: "Embreagem",
    icon: "🔄",
    description: "Embreagem com problemas pode produzir chiados ao pisar no pedal, dificuldade para engatar marchas ou um cheiro de queimado. Pode haver trepidação ao sair com o carro.",
    soundCharacteristics: "Chiado ao pisar no pedal, ruído ao engatar marchas, ou silêncio seguido de patinação (motor acelera mas carro não).",
    recommendation: "Embreagem desgastada precisa ser trocada. Evite dirigir em subidas íngremes até resolver o problema.",
    audioUrl: "/sounds/embreagem.mp3"
  },
  {
    id: "bomba-gasolina",
    name: "Bomba de Gasolina",
    icon: "⛽",
    description: "Bomba de combustível ruim produz um zumbido alto vindo do tanque. O carro pode falhar ou morrer em movimento.",
    soundCharacteristics: "Zumbido alto e contínuo vindo da parte traseira do veículo (tanque).",
    recommendation: "Bomba defeituosa pode deixar o carro sem combustível. Procure um mecânico urgentemente.",
    audioUrl: "/sounds/bomba-gasolina.mp3"
  },
  {
    id: "conversor-torque",
    name: "Conversor de Torque",
    icon: "⚙️",
    description: "Conversor de torque com problema causa ruídos metálicos ou rangidos ao acelerar, especialmente em câmbios automáticos.",
    soundCharacteristics: "Rangido ou ruído metálico ao acelerar, pode haver trepidação.",
    recommendation: "Problema sério em câmbio automático. Leve a uma oficina especializada imediatamente.",
    audioUrl: "/sounds/conversor-torque.mp3"
  },
  {
    id: "turbo",
    name: "Turbo",
    icon: "💨",
    description: "Turbo danificado produz assobio agudo ou ruído metálico. Pode haver perda de potência e fumaça azul no escapamento.",
    soundCharacteristics: "Assobio agudo ao acelerar, ou ruído metálico de raspagem.",
    recommendation: "Turbo danificado é caro para consertar. Evite acelerar forte até verificar.",
    audioUrl: "/sounds/turbo.mp3"
  },
  {
    id: "motor-arranque",
    name: "Motor de Arranque",
    icon: "🔑",
    description: "Motor de arranque ruim produz cliques ao girar a chave, ou um som de engrenagem raspando. O motor pode não girar.",
    soundCharacteristics: "Cliques repetidos ou som de engrenagem raspando ao dar partida.",
    recommendation: "Motor de arranque defeituoso impede a partida. Substitua o quanto antes.",
    audioUrl: "/sounds/motor-arranque.mp3"
  },
  {
    id: "amortecedor",
    name: "Amortecedor",
    icon: "🔧",
    description: "O barulho de amortecedor ruim geralmente aparece ao passar por lombadas, buracos ou em estradas irregulares. Você pode ouvir batidas secas ou metálicas vindas das rodas.",
    soundCharacteristics: "Som de batida seca, metálica, especialmente em terrenos irregulares. Pode parecer algo solto batendo.",
    recommendation: "Verifique os amortecedores com um mecânico. Amortecedores ruins afetam a estabilidade e segurança do veículo.",
    audioUrl: "/sounds/amortecedor.mp3"
  },
  {
    id: "braco-controle",
    name: "Braço de Controle",
    icon: "🦾",
    description: "Braço de controle desgastado causa estalos ao virar ou passar por irregularidades. Pode afetar o alinhamento.",
    soundCharacteristics: "Estalos ou batidas ao virar o volante ou passar por buracos.",
    recommendation: "Braço de controle comprometido afeta a direção. Verifique urgentemente.",
    audioUrl: "/sounds/braco-controle.mp3"
  },
  {
    id: "diferencial",
    name: "Diferencial",
    icon: "⚙️",
    description: "Diferencial com problema produz ronco ou zumbido, especialmente em curvas. Pode haver vazamento de óleo.",
    soundCharacteristics: "Ronco ou zumbido que aumenta em curvas, especialmente fechadas.",
    recommendation: "Diferencial danificado pode travar as rodas. Procure um mecânico especializado.",
    audioUrl: "/sounds/diferencial.mp3"
  },
  {
    id: "eixo-transmissao",
    name: "Eixo de Transmissão",
    icon: "🔗",
    description: "Eixo de transmissão com problema causa vibrações e ruídos metálicos ao acelerar ou em alta velocidade.",
    soundCharacteristics: "Vibração e ruído metálico, especialmente ao acelerar ou em velocidade constante.",
    recommendation: "Eixo danificado pode quebrar e causar acidente. Verifique imediatamente.",
    audioUrl: "/sounds/eixo-transmissao.mp3"
  },
  {
    id: "rotula",
    name: "Rótula",
    icon: "⚫",
    description: "Rótula desgastada produz estalos ao virar o volante ou passar por irregularidades. Afeta a direção do veículo.",
    soundCharacteristics: "Estalos secos ao virar o volante, especialmente em baixa velocidade.",
    recommendation: "Rótula comprometida é perigosa. Pode causar perda de controle do veículo.",
    audioUrl: "/sounds/rotula.mp3"
  },
  {
    id: "valvula-temperatura",
    name: "Válvula de Temperatura",
    icon: "🌡️",
    description: "Válvula termostática com problema causa superaquecimento ou motor frio demais. Pode haver vazamento de líquido de arrefecimento.",
    soundCharacteristics: "Pode não ter som específico, mas o motor esquenta demais ou não atinge temperatura ideal.",
    recommendation: "Motor superaquecido pode fundir. Verifique o sistema de arrefecimento urgentemente.",
    audioUrl: "/sounds/valvula-temperatura.mp3"
  },
  {
    id: "braco-cremalheira",
    name: "Braço de Cremalheira",
    icon: "🔧",
    description: "Braço de cremalheira desgastado causa folga na direção e ruídos ao virar o volante.",
    soundCharacteristics: "Batidas ou estalos ao virar o volante, folga excessiva.",
    recommendation: "Direção com folga é perigosa. Verifique o sistema de direção completo.",
    audioUrl: "/sounds/braco-cremalheira.mp3"
  },
  {
    id: "estabilizadores",
    name: "Estabilizadores",
    icon: "⚖️",
    description: "Barra estabilizadora com problema causa estalos em curvas e ao passar por irregularidades. Afeta a estabilidade.",
    soundCharacteristics: "Estalos ou batidas em curvas, especialmente as mais fechadas.",
    recommendation: "Estabilizador comprometido reduz a segurança em curvas. Verifique as buchas e bielas.",
    audioUrl: "/sounds/estabilizadores.mp3"
  },
  {
    id: "juntas-homocineticas",
    name: "Juntas Homocinéticas",
    icon: "🔄",
    description: "Juntas homocinéticas (CV joints) danificadas produzem estalos ao virar, especialmente em curvas fechadas com aceleração.",
    soundCharacteristics: "Estalos ritmados ao virar o volante em curvas, aumentam com aceleração.",
    recommendation: "Junta homocinética quebrada pode travar a roda. Troque urgentemente.",
    audioUrl: "/sounds/juntas-homocineticas.mp3"
  },
  {
    id: "rotula-falta-graxa",
    name: "Rótula por Falta de Engraxamento",
    icon: "💧",
    description: "Rótula sem graxa produz rangidos e estalos ao virar. O desgaste acelera rapidamente sem lubrificação.",
    soundCharacteristics: "Rangido seco ao virar o volante, pode haver estalos.",
    recommendation: "Engraxe as rótulas regularmente. Sem graxa, o desgaste é rápido e perigoso.",
    audioUrl: "/sounds/rotula-falta-graxa.mp3"
  },
  {
    id: "terminais",
    name: "Terminais de Direção",
    icon: "🔗",
    description: "Terminais de direção gastos causam folga no volante e ruídos ao virar. Afetam o alinhamento.",
    soundCharacteristics: "Batidas ou estalos ao virar, folga no volante.",
    recommendation: "Terminais gastos comprometem a direção. Substitua para manter a segurança.",
    audioUrl: "/sounds/terminais.mp3"
  },
  {
    id: "correia-alternador",
    name: "Correia do Alternador",
    icon: "🔗",
    description: "Correia do alternador desgastada ou frouxa produz chiados agudos, especialmente ao ligar o carro ou acelerar.",
    soundCharacteristics: "Chiado agudo e contínuo, como um apito. Mais intenso ao acelerar.",
    recommendation: "Troque a correia o quanto antes. Uma correia rompida pode deixar você na mão.",
    audioUrl: "/sounds/correia-alternador.mp3"
  },
  {
    id: "rolamento-alternador",
    name: "Rolamento do Alternador",
    icon: "⚫",
    description: "Rolamento do alternador ruim produz chiado ou rangido contínuo vindo do motor.",
    soundCharacteristics: "Chiado ou rangido metálico contínuo, aumenta com a rotação.",
    recommendation: "Rolamento danificado pode travar o alternador. Substitua logo.",
    audioUrl: "/sounds/rolamento-alternador.mp3"
  },
  {
    id: "pistao",
    name: "Pistão",
    icon: "⚙️",
    description: "Pistão com problema causa batidas metálicas ritmadas no motor, especialmente ao acelerar.",
    soundCharacteristics: "Batidas metálicas ritmadas, aumentam com a aceleração.",
    recommendation: "Problema grave no motor. Desligue e chame guincho para evitar danos maiores.",
    audioUrl: "/sounds/pistao.mp3"
  },
  {
    id: "bucha-borracha-aberta",
    name: "Bucha de Borracha Tipo Aberto",
    icon: "⚫",
    description: "Bucha de borracha desgastada causa estalos e folga na suspensão ou direção.",
    soundCharacteristics: "Estalos ao passar por irregularidades ou virar o volante.",
    recommendation: "Buchas gastas afetam estabilidade e direção. Substitua o conjunto.",
    audioUrl: "/sounds/bucha-borracha-aberta.mp3"
  },
  {
    id: "goma-superior-amortecedor",
    name: "Goma Superior do Amortecedor",
    icon: "🔧",
    description: "Goma (coxim) superior do amortecedor desgastada causa batidas ao passar por irregularidades.",
    soundCharacteristics: "Batidas secas vindas da parte superior da suspensão.",
    recommendation: "Coxim danificado afeta o conforto e pode danificar o amortecedor. Substitua.",
    audioUrl: "/sounds/goma-superior-amortecedor.mp3"
  },
  {
    id: "cojinete-principal-motor",
    name: "Rolamento Principal do Motor",
    icon: "⚙️",
    description: "Rolamento (cojinete) principal do motor com problema causa batidas graves e ritmadas.",
    soundCharacteristics: "Batidas graves e metálicas, ritmadas com a rotação do motor.",
    recommendation: "Problema gravíssimo. Desligue o motor imediatamente e chame guincho.",
    audioUrl: "/sounds/cojinete-principal-motor.mp3"
  },
  {
    id: "direcao-hidraulica",
    name: "Direção Hidráulica",
    icon: "🔄",
    description: "Direção hidráulica com problema produz gemidos ao virar o volante. Pode haver vazamento de fluido.",
    soundCharacteristics: "Gemido ou chiado ao virar o volante, especialmente com carro parado.",
    recommendation: "Verifique o nível do fluido e a bomba. Direção pesada é perigosa.",
    audioUrl: "/sounds/direcao-hidraulica.mp3"
  },
  {
    id: "protetor-termico-motor",
    name: "Protetor Térmico do Motor",
    icon: "🛡️",
    description: "Protetor térmico solto ou danificado produz ruídos de chapa batendo, especialmente em aceleração.",
    soundCharacteristics: "Som de chapa ou metal fino batendo, aumenta com vibração do motor.",
    recommendation: "Embora não seja crítico, o barulho é incômodo. Fixe ou substitua o protetor.",
    audioUrl: "/sounds/protetor-termico-motor.mp3"
  },
  {
    id: "suporte-motor",
    name: "Suporte de Motor",
    icon: "🔧",
    description: "Suporte (coxim) de motor danificado causa vibrações excessivas e batidas ao acelerar ou frear.",
    soundCharacteristics: "Batidas ao acelerar ou frear, vibrações excessivas no volante e câmbio.",
    recommendation: "Coxim danificado pode causar danos a outros componentes. Substitua logo.",
    audioUrl: "/sounds/suporte-motor.mp3"
  },
  {
    id: "eixo-dianteiro",
    name: "Eixo Dianteiro",
    icon: "🔗",
    description: "Eixo dianteiro com problema causa vibrações e ruídos ao acelerar ou virar.",
    soundCharacteristics: "Vibrações e ruídos metálicos ao acelerar ou em curvas.",
    recommendation: "Eixo danificado pode quebrar. Verifique imediatamente com um mecânico.",
    audioUrl: "/sounds/eixo-dianteiro.mp3"
  },
  {
    id: "bielas",
    name: "Bielas",
    icon: "⚙️",
    description: "Bielas com problema causam batidas metálicas graves e ritmadas no motor.",
    soundCharacteristics: "Batidas metálicas graves, ritmadas e aumentam com aceleração.",
    recommendation: "Problema gravíssimo. Desligue o motor e chame guincho imediatamente.",
    audioUrl: "/sounds/bielas.mp3"
  },
  {
    id: "palhetas-limpador",
    name: "Palhetas do Limpador de Para-brisa",
    icon: "🌧️",
    description: "Palhetas gastas produzem rangidos e chiados ao limpar o para-brisa.",
    soundCharacteristics: "Rangido ou chiado ao passar pelo vidro, pode pular.",
    recommendation: "Substitua as palhetas regularmente para manter boa visibilidade.",
    audioUrl: "/sounds/palhetas-limpador.mp3"
  },
  {
    id: "corrente-distribuicao",
    name: "Corrente de Distribuição Fora de Tempo",
    icon: "⛓️",
    description: "Corrente de distribuição esticada ou fora de tempo causa ruídos metálicos e falhas no motor.",
    soundCharacteristics: "Ruído metálico de corrente batendo, motor pode falhar ou não pegar.",
    recommendation: "Corrente fora de tempo pode causar danos graves ao motor. Verifique urgentemente.",
    audioUrl: "/sounds/corrente-distribuicao.mp3"
  },
  {
    id: "baixo-nivel-oleo",
    name: "Baixo Nível de Óleo no Motor",
    icon: "🛢️",
    description: "Nível baixo de óleo causa ruídos metálicos e pode acender luz de advertência no painel.",
    soundCharacteristics: "Ruídos metálicos, batidas, motor pode 'bater' ou fazer barulho de chocalho.",
    recommendation: "CRÍTICO! Desligue o motor imediatamente. Falta de óleo pode fundir o motor.",
    audioUrl: "/sounds/baixo-nivel-oleo.mp3"
  },
  {
    id: "polia-virabrequim",
    name: "Polia do Virabrequim",
    icon: "⚙️",
    description: "Polia do virabrequim danificada causa vibrações e ruídos na parte frontal do motor.",
    soundCharacteristics: "Vibrações e ruídos metálicos vindos da frente do motor.",
    recommendation: "Polia danificada pode soltar e causar danos graves. Verifique imediatamente.",
    audioUrl: "/sounds/polia-virabrequim.mp3"
  },
  {
    id: "compressor-ar",
    name: "Compressor de Ar Condicionado",
    icon: "❄️",
    description: "Compressor de ar condicionado ruim produz ruídos metálicos ou chiados ao ligar o ar.",
    soundCharacteristics: "Ruído metálico, chiado ou batida ao ligar o ar condicionado.",
    recommendation: "Compressor danificado pode travar. Evite usar o ar até consertar.",
    audioUrl: "/sounds/compressor-ar.mp3"
  },
  {
    id: "bomba-direcao-hidraulica",
    name: "Bomba de Direção Hidráulica",
    icon: "🔄",
    description: "Bomba de direção hidráulica com problema produz gemidos e chiados ao virar o volante.",
    soundCharacteristics: "Gemido ou chiado ao virar, direção pode ficar pesada.",
    recommendation: "Verifique o fluido e a bomba. Direção pesada compromete a segurança.",
    audioUrl: "/sounds/bomba-direcao-hidraulica.mp3"
  },
  {
    id: "escape-roto",
    name: "Escape Roto",
    icon: "💨",
    description: "Escapamento furado ou solto produz um som muito alto e grave do motor.",
    soundCharacteristics: "Ronco muito alto e grave, especialmente ao acelerar. Som 'estourado'.",
    recommendation: "Além do barulho, escapamento furado libera gases tóxicos. Conserte logo.",
    audioUrl: "/sounds/escape-roto.mp3"
  },
  {
    id: "tensor-correia",
    name: "Tensor de Correia",
    icon: "🔧",
    description: "Tensor de correia com problema causa chiados e pode fazer a correia sair do lugar.",
    soundCharacteristics: "Chiado intermitente, correia pode pular ou sair.",
    recommendation: "Tensor danificado pode causar rompimento da correia. Substitua logo.",
    audioUrl: "/sounds/tensor-correia.mp3"
  },
  {
    id: "disco-freio",
    name: "Disco de Freio",
    icon: "🛑",
    description: "Disco de freio empenado ou desgastado causa vibrações e ruídos ao frear.",
    soundCharacteristics: "Vibração no pedal e volante ao frear, pode haver rangido.",
    recommendation: "Discos danificados comprometem a frenagem. Verifique urgentemente.",
    audioUrl: "/sounds/disco-freio.mp3"
  },
  {
    id: "suporte-amortecedor",
    name: "Suporte de Amortecedor",
    icon: "🔧",
    description: "Suporte (batente) de amortecedor danificado causa batidas ao passar por irregularidades.",
    soundCharacteristics: "Batidas secas vindas da suspensão ao passar por buracos.",
    recommendation: "Suporte danificado afeta o amortecedor. Substitua para evitar danos maiores.",
    audioUrl: "/sounds/suporte-amortecedor.mp3"
  },
  {
    id: "rolamento-massa",
    name: "Rolamento de Massa",
    icon: "⚫",
    description: "Rolamento de roda (massa) ruim produz ronco ou zumbido contínuo que aumenta com a velocidade.",
    soundCharacteristics: "Ronco ou zumbido contínuo, como um avião. Aumenta com a velocidade.",
    recommendation: "Rolamento danificado pode travar a roda. Procure um mecânico urgentemente.",
    audioUrl: "/sounds/rolamento-massa.mp3"
  },
  {
    id: "cruzeta",
    name: "Cruzeta",
    icon: "✖️",
    description: "Cruzeta do cardan desgastada causa batidas e vibrações ao acelerar.",
    soundCharacteristics: "Batidas ao acelerar ou desacelerar, vibrações.",
    recommendation: "Cruzeta danificada pode quebrar o cardan. Substitua urgentemente.",
    audioUrl: "/sounds/cruzeta.mp3"
  },
  {
    id: "cremalheira-direcao",
    name: "Cremalheira de Direção",
    icon: "🔧",
    description: "Cremalheira de direção com problema causa ruídos ao virar e folga no volante.",
    soundCharacteristics: "Batidas ou rangidos ao virar o volante, folga excessiva.",
    recommendation: "Cremalheira danificada compromete a direção. Verifique imediatamente.",
    audioUrl: "/sounds/cremalheira-direcao.mp3"
  },
  {
    id: "bucha-batente-suspensao",
    name: "Bucha de Batente de Suspensão",
    icon: "⚫",
    description: "Bucha de batente desgastada causa batidas e estalos na suspensão.",
    soundCharacteristics: "Batidas e estalos ao passar por irregularidades.",
    recommendation: "Bucha danificada afeta o conforto e pode danificar outros componentes.",
    audioUrl: "/sounds/bucha-batente-suspensao.mp3"
  },
  {
    id: "placa-mola",
    name: "Placa de Mola",
    icon: "🔧",
    description: "Placa de mola (feixe de molas) com problema causa rangidos e batidas na suspensão traseira.",
    soundCharacteristics: "Rangidos metálicos e batidas na parte traseira ao passar por irregularidades.",
    recommendation: "Molas danificadas afetam a capacidade de carga. Verifique e lubrifique.",
    audioUrl: "/sounds/placa-mola.mp3"
  },
  {
    id: "cojinetes-biela",
    name: "Rolamentos de Biela",
    icon: "⚙️",
    description: "Rolamentos de biela gastos causam batidas metálicas graves no motor.",
    soundCharacteristics: "Batidas metálicas graves e ritmadas, aumentam com aceleração.",
    recommendation: "Problema gravíssimo. Desligue o motor e chame guincho imediatamente.",
    audioUrl: "/sounds/cojinetes-biela.mp3"
  },
  {
    id: "platô-embreagem",
    name: "Platô de Pressão da Embreagem",
    icon: "🔄",
    description: "Platô de embreagem com problema causa trepidação ao soltar o pedal e dificuldade para engatar marchas.",
    soundCharacteristics: "Trepidação ao soltar a embreagem, pode haver chiados.",
    recommendation: "Platô danificado requer troca do kit de embreagem completo.",
    audioUrl: "/sounds/plato-embreagem.mp3"
  },
  {
    id: "rolamento-piloto-embreagem",
    name: "Rolamento Piloto da Embreagem",
    icon: "⚫",
    description: "Rolamento piloto ruim causa chiados ao pisar na embreagem.",
    soundCharacteristics: "Chiado ao pisar no pedal da embreagem, desaparece ao soltar.",
    recommendation: "Substitua junto com o kit de embreagem para evitar retrabalho.",
    audioUrl: "/sounds/rolamento-piloto-embreagem.mp3"
  },
  {
    id: "rolamento-empuxo",
    name: "Rolamento de Empuxo (Colarinho)",
    icon: "⚫",
    description: "Rolamento de empuxo (colarinho) desgastado causa chiados ao pisar na embreagem.",
    soundCharacteristics: "Chiado ou rangido ao pisar no pedal da embreagem.",
    recommendation: "Troque junto com o kit de embreagem completo.",
    audioUrl: "/sounds/rolamento-empuxo.mp3"
  },
  {
    id: "anel-sincronizador",
    name: "Anel Sincronizador",
    icon: "⚙️",
    description: "Anel sincronizador desgastado causa dificuldade para engatar marchas e rangidos.",
    soundCharacteristics: "Rangido ao engatar marchas, especialmente em frio.",
    recommendation: "Problema no câmbio. Leve a uma oficina especializada em transmissão.",
    audioUrl: "/sounds/anel-sincronizador.mp3"
  },
  {
    id: "rolamentos-principais-cambio",
    name: "Rolamentos Principais do Câmbio",
    icon: "⚫",
    description: "Rolamentos principais do câmbio gastos causam ronco ou zumbido contínuo.",
    soundCharacteristics: "Ronco ou zumbido vindo do câmbio, aumenta com a velocidade.",
    recommendation: "Rolamentos danificados podem travar o câmbio. Verifique urgentemente.",
    audioUrl: "/sounds/rolamentos-principais-cambio.mp3"
  },
  {
    id: "concha-rolamento-eixo",
    name: "Concha do Rolamento do Eixo",
    icon: "⚙️",
    description: "Concha de rolamento do eixo danificada causa ruídos e vibrações.",
    soundCharacteristics: "Ruídos metálicos e vibrações vindas do eixo traseiro.",
    recommendation: "Componente crítico. Verifique o diferencial e eixo traseiro.",
    audioUrl: "/sounds/concha-rolamento-eixo.mp3"
  },
  {
    id: "termostato-eletronico",
    name: "Termostato Eletrônico",
    icon: "🌡️",
    description: "Termostato eletrônico com problema causa superaquecimento ou motor frio demais.",
    soundCharacteristics: "Pode não ter som específico, mas o motor não atinge temperatura ideal.",
    recommendation: "Motor fora da temperatura ideal consome mais e pode danificar. Substitua.",
    audioUrl: "/sounds/termostato-eletronico.mp3"
  },
  {
    id: "bomba-oleo",
    name: "Bomba de Óleo",
    icon: "🛢️",
    description: "Bomba de óleo com problema causa baixa pressão de óleo e ruídos metálicos no motor.",
    soundCharacteristics: "Ruídos metálicos, luz de óleo pode acender no painel.",
    recommendation: "CRÍTICO! Bomba defeituosa pode fundir o motor. Desligue e chame guincho.",
    audioUrl: "/sounds/bomba-oleo.mp3"
  },
  {
    id: "cascabeleo-motor",
    name: "Cascavelamento do Motor",
    icon: "⚙️",
    description: "Cascavelamento (detonação) é um ruído metálico ao acelerar, causado por combustão irregular.",
    soundCharacteristics: "Som metálico de 'chocalho' ao acelerar, especialmente em subidas.",
    recommendation: "Use combustível de qualidade. Detonação pode danificar pistões e válvulas.",
    audioUrl: "/sounds/cascabeleo-motor.mp3"
  },
  {
    id: "valvula-solenoide",
    name: "Válvula Solenoide",
    icon: "🔌",
    description: "Válvula solenoide com problema causa falhas no motor e pode acender luz do motor.",
    soundCharacteristics: "Pode causar falhas ou engasgos no motor, sem som específico.",
    recommendation: "Faça diagnóstico eletrônico para identificar qual solenoide está com problema.",
    audioUrl: "/sounds/valvula-solenoide.mp3"
  },
  {
    id: "bomba-combustivel-alta-pressao",
    name: "Bomba de Combustível de Alta Pressão",
    icon: "⛽",
    description: "Bomba de alta pressão com problema causa falhas no motor e perda de potência.",
    soundCharacteristics: "Motor pode falhar, engasgar ou perder potência. Pode haver chiado.",
    recommendation: "Componente caro. Verifique com scanner antes de trocar.",
    audioUrl: "/sounds/bomba-combustivel-alta-pressao.mp3"
  },
  {
    id: "braco-oscilante",
    name: "Braço Oscilante",
    icon: "🦾",
    description: "Braço oscilante desgastado causa estalos e folga na suspensão traseira.",
    soundCharacteristics: "Estalos ao passar por irregularidades ou acelerar.",
    recommendation: "Braço danificado afeta a estabilidade. Verifique buchas e pivôs.",
    audioUrl: "/sounds/braco-oscilante.mp3"
  },
  {
    id: "rolamento-roda",
    name: "Rolamento de Roda",
    icon: "⚫",
    description: "Rolamento de roda ruim produz um ronco ou zumbido contínuo que aumenta com a velocidade.",
    soundCharacteristics: "Ronco ou zumbido contínuo, como um avião. Aumenta proporcionalmente à velocidade.",
    recommendation: "Rolamento danificado pode travar a roda. Procure um mecânico urgentemente para evitar acidentes.",
    audioUrl: "/sounds/rolamento-roda.mp3"
  },
  {
    id: "bucha-caucho",
    name: "Bucha de Borracha",
    icon: "⚫",
    description: "Bucha de borracha desgastada causa estalos e folga na suspensão ou direção.",
    soundCharacteristics: "Estalos ao passar por irregularidades ou virar o volante.",
    recommendation: "Buchas gastas afetam estabilidade e direção. Substitua o conjunto.",
    audioUrl: "/sounds/bucha-caucho.mp3"
  },
  {
    id: "bomba-assistida",
    name: "Bomba Assistida",
    icon: "🔄",
    description: "Bomba de direção assistida com problema produz gemidos ao virar o volante.",
    soundCharacteristics: "Gemido ou chiado ao virar, direção pode ficar pesada.",
    recommendation: "Verifique o fluido e a bomba. Direção pesada compromete a segurança.",
    audioUrl: "/sounds/bomba-assistida.mp3"
  },
  {
    id: "solenoide-arranque",
    name: "Solenoide de Arranque",
    icon: "🔌",
    description: "Solenoide de arranque com problema produz cliques ao tentar dar partida.",
    soundCharacteristics: "Cliques repetidos ao girar a chave, motor não gira.",
    recommendation: "Solenoide defeituoso impede a partida. Pode ser o solenoide ou bateria fraca.",
    audioUrl: "/sounds/solenoide-arranque.mp3"
  },
  {
    id: "valvula-balancim",
    name: "Válvula e Balancim",
    icon: "⚙️",
    description: "Válvulas ou balancins desregulados causam ruídos metálicos de batida no cabeçote.",
    soundCharacteristics: "Batidas metálicas rápidas vindas do cabeçote, aumentam com rotação.",
    recommendation: "Faça regulagem de válvulas. Folga incorreta pode danificar o motor.",
    audioUrl: "/sounds/valvula-balancim.mp3"
  },
  {
    id: "pastilha-freio",
    name: "Pastilha de Freio",
    icon: "🛑",
    description: "Pastilhas de freio gastas produzem chiados agudos ao frear.",
    soundCharacteristics: "Chiado agudo e contínuo ao pisar no freio.",
    recommendation: "Atenção! Freios são item de segurança. Troque as pastilhas imediatamente.",
    audioUrl: "/sounds/pastilha-freio.mp3"
  },
  {
    id: "rotula-suspensao",
    name: "Rótula de Suspensão",
    icon: "⚫",
    description: "Rótula de suspensão desgastada produz estalos ao virar o volante ou passar por irregularidades.",
    soundCharacteristics: "Estalos secos ao virar o volante, especialmente em baixa velocidade.",
    recommendation: "Rótula comprometida é perigosa. Pode causar perda de controle do veículo.",
    audioUrl: "/sounds/rotula-suspensao.mp3"
  },
  {
    id: "motor-amarrado",
    name: "Motor Amarrado",
    icon: "⚙️",
    description: "Motor 'amarrado' (travado) não gira ao tentar dar partida. Pode ser por falta de óleo ou superaquecimento.",
    soundCharacteristics: "Motor não gira, apenas um clique ao tentar dar partida.",
    recommendation: "CRÍTICO! Motor travado requer retífica completa. Não tente forçar a partida.",
    audioUrl: "/sounds/motor-amarrado.mp3"
  },
  {
    id: "transmissao",
    name: "Transmissão",
    icon: "⚙️",
    description: "Transmissão com problema causa ruídos ao engatar marchas, dificuldade para trocar marchas ou patinação.",
    soundCharacteristics: "Rangidos ao engatar, ronco em movimento, ou marchas pulando.",
    recommendation: "Problema no câmbio requer oficina especializada. Não force as marchas.",
    audioUrl: "/sounds/transmissao.mp3"
  },
  {
    id: "suporte-torcao",
    name: "Suporte de Torção",
    icon: "🔧",
    description: "Suporte de torção danificado causa vibrações e ruídos ao acelerar ou frear.",
    soundCharacteristics: "Batidas e vibrações ao acelerar ou frear bruscamente.",
    recommendation: "Suporte danificado pode causar danos a outros componentes. Substitua.",
    audioUrl: "/sounds/suporte-torcao.mp3"
  },
  {
    id: "suspensao",
    name: "Suspensão",
    icon: "🚗",
    description: "Problemas na suspensão geram estalos, rangidos ou batidas ao virar o volante, passar por lombadas ou em curvas.",
    soundCharacteristics: "Estalos ao virar o volante, rangidos em curvas, batidas ao passar por irregularidades.",
    recommendation: "Suspensão comprometida afeta dirigibilidade e segurança. Agende uma revisão com urgência.",
    audioUrl: "/sounds/suspensao.mp3"
  },
  {
    id: "bucha-barra-estabilizadora",
    name: "Bucha de Barra Estabilizadora",
    icon: "⚫",
    description: "Bucha de barra estabilizadora desgastada causa estalos em curvas.",
    soundCharacteristics: "Estalos ou batidas em curvas, especialmente as mais fechadas.",
    recommendation: "Buchas gastas reduzem a estabilidade em curvas. Substitua.",
    audioUrl: "/sounds/bucha-barra-estabilizadora.mp3"
  },
  {
    id: "escapamento",
    name: "Escapamento",
    icon: "💨",
    description: "Escapamento furado ou solto produz um som muito alto e grave do motor, como se estivesse sem silenciador.",
    soundCharacteristics: "Ronco muito alto e grave, especialmente ao acelerar. Som 'estourado' ou 'de moto'.",
    recommendation: "Além do barulho, escapamento furado libera gases tóxicos. Conserte logo para sua saúde e dos passageiros.",
    audioUrl: "/sounds/escapamento.mp3"
  },
  {
    id: "junta-homocinetica-cv",
    name: "Junta Homocinética (CV Joint)",
    icon: "🔄",
    description: "Juntas homocinéticas danificadas produzem estalos ao virar, especialmente em curvas fechadas com aceleração.",
    soundCharacteristics: "Estalos ritmados ao virar o volante em curvas, aumentam com aceleração.",
    recommendation: "Junta homocinética quebrada pode travar a roda. Troque urgentemente.",
    audioUrl: "/sounds/junta-homocinetica-cv.mp3"
  },
  {
    id: "rolamento-desembreagem",
    name: "Rolamento de Desembreagem",
    icon: "⚫",
    description: "Rolamento de desembreagem desgastado causa chiados ao pisar na embreagem.",
    soundCharacteristics: "Chiado ou rangido ao pisar no pedal da embreagem.",
    recommendation: "Troque junto com o kit de embreagem completo para evitar retrabalho.",
    audioUrl: "/sounds/rolamento-desembreagem.mp3"
  },
  {
    id: "bomba-abs",
    name: "Bomba ABS",
    icon: "🛑",
    description: "Bomba ABS com problema causa ruídos ao frear e pode acender luz de advertência.",
    soundCharacteristics: "Ruído de motor elétrico ao frear, pode haver vibração no pedal.",
    recommendation: "ABS defeituoso compromete a frenagem. Faça diagnóstico eletrônico.",
    audioUrl: "/sounds/bomba-abs.mp3"
  },
  {
    id: "biela-barra-estabilizadora",
    name: "Biela de Barra Estabilizadora",
    icon: "🔗",
    description: "Biela de barra estabilizadora desgastada causa estalos em curvas e ao passar por irregularidades.",
    soundCharacteristics: "Estalos ou batidas em curvas e ao passar por buracos.",
    recommendation: "Biela danificada reduz a estabilidade. Substitua o par (direita e esquerda).",
    audioUrl: "/sounds/biela-barra-estabilizadora.mp3"
  },
  {
    id: "batente-suspensao",
    name: "Batente de Suspensão",
    icon: "🔧",
    description: "Batente de suspensão desgastado causa batidas ao passar por irregularidades grandes.",
    soundCharacteristics: "Batidas secas ao passar por buracos grandes ou lombadas altas.",
    recommendation: "Batente danificado pode danificar o amortecedor. Substitua.",
    audioUrl: "/sounds/batente-suspensao.mp3"
  },
  {
    id: "diferencial-curva",
    name: "Diferencial ao Dar Volta",
    icon: "🔄",
    description: "Diferencial com problema produz ronco ou zumbido especialmente ao fazer curvas.",
    soundCharacteristics: "Ronco ou zumbido que aumenta em curvas, especialmente fechadas.",
    recommendation: "Diferencial danificado pode travar as rodas. Procure um mecânico especializado.",
    audioUrl: "/sounds/diferencial-curva.mp3"
  },
  {
    id: "linha-reta",
    name: "Ruído em Linha Reta",
    icon: "➡️",
    description: "Ruídos contínuos em linha reta podem indicar rolamentos, pneus ou desbalanceamento.",
    soundCharacteristics: "Ronco, zumbido ou vibração contínua ao andar em linha reta.",
    recommendation: "Verifique rolamentos de roda, pneus e faça balanceamento e alinhamento.",
    audioUrl: "/sounds/linha-reta.mp3"
  }
]

// Função auxiliar para buscar peça por ID
export function getCarPartById(id: string): CarPart | undefined {
  return carParts.find(part => part.id === id)
}

// Função auxiliar para buscar peças por nome (busca parcial)
export function searchCarParts(query: string): CarPart[] {
  const lowerQuery = query.toLowerCase()
  return carParts.filter(part => 
    part.name.toLowerCase().includes(lowerQuery) ||
    part.description.toLowerCase().includes(lowerQuery)
  )
}
