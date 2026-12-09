/* =====================================================================
   BOTÃO PT | EN
   O site é escrito em português. Para o inglês, cada frase é trocada pela
   tradução daqui. MUDOU UM TEXTO NO SITE? Atualize a frase em português
   (à esquerda) e a tradução (à direita), senão ela continua em português.
   ===================================================================== */
(function () {
  /* Frases simples: "português": "inglês" */
  const FRASES = {
    /* Menu e capa */
    "Pular para o conteúdo": "Skip to content",
    "Menu principal": "Main menu",
    "Abrir menu": "Open menu",
    "Fechar menu": "Close menu",
    "Sobre": "About",
    "Destaques": "Highlights",
    "Trabalhos": "Work",
    "Serviços": "Services",
    "Números": "Numbers",
    "Contato": "Contact",
    "Falar comigo": "Get in touch",
    "Veja meus trabalhos": "See my work",
    "vídeos entregues": "videos delivered",
    "marcas atendidas": "brands served",
    "Marcas com quem já trabalhei": "Brands I have worked with",

    /* Sobre mim */
    "‹ Quem sou eu": "‹ Who I am",
    "Edição de vídeo": "Video editing",
    "Direção criativa / estética visual": "Creative direction / visual aesthetics",
    "Desenvolvimento de roteiros": "Scriptwriting",
    "Criatividade consistente": "Consistent creativity",
    "Facilidade para comunicar de forma simples": "Knack for communicating simply",
    "Atenção aos detalhes visuais": "Eye for visual detail",
    "Capacidade de criar conexão sem exageros": "Ability to connect without overdoing it",
    "Fixados": "Pinned",
    "Locais salvos": "Saved places",
    "Guias": "Guides",
    "Rotas": "Routes",
    "Visitados": "Visited",
    "PARAGUAI": "PARAGUAY",
    "Rio Paraná": "Paraná River",
    "Minha localização: Guaíra, Paraná, Brasil. Abrir no mapa": "My location: Guaíra, Paraná, Brazil. Open in maps",
    "Ilustração animada de Gislaine posando com look azul xadrez": "Animated illustration of Gislaine posing in a blue gingham outfit",
    "Crachá de UGC Creator da Gislaine Dias, de Guaíra PR, especialidade criatividade, com foto dela e as letras Five Years": "Gislaine Dias' UGC Creator badge, from Guaíra PR, specialty creativity, with her photo and the letters Five Years",

    /* Destaques */
    "Conteúdos de destaque": "Featured content",
    "views no reels": "reel views",
    "+1100 curtidas · +500 salvamentos": "+1100 likes · +500 saves",
    "Vídeo para topo de funil (Ads) - perfumaria": "Top-of-funnel video (Ads) - fragrance",
    "Vídeo orgânico de moda": "Organic fashion video",
    "Tech Canvas para App": "Tech Canvas for an app",

    /* Marcas */
    "Marcas trabalhadas": "Brands",

    /* Nichos */
    "Trabalhos por nicho": "Work by niche",
    "Casa": "Home",
    "Maquiagem": "Makeup",
    "Autocuidado": "Self-care",
    "Perfumaria": "Fragrance",
    "Cabelo": "Hair",
    "Moda e Acessórios": "Fashion & Accessories",
    "Tecnologia explicada como conversa de amiga.": "Tech explained like a chat between friends.",
    "O antes e depois que convence.": "A before and after that convinces.",
    "Textura, cor e acabamento bem de perto.": "Texture, color and finish, up close.",
    "Um momento seu, mostrado de verdade.": "Your own moment, shown for real.",
    "Fragrâncias que dá para imaginar pela tela.": "Scents you can imagine through the screen.",
    "Rotina real, pele real.": "Real routine, real skin.",
    "Do frasco ao resultado nos fios.": "From the bottle to the results on your hair.",
    "Looks e detalhes que dão vontade de usar.": "Looks and details you want to wear.",

    /* Títulos dos vídeos */
    "Site de música personalizada": "Personalized song website",
    "Elevenlabs - Efeito Sonoro": "Elevenlabs - Sound effects",
    "Maquiagem barata na Shopee": "Budget makeup on Shopee",
    "Agência de viagens": "Travel agency",
    "Compras na Shopee": "Shopee haul",
    "Ads para agência de viagens": "Travel agency ad",
    "Plataforma de estudos Medley": "Medley study platform",
    "Elevenlabs - dublagem": "Elevenlabs - dubbing",
    "Rotina de limpeza - Condor": "Cleaning routine - Condor",
    "Cif Limpeza Milagrosa": "Cif miracle cleaning",
    "Coala Home - Ameixa Dourada": "Coala Home - Golden plum",
    "Omo Ciclo rápido": "Omo quick cycle",
    "Mop Autotorção": "Self-wringing mop",
    "Mesa para notebook - Shopee": "Laptop desk - Shopee",
    "Compras para casa": "Home haul",
    "Batom Matte Sace Lady": "Sace Lady matte lipstick",
    "Rímel": "Mascara",
    "Vitaxonn - Vitamina C": "Vitaxonn - Vitamin C",
    "Esfoliante Corporal": "Body scrub",
    "Gummy - Vinagre de Maçã Genesy": "Genesy apple cider vinegar gummies",
    "Topo de funil": "Top of funnel",
    "Apresentação de perfume": "Perfume presentation",
    "Hidratante Cerave": "CeraVe moisturizer",
    "Skintone - antimanchas": "Skintone - dark spot care",
    "Sérum Pantene Bambu": "Pantene bamboo serum",
    "Óculos Saint Germain": "Saint Germain sunglasses",
    "Macacão Use By Me": "Use By Me jumpsuit",

    /* Fotos */
    "Fotos UGC": "UGC photos",
    "Ver mais fotos": "See more photos",

    /* Serviços */
    "Como eu te ajudo": "How I can help",
    "Escolha um serviço avulso ou monte um combo do jeito que a sua marca precisa.": "Pick a single service or build a bundle that fits what your brand needs.",
    "(Vídeo)": "(Video)",
    "Vídeo UGC": "UGC video",
    "Vídeo com roteiro aprovado, gravado com naturalidade e pronto para o seu perfil ou para o seu anúncio.": "A video with an approved script, filmed naturally and ready for your profile or your ad.",
    "(Anúncio)": "(Ad)",
    "Corte para anúncio": "Ad cut",
    "Edição pensada para tráfego pago: gancho forte nos primeiros segundos e chamada clara para a ação.": "Editing made for paid traffic: a strong hook in the first seconds and a clear call to action.",
    "(Fotografia)": "(Photography)",
    "Fotos do produto": "Product photos",
    "Fotos reais, bem iluminadas e com cara de uso do dia a dia para vitrine, site e redes sociais.": "Real, well-lit photos with an everyday feel for your storefront, website and social media.",
    "(Experiência)": "(Experience)",
    "A abertura da sua embalagem contada de forma espontânea, mostrando cada detalhe do produto.": "Your package opening told spontaneously, showing every detail of the product.",
    "(Divulgação)": "(Promotion)",
    "Publicação no meu perfil": "Post on my profile",
    "Divulgo o seu produto para a minha audiência, com legenda e marcação combinadas com você.": "I share your product with my audience, with a caption and tags agreed with you.",
    "(Combo)": "(Bundle)",
    "Pacote mensal": "Monthly package",
    "Conteúdos todo mês com preço melhor e calendário organizado, para a sua marca aparecer sempre.": "Content every month at a better price with an organized calendar, so your brand keeps showing up.",

    /* Números e depoimentos */
    "Prova real": "Real proof",
    "O que já entreguei e o que as marcas dizem sobre trabalhar comigo.": "What I have delivered and what brands say about working with me.",
    "iPhone mostrando mensagens e comentários de marcas elogiando o trabalho": "iPhone showing messages and comments from brands praising the work",
    "Recadinhos das marcas": "Notes from brands",
    "mensagens reais": "real messages, translated",
    "verificado": "verified",
    "Oi Gi!! Boa tarde, tudo bemm? Arrasooou ✨ O vídeo ficou perfeitooo": "Hi Gi!! Good afternoon, how are youu?\n\nYou nailed iiit ✨ The video turned out perfeeect",
    "Arrasou demaisss! ✨": "You totally nailed it! ✨",
    "15 minutos para lavar com OMO Ciclo Rápido 💙": "15 minutes to wash with OMO Quick Cycle 💙",
    "Passando para agradecer a parceria! 🪄💜 Parabéns pelo trabalho e pelo profissionalismo, o vídeo seguiu certinho o briefing e a edição está excelente! 🪄🎩 Espero que possamos fechar novas parcerias futuramente e que tenha gostado da experiência de trabalhar conosco! 🎩 Parabéns e sucesso na sua caminhada 💜": "Just stopping by to thank you for the partnership! 🪄💜\n\nCongrats on your work and professionalism, the video followed the brief perfectly and the editing is excellent! 🪄🎩\n\nI hope we can work together again and that you enjoyed the experience with us! 🎩\n\nCongrats and best of luck on your journey 💜",
    "Ameeeeei seu conteúdo 😍🔥 Ficou incrível, parabéns!!! 🎉✨ APROVADO ✅": "Looooved your content 😍🔥 It's amazing, congrats!!! 🎉✨\nAPPROVED ✅",
    "Amei demais ❤️": "Loved it so much ❤️",
    "Amei, super criativo! 👏🏼": "Loved it, super creative! 👏🏼",
    "Vídeo criativo e look muito fofo! ❤️": "Creative video and such a cute outfit! ❤️",
    "Arrasouu": "Nailed ittt",
    "comentou:": "commented:",
    "curtiu seu vídeo.": "liked your video.",
    "Obrigada pelo envio do link, arrasou no conteúdo 💜": "Thanks for sending the link, you nailed the content 💜",

    /* Contato e mídia kit */
    "Conte sobre a sua marca e o que você precisa. Respondo com carinho e com uma proposta sob medida.": "Tell me about your brand and what you need. I'll reply with care and a tailored proposal.",
    "Nome": "Name",
    "Seu nome": "Your name",
    "E-mail": "Email",
    "seuemail@email.com": "youremail@email.com",
    "Mensagem": "Message",
    "Conte sobre a sua marca e o que você precisa": "Tell me about your brand and what you need",
    "Enviar mensagem": "Send message",
    "Enviando...": "Sending...",
    "Mensagem enviada!": "Message sent!",
    "Obrigada pelo carinho. Eu volto para falar com você em breve.": "Thank you! I'll get back to you soon.",
    "Preencha nome, um e-mail válido e a mensagem para enviar.": "Fill in your name, a valid email and your message to send.",
    "Não consegui enviar agora. Tente de novo ou me chame pelo WhatsApp ou Instagram.": "I couldn't send it right now. Try again or reach me on WhatsApp or Instagram.",
    "Minhas redes": "My social media",
    "Fechar": "Close",
    "Deixe seu nome e e-mail que eu envio para você.": "Leave your name and email and I'll send it to you.",
    "Quero receber": "Send it to me",
    "Informe seu nome e um e-mail válido.": "Enter your name and a valid email.",
    "Pedido recebido!": "Request received!",
    "Em breve o mídia kit chega no seu e-mail.": "The media kit will reach your inbox soon."
  };

  /* Frases com destaque no meio (negrito, marca-texto): a chave é o texto sem as marcações */
  const COM_DESTAQUE = {
    "UGC com alma de professora: comunicação clara, criativa e que gera resultado pra sua marca.": "<b>UGC with a teacher's soul:</b> clear, creative communication that gets results for your brand.",
    "Oi, eu sou a Gislaine...": "Hi, I'm <span>Gislaine</span>...",
    "Olá, me chamo Gislaine! Tenho 36 anos, moro no Paraná e sou professora e UGC Creator, unindo ensinar e criar.": "Hello, my name is Gislaine! I'm 36, I live in Paraná, Brazil, and I'm a teacher and UGC Creator, bringing together teaching and creating.",
    "Minha experiência em sala de aula me ensinou a explicar com clareza e prender a atenção logo nos primeiros segundos. Gosto de testar, experimentar e transformar descobertas em histórias reais, com autenticidade e estética própria.": "My classroom experience taught me to <b>explain things clearly</b> and grab attention in the very first seconds. <b>I love testing, experimenting and turning discoveries into real stories</b>, with authenticity and my own aesthetic.",
    "Fora das telas, sou casada com outra mulher, mãe de 9 gatos (a maioria resgatados) e 2 cachorros, apaixonada por cultura pop, literatura e por aprender coisas novas. Sou vaidosa e, depois da bariátrica, emagreci mais de 35 kg, uma jornada que também faz parte de quem eu sou.": "Off screen, I'm married to a woman, mom to 9 cats (most of them rescued) and 2 dogs, and in love with pop culture, literature and learning new things. I enjoy looking after myself and, after bariatric surgery, I lost over 35 kg (77 lbs), a journey that is also part of who I am.",
    "Crio conteúdo para diversos nichos. Se você procura algo com personalidade, vamos criar juntos!": "I create content for many niches. If you're looking for something with personality, let's create together!",
    "Vídeos que performaram": "Videos that <span class=\"hl\">performed</span>",
    "Marcas que já confiaram no meu trabalho": "Brands that have <span class=\"hl\">trusted</span> my work",
    "Fotos que vendem o seu produto": "Photos that <span class=\"hl\">sell</span> your product",
    "Seis jeitos de brilhar juntas": "Six ways to <span class=\"hl\">shine</span> together",
    "Números e depoimentos": "Numbers and <span class=\"hl\">testimonials</span>",
    "Quem já trabalhou comigo": "Who has <i>worked</i> with me",
    "Bora criar juntos?": "Let's create <span class=\"hl\">together?</span>",
    "Quer meu mídia kit completo?": "Want my full <span>media kit</span>?"
  };

  /* Frases que têm um pedaço variável (nome do nicho, título do vídeo...) */
  const PADROES = [
    [/^Vídeos anteriores de (.+)$/, (m, t) => "Previous videos: " + t(m[1])],
    [/^Próximos vídeos de (.+)$/, (m, t) => "Next videos: " + t(m[1])],
    [/^Vídeos de (.+), arraste para o lado para ver mais$/, (m, t) => t(m[1]) + " videos, swipe to see more"],
    [/^Assistir: (.+)$/, (m, t) => "Watch: " + t(m[1])],
    [/^Capa do vídeo: (.+)$/, (m, t) => "Video cover: " + t(m[1])],
    [/^Tocar (.+)$/, (m, t) => "Play " + t(m[1])],
    [/^Foto UGC (\d+) de Gislaine Dias$/, m => "UGC photo " + m[1] + " by Gislaine Dias"],
    [/^Logo Marca parceira$/, () => "Partner brand logo"],
    [/^(.+) · Responder$/, m => m[1].replace("sem", "w") + " · Reply"]
  ];

  /* Imagem com texto desenhado: tem uma versão em inglês */
  const IMAGENS = {
    "images/trabalhos-titulo.png": {
      src: "images/trabalhos-titulo-en.png",
      alt: "Got a good product? Let's get it seen. From tech to beauty, each niche gets its own way of being told. Swipe and discover."
    }
  };

  const TITULO_PT = document.title;
  const TITULO_EN = "Gislaine Dias | UGC Creator Portfolio";
  const ATRIBUTOS = ["aria-label", "placeholder", "alt", "title"];
  const chave = s => String(s).replace(/[—–]/g, "-").replace(/\s+/g, " ").trim();

  function traduzir(texto) {
    const k = chave(texto);
    if (Object.prototype.hasOwnProperty.call(FRASES, k)) return FRASES[k];
    for (const [re, fazer] of PADROES) {
      const m = k.match(re);
      if (m) return fazer(m, s => traduzir(s) || s);
    }
    return null;
  }

  let idioma = "pt";
  const originais = new WeakMap(); /* nó -> o que estava em português */

  function lembrar(no, campo, pt, en) {
    const o = originais.get(no) || {};
    o[campo] = { pt: pt, en: en };
    originais.set(no, o);
  }

  function trocarTexto(no) {
    const en = traduzir(no.nodeValue);
    if (en === null) return;
    const antes = no.nodeValue.match(/^\s*/)[0], depois = no.nodeValue.match(/\s*$/)[0];
    const novo = antes + en + depois;
    if (novo === no.nodeValue) return;
    lembrar(no, "texto", no.nodeValue, novo);
    no.nodeValue = novo;
  }

  function trocarAtributo(el, nome) {
    const v = el.getAttribute(nome);
    if (!v) return;
    const en = traduzir(v);
    if (en === null || en === v) return;
    lembrar(el, nome, v, en);
    el.setAttribute(nome, en);
  }

  function trocarElemento(el) {
    if (/^(H1|H2|H3|P)$/.test(el.tagName)) {
      const en = COM_DESTAQUE[chave(el.textContent)];
      if (en) { lembrar(el, "html", el.innerHTML, null); el.innerHTML = en; }
    }
    ATRIBUTOS.forEach(a => trocarAtributo(el, a));
    const img = el.tagName === "IMG" && IMAGENS[el.getAttribute("src")];
    if (img) {
      lembrar(el, "imagem", { src: el.getAttribute("src"), alt: el.alt }, null);
      el.src = img.src; el.alt = img.alt;
    }
  }

  /* Percorre um pedaço da página */
  function percorrer(raiz, fazerElemento, fazerTexto) {
    if (raiz.nodeType === 3) { fazerTexto(raiz); return; }
    if (raiz.nodeType !== 1 || /^(SCRIPT|STYLE)$/i.test(raiz.tagName) || raiz.classList.contains("idioma")) return;
    fazerElemento(raiz);
    [...raiz.childNodes].forEach(f => percorrer(f, fazerElemento, fazerTexto));
  }

  const paraIngles = raiz => percorrer(raiz, trocarElemento, trocarTexto);

  const paraPortugues = raiz => percorrer(raiz, el => {
    const o = originais.get(el);
    if (!o) return;
    if (o.html) el.innerHTML = o.html.pt;
    if (o.imagem) { el.setAttribute("src", o.imagem.pt.src); el.alt = o.imagem.pt.alt; }
    ATRIBUTOS.forEach(a => { if (o[a] && el.getAttribute(a) === o[a].en) el.setAttribute(a, o[a].pt); });
    originais.delete(el);
  }, no => {
    const o = originais.get(no);
    if (o && o.texto && no.nodeValue === o.texto.en) no.nodeValue = o.texto.pt;
  });

  /* O que o site cria depois (vídeos, mensagens do iPhone, avisos) também é traduzido */
  const observador = new MutationObserver(lista => {
    if (idioma !== "en") return;
    lista.forEach(m => {
      if (m.type === "attributes") trocarAtributo(m.target, m.attributeName);
      else m.addedNodes.forEach(paraIngles);
    });
  });

  function aplicar(novo) {
    idioma = novo === "en" ? "en" : "pt";
    document.documentElement.lang = idioma === "en" ? "en" : "pt-BR";
    document.title = idioma === "en" ? TITULO_EN : TITULO_PT;
    if (idioma === "en") paraIngles(document.body); else paraPortugues(document.body);
    document.querySelectorAll(".idioma button").forEach(b => b.setAttribute("aria-pressed", b.dataset.idioma === idioma));
    try { localStorage.setItem("idioma", idioma); } catch (e) {}
  }

  document.querySelectorAll(".idioma button").forEach(b => b.addEventListener("click", () => aplicar(b.dataset.idioma)));
  observador.observe(document.body, { childList: true, subtree: true, attributes: true, attributeFilter: ["aria-label"] });

  /* Começa em inglês se o link tiver ?lang=en ou se a pessoa já tinha escolhido */
  let inicial = new URLSearchParams(location.search).get("lang");
  if (!inicial) { try { inicial = localStorage.getItem("idioma"); } catch (e) {} }
  if (inicial === "en") aplicar("en");
})();
