// Dados dos produtos corrigidos e padronizados
const productsBase = [
    // Cordões
    {
      name: "Cordão Trevo",
      price: "R$ 24,98",
      category: "cordao",
      image: "https://ik.imagekit.io/c4fhh6eoy/Lumina/cordao/cordao%20(32).jpeg?updatedAt=1795012493971",
      description: " Cordão Trevo"
    },
    {
      name: "Gargantilha com Flores",
      price: "R$ 34,98",
      category: "cordao",
      image: "https://ik.imagekit.io/c4fhh6eoy/Lumina/cordao/cordao%20(28).jpeg?updatedAt=1795012133175",
      description: "Gargantilha com Flores"
    },
    {
      name: "Gargantilha Trevo Perola",
      price: "R$ 21,98",
      category: "cordao",
      image: "https://ik.imagekit.io/c4fhh6eoy/Lumina/cordao/cord%C3%A3o%20trevo%20perola.jpg?updatedAt=1795028127643g",
      description: "Gargantilha Trevo Perola"
    },
    {
      name: "Cordão Árvore da Vida",
      price: "R$ 29,98",
      category: "cordao",
      image: "https://ik.imagekit.io/c4fhh6eoy/Lumina/cordao/cordao%20(53).jpeg?updatedAt=1795026051477",
      description: "Cordão Árvore da Vida"
    },
    {
      name: "Cordão com Pingente Channel",
      price: "R$ 23,98",
      category: "cordao",
      image: "https://ik.imagekit.io/c4fhh6eoy/Lumina/cordao/cordao(55).jpeg?updatedAt=1795026293854",
      description: "Cordão com Pingente channel"
    },
    {
      name: "Cordão",
      price: "R$ 30,98",
      category: "cordao",
      image: "https://ik.imagekit.io/c4fhh6eoy/Lumina/cordao/cordao%20(33).jpeg?updatedAt=1795012520511",
      description: "Cordão"
    },
    {
      name: "Cordão",
      price: "R$ 24,98",
      category: "cordao",
      image: "https://ik.imagekit.io/c4fhh6eoy/Lumina/cordao/cordao%20(52).jpeg?updatedAt=1795025992381",
      description: "Cordão"
    },
    {
      name: "Cordão Banho de Prata",
      price: "R$ 23,98",
      category: "cordao",
      image: "https://ik.imagekit.io/c4fhh6eoy/Lumina/cordao/cordao%20(30).jpeg?updatedAt=1795012443396",
      description: "Cordão Banho de Prata"
    },
    {
      name: "Cordão Borboleta",
      price: "R$ 29,98",
      category: "cordao",
      image: "https://ik.imagekit.io/c4fhh6eoy/Lumina/cordao/cordao%20(51).jpeg?updatedAt=1795025964238",
      description: "Cordão Borboleta"
    },
    {
      name: "Cordão Cruz",
      price: "R$ 29,98",
      category: "cordao",
      image: "https://ik.imagekit.io/c4fhh6eoy/Lumina/cordao/cordao%20(58).jpeg?updatedAt=1795119062935",
      description: "Cordão Cruz"
    },
    {
      name: "Cordão Coração",
      price: "R$ 29,98",
      category: "cordao",
      image: "https://ik.imagekit.io/c4fhh6eoy/Lumina/cordao/cordao%20(56).jpeg?updatedAt=1795118960753",
      description: "Cordão Coração"
    },
  
    {
      name: "Cordão Pedras",
      price: "R$ 29,98",
      category: "cordao",
      image: "https://ik.imagekit.io/c4fhh6eoy/Lumina/cordao/cordao%20(60).jpeg",
      description: "Cordão Pedras"
    },
  
    {
      name: "Cordão Coracao",
      price: "R$ 24,98",
      category: "cordao",
      image: "https://ik.imagekit.io/c4fhh6eoy/Lumina/cordao/cordao%20(62).jpeg",
      description: "Cordão"
    },
  
    {
      name: "Cordão Borboleta",
      price: "R$ 29,98",
      category: "cordao",
      image: "https://ik.imagekit.io/c4fhh6eoy/Lumina/cordao/%20(67).jpeg?updatedAt=1796395741523",
      description: "Cordão"
    },
  
    {
      name: "Cordão Cuz",
      price: "R$ 29,98",
      category: "cordao",
      image: "https://ik.imagekit.io/c4fhh6eoy/Lumina/cordao/%20(68).jpeg?updatedAt=1796395798039",
      description: "Cordão"
    },
  
    {
      name: "Cordão Coração",
      price: "R$ 29,98",
      category: "cordao",
      image: "https://ik.imagekit.io/c4fhh6eoy/Lumina/cordao/%20(71).jpeg",
      description: "Cordão"
    },

    {
      name: "Cordão Flor com Pedras",
      price: "R$ 29,98",
      category: "cordao",
      image: "https://ik.imagekit.io/c4fhh6eoy/Lumina/cordao/%20(86).jpeg?updatedAt=1797277829231",
      description: "Cordão"
    },

    {
      name: "Cordão Estrela do Mar com Pedras",
      price: "R$ 25,98",
      category: "cordao",
      image: "https://ik.imagekit.io/c4fhh6eoy/Lumina/cordao/(87).jpeg?updatedAt=1797277918243",
      description: "Cordão"
    },

    {
      name: "Cordão Infinito com Pedras",
      price: "R$ 29,98",
      category: "cordao",
      image: "https://ik.imagekit.io/c4fhh6eoy/Lumina/cordao/%20(88).jpeg?updatedAt=1797277998699",
      description: "Cordão"
    },

    {
      name: "Cordão Árvore da vida com Pedras",
      price: "R$ 24,98",
      category: "cordao",
      image: "https://ik.imagekit.io/c4fhh6eoy/Lumina/cordao/%20(89).jpeg?updatedAt=1797278034225",
      description: "Cordão"
    },
  
  
  
    // Brincos
    {
      name: "Brinco Coração com Pedras",
      price: "R$ 29,98",
      category: "brinco",
      image: "https://ik.imagekit.io/c4fhh6eoy/Lumina/brincos/brinco%20de%20coracao?updatedAt=1793822961097",
      description: "Brinco Coração com Pedras"
    },
    {
      name: "Brinco Espiral com Pedra",
      price: "R$ 29,98",
      category: "brinco",
      image: "https://ik.imagekit.io/c4fhh6eoy/Lumina/brincos/brinco%20espiral%20com%20pedras?updatedAt=1793823076806",
      description: "Brinco Espiral com Pedra"
    },
    {
      name: "Brinco com Pedras",
      price: "R$ 29,98",
      category: "brinco",
      image: "https://ik.imagekit.io/c4fhh6eoy/Lumina/brincos/Brinco%20com%20pedras?updatedAt=1794181011686",
      description: "Brinco com Pedras"
    },
    {
      name: "Brinco Argolinha com Pedras",
      price: "R$ 29,98",
      category: "brinco",
      image: "https://ik.imagekit.io/c4fhh6eoy/Lumina/brincos/Argolinha%20com%20Pedras.jpeg",
      description: "Brinco argolinha com pedras"
    },
    {
      name: "Brinco Coração",
      price: "R$ 29,98",
      category: "brinco",
      image: "https://ik.imagekit.io/c4fhh6eoy/Lumina/brincos/Brinco%20de%20Cora%C3%A7%C3%A3o",
      description: "Brincos com pedras brilhantes"
    },
    {
      name: "Brinco com Pedras",
      price: "R$ 29,98",
      category: "brinco",
      image: "https://ik.imagekit.io/c4fhh6eoy/Lumina/brincos/Brinco%20c_2%20pedras",
      description: "Brinco com Pedras"
    },
    {
      name: "Brinco com Perolas",
      price: "R$ 39,98",
      category: "brinco",
      image: "https://ik.imagekit.io/c4fhh6eoy/Lumina/brincos/Brinco%20com%20perolas",
      description: "Brinco com Perolas"
    },
    {
      name: "Brinco com Pedras",
      price: "R$ 29,90",
      category: "brinco",
      image: "https://ik.imagekit.io/c4fhh6eoy/Lumina/brincos/Brinco(7).jpeg",
      description: "Brinco com Pedras"
    },
    {
      name: "Brinco com Pedras Coloridas",
      price: "R$ 29,98",
      category: "brinco",
      image: "https://ik.imagekit.io/c4fhh6eoy/Lumina/brincos/Image%20(9).jpeg?updatedAt=1794339762233",
      description: "Brinco"
    },
    {
      name: "Brinco com Pedras",
      price: "R$ 29,98",
      category: "brinco",
      image: "https://ik.imagekit.io/c4fhh6eoy/Lumina/brincos/Image%20(11).jpeg?updatedAt=1794339896233",
      description: "Brinco com Pedras"
    },
    {
      name: "Brinco com Pedras",
      price: "R$ 29,98",
      category: "brinco",
      image: "https://ik.imagekit.io/c4fhh6eoy/Lumina/brincos/Image%20(12).jpeg?updatedAt=1794339980995",
      description: "Brinco com Pedras"
    },
    {
      name: "Brinco com Pedras",
      price: "R$ 29,98",
      category: "brinco",
      image: "https://ik.imagekit.io/c4fhh6eoy/Lumina/brincos/Image%20(10).jpeg?updatedAt=1794340018135",
      description: "Brinco com Pedras"
    },
    {
      name: "Brinco com Pedras e Pérola",
      price: "R$ 29,98",
      category: "brinco",
      image: "https://ik.imagekit.io/c4fhh6eoy/Lumina/brincos/Image%20(13).jpeg?updatedAt=1794340139288",
      description: "Brinco com Pedras e Pérola"
    },
    {
      name: "Brinco com Pedras",
      price: "R$ 29,98",
      category: "brinco",
      image: "https://ik.imagekit.io/c4fhh6eoy/Lumina/brincos/Image%20(15).jpeg?updatedAt=1794340409290",
      description: "Brinco com Pedras"
    },
  {  
      name: "Brinco",
      price: "R$ 29,98",
      category: "brinco",
      image: "https://ik.imagekit.io/c4fhh6eoy/Lumina/brincos/Image%20(16).jpeg?updatedAt=1794340499890",
      description: "Brinco"
    },
  
    {  
      name: "Brinco Coração com Pedras",
      price: "R$ 29,98",
      category: "brinco",
      image: "https://ik.imagekit.io/c4fhh6eoy/Lumina/brincos/Image%20(17).jpeg?updatedAt=1794340686333",
      description: "Brinco Coração com Pedras"
    },
  
    {  
      name: "Brinco Flor com Pedras",
      price: "R$ 29,98",
      category: "brinco",
      image: "https://ik.imagekit.io/c4fhh6eoy/Lumina/brincos/Image%20(18).jpeg?updatedAt=1794340767533",
      description: "Brinco Flor com Pedras"
    },
  
    {  
      name: "Brinco ",
      price: "R$ 29,98",
      category: "brinco",
      image: "https://ik.imagekit.io/c4fhh6eoy/Lumina/brincos/brinco%20(37).jpeg?updatedAt=1795024848317",
      description: "Brinco"
    },
  
    {  
      name: "Brinco com Pedras",
      price: "R$ 29,98",
      category: "brinco",
      image: "https://ik.imagekit.io/c4fhh6eoy/Lumina/brincos/brinco%20(38).jpeg?updatedAt=1795024912795",
      description: "Brinco com Pedras"
    },
  
    {  
      name: "Brinco ",
      price: "R$ 29,98",
      category: "brinco",
      image: "https://ik.imagekit.io/c4fhh6eoy/Lumina/brincos/brinco%20(39).jpeg?updatedAt=1795024954968",
      description: "Brinco"
    },
  
    {  
      name: "Brinco Borboleta",
      price: "R$ 29,98",
      category: "brinco",
      image: "https://ik.imagekit.io/c4fhh6eoy/Lumina/brincos/brinco%20(40).jpeg?updatedAt=1795025001511",
      description: "Brinco"
    },
  
    {  
      name: "Brinco",
      price: "R$ 35,98",
      category: "brinco",
      image: "https://ik.imagekit.io/c4fhh6eoy/Lumina/brincos/brinco%20(63).jpeg",
      description: "Brinco"
    },
  
    {  
      name: "Brinco",
      price: "R$ 29,98",
      category: "brinco",
      image: "https://ik.imagekit.io/c4fhh6eoy/Lumina/brincos/Image%20(65).jpeg",
      description: "Brinco"
    },
  
    {  
      name: "Brinco",
      price: "R$ 31,98",
      category: "brinco",
      image: "https://ik.imagekit.io/c4fhh6eoy/Lumina/brincos/%20(66).jpeg",
      description: "Brinco"
    },

    {  
      name: "Brinco",
      price: "R$ 27,98",
      category: "brinco",
      image: "https://ik.imagekit.io/c4fhh6eoy/Lumina/brincos/%20(69).jpeg",
      description: "Brinco"
    },

    {  
      name: "Brinco",
      price: "R$ 35,98",
      category: "brinco",
      image: "https://ik.imagekit.io/c4fhh6eoy/Lumina/brincos/%20(70).jpeg",
      description: "Brinco"
    },

    {  
      name: "Brinco Cereja",
      price: "R$ 29,98",
      category: "brinco",
      image: "https://ik.imagekit.io/c4fhh6eoy/Lumina/brincos/%20(72).jpeg",
      description: "Brinco"
    },

    {  
      name: "Brinco Flor",
      price: "R$ 29,98",
      category: "brinco",
      image: "https://ik.imagekit.io/c4fhh6eoy/Lumina/brincos/%20(73).jpeg",
      description: "Brinco"
    },

    {  
      name: "Brinco com Pedras",
      price: "R$ 35,98",
      category: "brinco",
      image: "https://ik.imagekit.io/c4fhh6eoy/Lumina/brincos/%20(74).jpeg",
      description: "Brinco"
    },

    {  
      name: "Brinco",
      price: "R$ 39,98",
      category: "brinco",
      image: "https://ik.imagekit.io/c4fhh6eoy/Lumina/brincos/%20(75).jpeg",
      description: "Brinco"
    },

    {  
      name: "Brinco Nossa Senhora Aparecida",
      price: "R$ 17,98",
      category: "brinco",
      image: "https://ik.imagekit.io/c4fhh6eoy/Lumina/brincos/%20(76).jpeg",
      description: "Brinco"
    },

    {  
      name: "Brinco Argola",
      price: "R$ 35,98",
      category: "brinco",
      image: "https://ik.imagekit.io/c4fhh6eoy/Lumina/brincos/(77).jpeg",
      description: "Brinco"
    },

    
    {  
      name: "Brinco Argola",
      price: "R$ 29,98",
      category: "brinco",
      image: "https://ik.imagekit.io/c4fhh6eoy/Lumina/brincos/%20(78).jpeg",
      description: "Brinco"
    },

    {  
      name: "Brinco",
      price: "R$ 35,98",
      category: "brinco",
      image: "https://ik.imagekit.io/c4fhh6eoy/Lumina/brincos/%20(80).jpeg",
      description: "Brinco"
    },

    {  
      name: "Brinco",
      price: "R$ 29,98",
      category: "brinco",
      image: "https://ik.imagekit.io/c4fhh6eoy/Lumina/brincos/%20(81).jpeg",
      description: "Brinco"
    },

    {  
      name: "Brinco",
      price: "R$ 29,98",
      category: "brinco",
      image: "https://ik.imagekit.io/c4fhh6eoy/Lumina/brincos/%20(82).jpeg",
      description: "Brinco"
    },

    {  
      name: "Brinco",
      price: "R$ 29,98",
      category: "brinco",
      image: "https://ik.imagekit.io/c4fhh6eoy/Lumina/brincos/%20(84).jpeg",
      description: "Brinco"
    },
  
    {  
      name: "Brinco",
      price: "R$ 45,98",
      category: "brinco",
      image: "https://ik.imagekit.io/c4fhh6eoy/Lumina/brincos/%20(92).jpeg",
      description: "Brinco"
    },

    {  
      name: "Brinco",
      price: "R$ 37,98",
      category: "brinco",
      image: "https://ik.imagekit.io/c4fhh6eoy/Lumina/brincos/%20(94).jpeg",
      description: "Brinco"
    },

    {  
      name: "Brinco",
      price: "R$ 29,98",
      category: "brinco",
      image: "https://ik.imagekit.io/c4fhh6eoy/Lumina/brincos/%20(95).jpeg",
      description: "Brinco"
    },

    {  
      name: "Brinco",
      price: "R$ 29,98",
      category: "brinco",
      image: "https://ik.imagekit.io/c4fhh6eoy/Lumina/brincos/%20(96).jpeg",
      description: "Brinco"
    },

    {  
      name: "Brinco",
      price: "R$ 19,98",
      category: "brinco",
      image: "https://ik.imagekit.io/c4fhh6eoy/Lumina/brincos/%20(97).jpeg",
      description: "Brinco"
    },
    // Pulseiras
    {
      name: "Pulseira Trevo",
      price: "R$ 23,98",
      category: "pulseira",
      image: "https://ik.imagekit.io/c4fhh6eoy/Lumina/pulseira/pulseira%20(26).jpeg?updatedAt=1795011747543",
      description: "Pulseira Trevo"
    },
    {
      name: "Pulseira",
      price: "R$ 39,98",
      category: "pulseira",
      image: "https://ik.imagekit.io/c4fhh6eoy/Lumina/pulseira/pulseira%20(25).jpeg?updatedAt=1795011747529",
      description: "Pulseira"
    },
    {
      name: "Pulseira Dourada Folhas",
      price: "R$ 24,98",
      category: "pulseira",
      image: "https://ik.imagekit.io/c4fhh6eoy/Lumina/pulseira/pulseira%20(24).jpeg?updatedAt=1795011747563",
      description: "Pulseira Dourda Folhas"
    },
    {
      name: "Pulseira com Cruz",
      price: "R$ 25,98",
      category: "pulseira",
      image: "https://ik.imagekit.io/c4fhh6eoy/Lumina/pulseira/pulseira(23).jpeg?updatedAt=1795011747539",
      description: "Pulseira com Cruz"
    },
    {
      name: "Pulseira Dourada com Pedras",
      price: "R$ 39,98",
      category: "pulseira",
      image: "https://ik.imagekit.io/c4fhh6eoy/Lumina/pulseira/pulseira%20(22).jpeg?updatedAt=1795011747670",
      description: "Pulseira Dourada com Pedras"
    },
    {
      name: "Pulseira",
      price: "R$ 28,98",
      category: "pulseira",
      image: "https://ik.imagekit.io/c4fhh6eoy/Lumina/pulseira/pulseira(21).jpeg?updatedAt=1795011747537",
      description: "Pulseira"
    },
    {
      name: "Pulseira Estrela e Concha do Mar",
      price: "Esgotado",
      category: "pulseira",
      image: "https://ik.imagekit.io/c4fhh6eoy/Lumina/pulseira/pulseira%20(20).jpeg?updatedAt=1795011747547",
      description: "Pulseira Estrela e Concha do Mar"
    },
    {
      name: "Pulseira Concha com Perola",
      price: "R$ 34,98",
      category: "pulseira",
      image: "https://ik.imagekit.io/c4fhh6eoy/Lumina/pulseira/pulseira%20(19).jpeg?updatedAt=1795011747582",
      description: "Pulseira Concha com Perola"
    },
  
    {
      name: "Pulseira com Bolinhas",
      price: "R$ 21,98",
      category: "pulseira",
      image: "https://ik.imagekit.io/c4fhh6eoy/Lumina/pulseira/pulseira%20(18).jpeg?updatedAt=1795011747597",
      description: "Pulseira com Bolinhas"
    },
  
    {
      name: "Pulseira Trevo",
      price: "R$ 29,98",
      category: "pulseira",
      image: "https://ik.imagekit.io/c4fhh6eoy/Lumina/pulseira/pulseira%20(61).jpeg",
      description: "Pulseira Trevo"
    },
  
  
    // Anéis
    {
      name: "Anel com Pedras",
      price: "R$ 24,98",
      category: "anel",
      image: "https://ik.imagekit.io/c4fhh6eoy/Lumina/anel/anel%20(50).jpeg?updatedAt=1795025836251",
      description: "Anel com Pedras"
    },
    {
      name: "Anel",
      price: "R$ 34,98",
      category: "anel",
      image: "https://ik.imagekit.io/c4fhh6eoy/Lumina/anel/anel(49).jpeg?updatedAt=1795025711995",
      description: "Anel com Coração"
    },
    {
      name: "Anel com Pedras",
      price: "Esgotado",
      category: "anel",
      image: "https://ik.imagekit.io/c4fhh6eoy/Lumina/anel/anel%20(48).jpeg?updatedAt=1795025663298",
      description: "Anel com Pedras"
    },
    {
      name: "Anel com Flores",
      price: "R$ 24,98",
      category: "anel",
      image: "https://ik.imagekit.io/c4fhh6eoy/Lumina/anel/anel(47).jpeg?updatedAt=1795025630619",
      description: "Anel com Flores"
    },
    {
      name: "Anel",
      price: "Esgotado",
      category: "anel",
      image: "https://ik.imagekit.io/c4fhh6eoy/Lumina/anel/anel%20(46).jpeg?updatedAt=1795025556803",
      description: "Anel"
    },
    {
      name: "Anel",
      price: "R$ 24,98",
      category: "anel",
      image: "https://ik.imagekit.io/c4fhh6eoy/Lumina/anel/anel%20(45).jpeg?updatedAt=1795025485377",
      description: "Anel com pedras"
    },
    {
      name: "Anel",
      price: "R$ 29,98",
      category: "anel",
      image: "https://ik.imagekit.io/c4fhh6eoy/Lumina/anel/anel%20(44).jpeg?updatedAt=1795025394609",
      description: "Anel"
    },

    {
    name: "Anel",
    price: "R$ -,98",
    category: "anel",
    image: "https://ik.imagekit.io/c4fhh6eoy/Lumina/anel/%20(91).jpeg",
    description: "Anel"
  },
  {
  name: "Anel",
  price: "R$ -,98",
  category: "anel",
  image: "https://ik.imagekit.io/c4fhh6eoy/Lumina/anel/%20(90).jpeg?updatedAt=1797278230796",
  description: "Anel"
},
    
  ];
  
  // Gera IDs automáticos e torna global
  const productsWithId = productsBase.map((product, index) => ({
    id: index + 1,
    ...product
  }));
  
  window.products = productsWithId;