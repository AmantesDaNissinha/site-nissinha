const partidas = [
  {
    id: "1",
    titulo: "Jogo 1",
    data: "29/11/2026",
    formato: "PARTIDA ÚNICA",
    duracao: "43:20",
    mvp: "Jotaeme",
    bans: ["Nocturne", "Shaco", "Yuumi", "Mordekaiser", "Samira", "Katarina", "Yunara", "Sivir"],
    timeAzul: {
      nome: "Time Azul",
      placarSerie: 1,
      abatesTotais: 0,
      venceu: true,
      jogadores: [
        { nick: "Jotaeme",  rota: "ADC",    campeao: "Xin Zhao",     k: 33, d: 12, a: 7,  cs: 325, visao: 53 },
        { nick: "Chico",    rota: "TOP",    campeao: "Pantheon",     k: 14, d: 9,  a: 12, cs: 300, visao: 37 },
        { nick: "Complete", rota: "JUNGLE", campeao: "Lee Sin",      k: 16, d: 12, a: 13, cs: 265, visao: 45 },
        { nick: "China",    rota: "MID",    campeao: "Akali",        k: 12, d: 17, a: 17, cs: 118, visao: 39 },
        { nick: "Ryan",     rota: "SUP",    campeao: "Camille",      k: 9,  d: 12, a: 15, cs: 74,  visao: 54 }
      ]
    },
    timeVermelho: {
      nome: "Time Vermelho",
      placarSerie: 0,
      abatesTotais: 0,
      venceu: false,
      jogadores: [
        { nick: "Complete", rota: "MID",    campeao: "Aurelion Sol", k: 14, d: 10, a: 22, cs: 247, visao: 24 },
        { nick: "Kall",     rota: "ADC",    campeao: "Caitlyn",      k: 10, d: 18, a: 15, cs: 120, visao: 31 },
        { nick: "Max",      rota: "JUNGLE", campeao: "Udyr",         k: 4,  d: 23, a: 26, cs: 158, visao: 32 },
        { nick: "Leuxz",    rota: "SUP",    campeao: "Morgana",      k: 6,  d: 15, a: 21, cs: 34,  visao: 57 },
        { nick: "Deimos",   rota: "TOP",    campeao: "Irelia",       k: 27, d: 18, a: 17, cs: 338, visao: 31 }
      ]
    }
  },
  {
    id: "2",
    titulo: "Jogo 2",
    data: "29/11/2026",
    formato: "PARTIDA ÚNICA",
    duracao: "34:34",
    mvp: "Pancada",
    bans: ["Yuumi", "LeBlanc", "Zed", "Aatrox", "Warwick", "Yunara", "Ambessa", "Orianna", "Briar", "Blitzcrank"],
    timeAzul: {
      nome: "Time Azul",
      placarSerie: 0,
      abatesTotais: 0,
      venceu: false,
      jogadores: [
        { nick: "Ryan",     rota: "TOP",    campeao: "Malphite",     k: 5,  d: 7,  a: 12, cs: 242, visao: 41 },
        { nick: "Complete", rota: "JUNGLE", campeao: "Gwen",         k: 14, d: 9,  a: 11, cs: 239, visao: 16 },
        { nick: "Deimos",   rota: "MID",    campeao: "Mel",          k: 13, d: 8,  a: 4,  cs: 225, visao: 28 },
        { nick: "China",    rota: "ADC",    campeao: "Samira",       k: 1,  d: 11, a: 5,  cs: 134, visao: 26 },
        { nick: "Leuxz",    rota: "SUP",    campeao: "Lulu",         k: 1,  d: 10, a: 10, cs: 27,  visao: 20 }
      ]
    },
    timeVermelho: {
      nome: "Time Vermelho",
      placarSerie: 1,
      abatesTotais: 0,
      venceu: true,
      jogadores: [
        { nick: "Jotaeme",  rota: "ADC",    campeao: "Jhin",         k: 11, d: 7,  a: 10, cs: 231, visao: 33 },
        { nick: "Chico",    rota: "TOP",    campeao: "Renekton",     k: 13, d: 6,  a: 6,  cs: 261, visao: 29 },
        { nick: "Pancada",  rota: "JUNGLE", campeao: "Rek'Sai",      k: 6,  d: 5,  a: 12, cs: 149, visao: 16 },
        { nick: "Galado",   rota: "MID",    campeao: "Yasuo",        k: 12, d: 9,  a: 9,  cs: 269, visao: 26 },
        { nick: "Kall",     rota: "SUP",    campeao: "Seraphine",    k: 3,  d: 7,  a: 19, cs: 35,  visao: 81 }
      ]
    }
  },
  {
    id: "3",
    titulo: "Jogo 3",
    data: "30/11/2026",
    formato: "PARTIDA ÚNICA",
    duracao: "38:16",
    mvp: "Galado",
    bans: ["LeBlanc", "Vayne", "Yunara", "Poppy", "Alistar", "Maokai", "Ahri", "Sivir", "Rammus", "Volibear"],
    timeAzul: {
      nome: "Time Azul",
      placarSerie: 1,
      abatesTotais: 0,
      venceu: true,
      jogadores: [
        { nick: "Kall",     rota: "TOP",    campeao: "Warwick",      k: 2,  d: 8,  a: 14, cs: 188, visao: 27 },
        { nick: "Complete", rota: "JUNGLE", campeao: "Kayn",         k: 12, d: 10, a: 16, cs: 215, visao: 25 },
        { nick: "Deimos",   rota: "MID",    campeao: "Zed",          k: 15, d: 11, a: 13, cs: 221, visao: 22 },
        { nick: "Galado",   rota: "ADC",    campeao: "Kai'sa",       k: 13, d: 9,  a: 17, cs: 297, visao: 23 },
        { nick: "China",    rota: "SUP",    campeao: "Blitzcrank",   k: 1,  d: 14, a: 17, cs: 35,  visao: 76 }
      ]
    },
    timeVermelho: {
      nome: "Time Vermelho",
      placarSerie: 0,
      abatesTotais: 0,
      venceu: false,
      jogadores: [
        { nick: "Jotaeme",  rota: "ADC",    campeao: "Xayah",        k: 30, d: 8,  a: 11, cs: 328, visao: 50 },
        { nick: "Chico",    rota: "MID",    campeao: "Lissandra",    k: 3,  d: 7,  a: 14, cs: 267, visao: 41 },
        { nick: "Pancada",  rota: "JUNGLE", campeao: "Sejuani",      k: 11, d: 6,  a: 20, cs: 185, visao: 33 },
        { nick: "Ryan",     rota: "SUP",    campeao: "Thresh",       k: 4,  d: 13, a: 31, cs: 30,  visao: 63 },
        { nick: "Leuxz",    rota: "TOP",    campeao: "Heimerdinger", k: 4,  d: 9,  a: 7,  cs: 142, visao: 22 }
      ]
    }
  },
  {
    id: "4",
    titulo: "Jogo 4",
    data: "30/11/2026",
    formato: "PARTIDA ÚNICA",
    duracao: "25:32",
    mvp: "Igor",
    bans: ["LeBlanc", "Yuumi", "Zed", "Nocturne", "Diana", "Warwick", "Ambessa", "Yunara", "Volibear", "Yorick"],
    timeAzul: {
      nome: "Time Azul",
      placarSerie: 1,
      abatesTotais: 0,
      venceu: true,
      jogadores: [
        { nick: "Jotaeme",  rota: "TOP",    campeao: "Gnar",      k: 4, d: 6, a: 5,  cs: 179, visao: 21 },
        { nick: "Kall",     rota: "JUNGLE", campeao: "Naafiri",   k: 8, d: 6, a: 5,  cs: 139, visao: 23 },
        { nick: "Igor",     rota: "MID",    campeao: "Yasuo",     k: 5, d: 5, a: 12, cs: 173, visao: 24 },
        { nick: "Chico",    rota: "ADC",    campeao: "Lucian",    k: 8, d: 5, a: 3,  cs: 162, visao: 32 },
        { nick: "Complete", rota: "SUP",    campeao: "Karma",     k: 9, d: 6, a: 13, cs: 8,   visao: 66 }
      ]
    },
    timeVermelho: {
      nome: "Time Vermelho",
      placarSerie: 0,
      abatesTotais: 0,
      venceu: false,
      jogadores: [
        { nick: "Ryan",     rota: "TOP",    campeao: "Aatrox",     k: 4, d: 5, a: 1, cs: 166, visao: 17 },
        { nick: "Galado",   rota: "JUNGLE", campeao: "Viego",      k: 9, d: 6, a: 8, cs: 152, visao: 10 },
        { nick: "Deimos",   rota: "MID",    campeao: "Irelia",     k: 7, d: 8, a: 3, cs: 188, visao: 17 },
        { nick: "Complete", rota: "ADC",    campeao: "Ezreal",     k: 7, d: 7, a: 6, cs: 162, visao: 20 },
        { nick: "Leuxz",    rota: "SUP",    campeao: "Blitzcrank", k: 1, d: 8, a: 8, cs: 10,  visao: 28 }
      ]
    }
  },
  {
    id: "5",
    titulo: "Jogo 5",
    data: "01/12/2026",
    formato: "PARTIDA ÚNICA",
    duracao: "25:32",
    mvp: "Leuxz",
    bans: ["LeBlanc", "Yuumi", "Zed", "Nocturne", "Diana", "Warwick", "Ambessa", "Yunara", "Volibear", "Yorick"],
    timeAzul: {
      nome: "Time Azul",
      placarSerie: 1,
      abatesTotais: 0,
      venceu: false,
      jogadores: [
        { nick: "Kall",     rota: "TOP",    campeao: "Warwick",   k: 2, d: 2, a: 2,  cs: 179, visao: 20 },
        { nick: "Complete", rota: "JUNGLE", campeao: "Vi",        k: 4, d: 7, a: 6,  cs: 139, visao: 25 },
        { nick: "Chico",    rota: "MID",    campeao: "Lissandra", k: 4, d: 5, a: 3,  cs: 214, visao: 19 },
        { nick: "Jotaeme",  rota: "ADC",    campeao: "Samira",    k: 5, d: 7, a: 6,  cs: 226, visao: 22 },
        { nick: "Igor",     rota: "SUP",    campeao: "Nautilus",  k: 0, d: 8, a: 12, cs: 21,  visao: 59 }
      ]
    },
    timeVermelho: {
      nome: "Time Vermelho",
      placarSerie: 0,
      abatesTotais: 0,
      venceu: true,
      jogadores: [
        { nick: "Complete", rota: "TOP",    campeao: "Jax",        k: 13, d: 1, a: 5,  cs: 232, visao: 22 },
        { nick: "Leuxz",    rota: "JUNGLE", campeao: "Cho'Gath",   k: 6,  d: 3, a: 7,  cs: 159, visao: 13 },
        { nick: "Ryan",     rota: "MID",    campeao: "Akali",      k: 5,  d: 3, a: 7,  cs: 151, visao: 29 },
        { nick: "Galado",   rota: "ADC",    campeao: "Ezreal",     k: 6,  d: 4, a: 14, cs: 215, visao: 24 },
        { nick: "Deimos",   rota: "SUP",    campeao: "Blitzcrank", k: 0,  d: 4, a: 18, cs: 36,  visao: 80 }
      ]
    }
  },
  {
    id: "6",
    titulo: "X1 Valendo a Alma: Chico vs Ryan",
    data: "01/12/2026",
    formato: "MELHOR DE TRÊS (MD3)",
    duracao: "O Suficiente",
    mvp: "",
    bans: [],
    timeAzul: {
      nome: "Chico",
      placarSerie: 2,
      abatesTotais: 2,
      venceu: true,
      jogadores: [
        { nick: "Chico", rota: "SOLO", campeao: "Pantheon", k: 2, d: 1, a: 0, cs: 0, visao: 0 }
      ]
    },
    timeVermelho: {
      nome: "Ryan",
      placarSerie: 1,
      abatesTotais: 1,
      venceu: false,
      jogadores: [
        { nick: "Ryan", rota: "SOLO", campeao: "Aatrox", k: 1, d: 2, a: 0, cs: 0, visao: 0 }
      ]
    }
  },
  {
    id: "7",
    titulo: "X1: Jotaeme vs Ryan",
    data: "01/12/2026",
    formato: "MELHOR DE TRÊS (MD3)",
    duracao: "O Suficiente",
    mvp: "",
    bans: [],
    timeAzul: {
      nome: "Jotaeme",
      placarSerie: 2,
      abatesTotais: 2,
      venceu: true,
      jogadores: [
        { nick: "Jotaeme", rota: "SOLO", campeao: "LeBlanc", k: 2, d: 0, a: 0, cs: 0, visao: 0 }
      ]
    },
    timeVermelho: {
      nome: "Ryan",
      placarSerie: 0,
      abatesTotais: 0,
      venceu: false,
      jogadores: [
        { nick: "Ryan", rota: "SOLO", campeao: "Zed", k: 0, d: 2, a: 0, cs: 0, visao: 0 }
      ]
    }
  },
  {
    id: "8",
    titulo: "X1: Jotaeme vs Ryan",
    data: "01/12/2026",
    formato: "MELHOR DE TRÊS (MD3)",
    duracao: "O Suficiente",
    mvp: "",
    bans: [],
    timeAzul: {
      nome: "Jotaeme",
      placarSerie: 2,
      abatesTotais: 2,
      venceu: true,
      jogadores: [
        { nick: "Jotaeme", rota: "SOLO", campeao: "Sett", k: 2, d: 1, a: 0, cs: 0, visao: 0 }
      ]
    },
    timeVermelho: {
      nome: "Ryan",
      placarSerie: 1,
      abatesTotais: 1,
      venceu: false,
      jogadores: [
        { nick: "Ryan", rota: "SOLO", campeao: "Jax", k: 1, d: 2, a: 0, cs: 0, visao: 0 }
      ]
    }
  },
  {
    id: "10",
    titulo: "Jogo 6",
    data: "04/12/2026",
    formato: "PARTIDA ÚNICA",
    duracao: "25:36",
    mvp: "Igor",
    bans: ["Illaoi", "Yuumi", "Lucian", "Sivir", "Lulu", "Yasuo", "Volibear", "Caitlyn", "Miss Fortune", "Malzahar"],
    timeAzul: {
      nome: "Time Azul",
      placarSerie: 1,
      abatesTotais: 41,
      venceu: true,
      jogadores: [
        { nick: "Jotaeme",  rota: "TOP",    campeao: "Ambessa",  k: 12, d: 2, a: 4,  cs: 200, visao: 25, dano: 29605, firstBlood: false },
        { nick: "Kall",     rota: "JUNGLE", campeao: "Warwick",  k: 3,  d: 5, a: 5,  cs: 152, visao: 25, dano: 7068,  firstBlood: false },
        { nick: "Complete", rota: "MID",    campeao: "Yone",     k: 9,  d: 5, a: 6,  cs: 236, visao: 13, dano: 27203, firstBlood: false },
        { nick: "Igor",     rota: "ADC",    campeao: "Jhin",     k: 17, d: 1, a: 7,  cs: 170, visao: 19, dano: 33613, firstBlood: true  },
        { nick: "Ryan",     rota: "SUP",    campeao: "Morgana",  k: 0,  d: 4, a: 14, cs: 0,   visao: 60, dano: 11475, firstBlood: false }
      ]
    },
    timeVermelho: {
      nome: "Time Vermelho",
      placarSerie: 0,
      abatesTotais: 12,
      venceu: false,
      jogadores: [
        { nick: "Complete", rota: "TOP",    campeao: "Heimerdinger", k: 2, d: 11, a: 4, cs: 116, visao: 15, dano: 15146, firstBlood: false },
        { nick: "China",    rota: "JUNGLE", campeao: "Shyvana",      k: 6, d: 9,  a: 5, cs: 117, visao: 24, dano: 19225, firstBlood: false },
        { nick: "Galado",   rota: "MID",    campeao: "Ahri",         k: 5, d: 8,  a: 2, cs: 169, visao: 12, dano: 19657, firstBlood: false },
        { nick: "Chico",    rota: "ADC",    campeao: "Kai'sa",       k: 4, d: 6,  a: 5, cs: 200, visao: 17, dano: 12508, firstBlood: false },
        { nick: "Leuxz",    rota: "SUP",    campeao: "Tahm Kench",   k: 0, d: 7,  a: 7, cs: 42,  visao: 34, dano: 4458,  firstBlood: false }
      ]
    }
  },
  {
    id: "11",
    titulo: "Jogo 7",
    data: "05/12/2026",
    formato: "PARTIDA ÚNICA",
    duracao: "36:13",
    mvp: "Jotaeme",
    bans: [],
    timeAzul: {
      nome: "Time Azul",
      placarSerie: 1,
      abatesTotais: 43,
      venceu: true,
      jogadores: [
        { nick: "Igor",     rota: "TOP",    campeao: "Yasuo",    k: 11, d: 8, a: 10, cs: 205, visao: 45, dano: 29819, firstBlood: false },
        { nick: "Galado",   rota: "JUNGLE", campeao: "Viego",    k: 14, d: 6, a: 7,  cs: 258, visao: 33, dano: 39458, firstBlood: false },
        { nick: "China",    rota: "MID",    campeao: "Sylas",    k: 3,  d: 8, a: 13, cs: 135, visao: 23, dano: 23767, firstBlood: false },
        { nick: "Jotaeme",  rota: "ADC",    campeao: "Samira",   k: 15, d: 6, a: 12, cs: 296, visao: 44, dano: 53978, firstBlood: false },
        { nick: "Leuxz",    rota: "SUP",    campeao: "Nautilus", k: 3,  d: 7, a: 19, cs: 28,  visao: 53, dano: 11345, firstBlood: false }
      ]
    },
    timeVermelho: {
      nome: "Time Vermelho",
      placarSerie: 0,
      abatesTotais: 28,
      venceu: false,
      jogadores: [
        { nick: "Complete", rota: "TOP",    campeao: "Ezreal",    k: 10, d: 9,  a: 10, cs: 272, visao: 39, dano: 60026, firstBlood: false },
        { nick: "Ryan",     rota: "JUNGLE", campeao: "Kayn",      k: 7,  d: 9,  a: 10, cs: 181, visao: 36, dano: 24961, firstBlood: false },
        { nick: "Deimos",   rota: "MID",    campeao: "Locke",     k: 11, d: 12, a: 5,  cs: 158, visao: 30, dano: 28166, firstBlood: false },
        { nick: "Chico",    rota: "ADC",    campeao: "Lucian",    k: 7,  d: 6,  a: 9,  cs: 223, visao: 28, dano: 22298, firstBlood: true  },
        { nick: "Kall",     rota: "SUP",    campeao: "Seraphine", k: 0,  d: 10, a: 18, cs: 21,  visao: 78, dano: 5626,  firstBlood: false }
      ]
    }
  },
  {
    id: "12",
    titulo: "Jogo 8 - Partida da Discórdia",
    data: "05/12/2026",
    formato: "PARTIDA ÚNICA",
    duracao: "21:10",
    mvp: "Jotaeme",
    bans: ["Poppy", "Diana", "Lulu", "Caitlyn", "Sejuani", "Naafiri"],
    timeAzul: {
      nome: "Time Azul",
      placarSerie: 1,
      abatesTotais: 38,
      venceu: true,
      jogadores: [
        { nick: "Chico",    rota: "TOP",    campeao: "Pantheon", k: 3,  d: 2, a: 5,  cs: 236, visao: 14, dano: 9778,  firstBlood: false },
        { nick: "Pancada",  rota: "JUNGLE", campeao: "Ivern",    k: 1,  d: 1, a: 12, cs: 115, visao: 14, dano: 2121,  firstBlood: false },
        { nick: "Deimos",   rota: "MID",    campeao: "LeBlanc",  k: 10, d: 2, a: 6,  cs: 102, visao: 16, dano: 18003, firstBlood: false },
        { nick: "Jotaeme",  rota: "ADC",    campeao: "Yunara",   k: 21, d: 1, a: 7,  cs: 236, visao: 12, dano: 39293, firstBlood: true  },
        { nick: "Kall",     rota: "SUP",    campeao: "Yuumi",    k: 3,  d: 0, a: 26, cs: 13,  visao: 19, dano: 5344,  firstBlood: false }
      ]
    },
    timeVermelho: {
      nome: "Time Vermelho",
      placarSerie: 0,
      abatesTotais: 5,
      venceu: false,
      jogadores: [
        { nick: "China",    rota: "TOP",    campeao: "Gangplank",    k: 1, d: 5,  a: 1, cs: 99, visao: 12, dano: 11446, firstBlood: false },
        { nick: "Galado",   rota: "JUNGLE", campeao: "Briar",        k: 2, d: 10, a: 2, cs: 96, visao: 14, dano: 8601,  firstBlood: false },
        { nick: "Igor",     rota: "MID",    campeao: "Galio",        k: 2, d: 5,  a: 2, cs: 93, visao: 12, dano: 7358,  firstBlood: false },
        { nick: "Ryan",     rota: "ADC",    campeao: "Aurelion Sol", k: 0, d: 11, a: 1, cs: 99, visao: 8,  dano: 4304,  firstBlood: false },
        { nick: "Leuxz",    rota: "SUP",    campeao: "Cho'Gath",     k: 0, d: 7,  a: 0, cs: 17, visao: 10, dano: 1114,  firstBlood: false }
      ]
    }
  },
  {
    id: "13",
    titulo: "Jogo 9",
    data: "06/12/2026",
    formato: "PARTIDA ÚNICA",
    duracao: "39:12",
    mvp: "Galado",
    bans: ["Yuumi", "Sivir", "Malphite", "Lulu", "Yunara", "Seraphine", "Sylas", "Katarina", "Samira"],
    timeAzul: {
      nome: "Time Azul",
      placarSerie: 1,
      abatesTotais: 40,
      venceu: true,
      jogadores: [
        { nick: "Galado",   rota: "TOP",    campeao: "Vayne",   k: 15, d: 8, a: 1,  cs: 318, visao: 31 },
        { nick: "Complete", rota: "JUNGLE", campeao: "Viego",   k: 10, d: 7, a: 11, cs: 228, visao: 16 },
        { nick: "China",    rota: "MID",    campeao: "Ryze",    k: 3,  d: 10,a: 5,  cs: 251, visao: 34 },
        { nick: "Complete", rota: "ADC",    campeao: "Kai'sa",  k: 12, d: 6, a: 13, cs: 343, visao: 59 },
        { nick: "Kall",     rota: "SUP",    campeao: "Morgana", k: 0,  d: 7, a: 21, cs: 46,  visao: 77 }
      ]
    },
    timeVermelho: {
      nome: "Time Vermelho",
      placarSerie: 0,
      abatesTotais: 38,
      venceu: false,
      jogadores: [
        { nick: "Ryan",     rota: "TOP",    campeao: "Tahm Kench", k: 4,  d: 9,  a: 5,  cs: 149, visao: 54 },
        { nick: "Complete", rota: "JUNGLE", campeao: "Zed",        k: 20, d: 6,  a: 5,  cs: 331, visao: 47 },
        { nick: "Jotaeme",  rota: "MID",    campeao: "LeBlanc",    k: 12, d: 7,  a: 6,  cs: 266, visao: 38 },
        { nick: "Complete", rota: "ADC",    campeao: "Caitlyn",    k: 2,  d: 7,  a: 6,  cs: 316, visao: 40 },
        { nick: "Leuxz",    rota: "SUP",    campeao: "Karma",      k: 0,  d: 11, a: 11, cs: 32,  visao: 32 }
      ]
    }
  },
  {
    id: "14",
    titulo: "X1: Jotaeme vs Leuxz",
    data: "08/12/2026",
    formato: "MELHOR DE UM (MD1)",
    duracao: "O Suficiente",
    mvp: "Jotaeme",
    bans: [],
    timeAzul: {
      nome: "Jotaeme",
      placarSerie: 1,
      abatesTotais: 1,
      venceu: true,
      jogadores: [
        { nick: "Jotaeme", rota: "SOLO", campeao: "LeBlanc", k: 1, d: 0, a: 0, cs: 0, visao: 0 }
      ]
    },
    timeVermelho: {
      nome: "Leuxz",
      placarSerie: 0,
      abatesTotais: 0,
      venceu: false,
      jogadores: [
        { nick: "Leuxz", rota: "SOLO", campeao: "Yasuo", k: 0, d: 1, a: 0, cs: 0, visao: 0 }
      ]
    }
  },
  {
    id: "15",
    titulo: "X1: Kall vs Leuxz",
    data: "08/12/2026",
    formato: "MELHOR DE FDS (JOGARAM MAIS DE 4)",
    duracao: "O Suficiente",
    mvp: "Leuxz",
    bans: [],
    timeAzul: {
      nome: "Kall",
      placarSerie: 1,
      abatesTotais: 1,
      venceu: false,
      jogadores: [
        { nick: "Kall", rota: "SOLO", campeao: "Warwick, Caitlyn, Naafiri, Malphite", k: 1, d: 3, a: 0, cs: 0, visao: 0 }
      ]
    },
    timeVermelho: {
      nome: "Leuxz",
      placarSerie: 3,
      abatesTotais: 3,
      venceu: true,
      jogadores: [
        { nick: "Leuxz", rota: "SOLO", campeao: "Annie, Vex, Aurora, Veigar", k: 3, d: 1, a: 0, cs: 0, visao: 0 }
      ]
    }
  },
  {
    id: "19",
    titulo: "X1: Jotaeme vs Galado",
    data: "08/12/2026",
    formato: "MELHOR DE CINCO (MD5)",
    duracao: "O Suficiente",
    mvp: "Jotaeme",
    bans: [],
    timeAzul: {
      nome: "Jotaeme",
      placarSerie: 3,
      abatesTotais: 3,
      venceu: true,
      jogadores: [
        { nick: "Jotaeme", rota: "SOLO", campeao: "LeBlanc, Sett, Akali", k: 3, d: 0, a: 0, cs: 0, visao: 0 }
      ]
    },
    timeVermelho: {
      nome: "Galado",
      placarSerie: 0,
      abatesTotais: 0,
      venceu: false,
      jogadores: [
        { nick: "Galado", rota: "SOLO", campeao: "Zed, Gangplank, Yasuo", k: 0, d: 3, a: 0, cs: 0, visao: 0 }
      ]
    }
  },
  {
    id: "22",
    titulo: "X1: Galado vs Chico",
    data: "08/12/2026",
    formato: "MELHOR DE CINCO (MD5)",
    duracao: "O Suficiente",
    mvp: "Galado",
    bans: [],
    timeAzul: {
      nome: "Galado",
      placarSerie: 3,
      abatesTotais: 3,
      venceu: true,
      jogadores: [
        { nick: "Galado", rota: "SOLO", campeao: "Ryze, Ambessa, Gangplank", k: 3, d: 0, a: 0, cs: 0, visao: 0 }
      ]
    },
    timeVermelho: {
      nome: "Chico",
      placarSerie: 0,
      abatesTotais: 0,
      venceu: false,
      jogadores: [
        { nick: "Chico", rota: "SOLO", campeao: "Akali, Pantheon, Zed", k: 0, d: 3, a: 0, cs: 0, visao: 0 }
      ]
    }
  },
  {
    id: "25",
    titulo: "X1 Histórico (30:53 · 4 Torres): Pancada vs Kall",
    data: "08/12/2026",
    formato: "X1",
    duracao: "30:53",
    mvp: "Pancada",
    bans: [],
    timeAzul: {
      nome: "Pancada",
      placarSerie: 1,
      abatesTotais: 1,
      venceu: true,
      jogadores: [
        { nick: "Pancada", rota: "SOLO", campeao: "Galio", k: 1, d: 0, a: 0, cs: 0, visao: 0 }
      ]
    },
    timeVermelho: {
      nome: "Kall",
      placarSerie: 0,
      abatesTotais: 0,
      venceu: false,
      jogadores: [
        { nick: "Kall", rota: "SOLO", campeao: "Naafiri", k: 0, d: 1, a: 0, cs: 0, visao: 0 }
      ]
    }
  },
  {
    id: "26",
    titulo: "X1: Jotaeme vs Chico",
    data: "08/12/2026",
    formato: "MELHOR DE CINCO (MD5)",
    duracao: "O Suficiente",
    mvp: "Chico",
    bans: [],
    timeAzul: {
      nome: "Jotaeme",
      placarSerie: 0,
      abatesTotais: 0,
      venceu: false,
      jogadores: [
        { nick: "Jotaeme", rota: "SOLO", campeao: "Yone, Sylas, Kalista", k: 0, d: 3, a: 0, cs: 0, visao: 0 }
      ]
    },
    timeVermelho: {
      nome: "Chico",
      placarSerie: 3,
      abatesTotais: 3,
      venceu: true,
      jogadores: [
        { nick: "Chico", rota: "SOLO", campeao: "Renekton, Akali, Lucian", k: 3, d: 0, a: 0, cs: 0, visao: 0 }
      ]
    }
  },
  {
    id: "28",
    titulo: "X1: Jotaeme vs Deimos",
    data: "08/12/2026",
    formato: "MELHOR DE CINCO (MD5)",
    duracao: "O Suficiente",
    mvp: "Deimos",
    bans: [],
    timeAzul: {
      nome: "Jotaeme",
      placarSerie: 0,
      abatesTotais: 0,
      venceu: false,
      jogadores: [
        { nick: "Jotaeme", rota: "SOLO", campeao: "LeBlanc, Yone, Volibear", k: 0, d: 3, a: 0, cs: 0, visao: 0 }
      ]
    },
    timeVermelho: {
      nome: "Deimos",
      placarSerie: 3,
      abatesTotais: 3,
      venceu: true,
      jogadores: [
        { nick: "Deimos", rota: "SOLO", campeao: "Irelia, Akali, Zed", k: 3, d: 0, a: 0, cs: 0, visao: 0 }
      ]
    }
  },
  {
    id: "32",
    titulo: "X1: Galado vs Deimos",
    data: "08/12/2026",
    formato: "MELHOR DE TRÊS (MD3)",
    duracao: "O Suficiente",
    mvp: "Galado",
    bans: [],
    timeAzul: {
      nome: "Galado",
      placarSerie: 2,
      abatesTotais: 2,
      venceu: true,
      jogadores: [
        { nick: "Galado", rota: "SOLO", campeao: "Ezreal, Ahri, Diana", k: 2, d: 1, a: 0, cs: 0, visao: 0 }
      ]
    },
    timeVermelho: {
      nome: "Deimos",
      placarSerie: 1,
      abatesTotais: 1,
      venceu: false,
      jogadores: [
        { nick: "Deimos", rota: "SOLO", campeao: "LeBlanc, Twisted Fate, Qiyana", k: 1, d: 2, a: 0, cs: 0, visao: 0 }
      ]
    }
  },
  {
    id: "33",
    titulo: "X1: Jotaeme vs China",
    data: "08/12/2026",
    formato: "MELHOR DE CINCO (MD5)",
    duracao: "O Suficiente",
    mvp: "Jotaeme",
    bans: [],
    timeAzul: {
      nome: "Jotaeme",
      placarSerie: 3,
      abatesTotais: 3,
      venceu: true,
      jogadores: [
        { nick: "Jotaeme", rota: "SOLO", campeao: "LeBlanc, Akali, Yone", k: 3, d: 0, a: 0, cs: 0, visao: 0 }
      ]
    },
    timeVermelho: {
      nome: "China",
      placarSerie: 0,
      abatesTotais: 0,
      venceu: false,
      jogadores: [
        { nick: "China", rota: "SOLO", campeao: "Qiyana, Azir, Zed", k: 0, d: 3, a: 0, cs: 0, visao: 0 }
      ]
    }
  },
  {
    id: "34",
    titulo: "X1: Jotaeme vs Ryan",
    data: "08/12/2026",
    formato: "MELHOR DE CINCO (MD5)",
    duracao: "O Suficiente",
    mvp: "Jotaeme",
    bans: [],
    timeAzul: {
      nome: "Jotaeme",
      placarSerie: 3,
      abatesTotais: 3,
      venceu: true,
      jogadores: [
        { nick: "Jotaeme", rota: "SOLO", campeao: "Lux, Mel, LeBlanc, Sylas", k: 3, d: 1, a: 0, cs: 0, visao: 0 }
      ]
    },
    timeVermelho: {
      nome: "Ryan",
      placarSerie: 1,
      abatesTotais: 1,
      venceu: false,
      jogadores: [
        { nick: "Ryan", rota: "SOLO", campeao: "Akali, Ekko, Zed, Lux", k: 1, d: 3, a: 0, cs: 0, visao: 0 }
      ]
    }
  },
  {
    id: "35",
    titulo: "X1: Leuxz vs Chico",
    data: "12/12/2026",
    formato: "MELHOR DE TRÊS (MD3)",
    duracao: "O Suficiente",
    mvp: "Leuxz",
    bans: [],
    timeAzul: {
      nome: "Leuxz",
      placarSerie: 2,
      abatesTotais: 2,
      venceu: true,
      jogadores: [
        { nick: "Leuxz", rota: "SOLO", campeao: "Volibear, Vex, Annie", k: 2, d: 1, a: 0, cs: 0, visao: 0 }
      ]
    },
    timeVermelho: {
      nome: "Chico",
      placarSerie: 1,
      abatesTotais: 1,
      venceu: false,
      jogadores: [
        { nick: "Chico", rota: "SOLO", campeao: "Akali, Zed, Yasuo", k: 1, d: 2, a: 0, cs: 0, visao: 0 }
      ]
    }
  },
  {
    id: "36",
    titulo: "X1: Jotaeme vs Leuxz",
    data: "12/12/2026",
    formato: "MELHOR DE TRÊS (MD3)",
    duracao: "O Suficiente",
    mvp: "Jotaeme",
    bans: [],
    timeAzul: {
      nome: "Jotaeme",
      placarSerie: 2,
      abatesTotais: 2,
      venceu: true,
      jogadores: [
        { nick: "Jotaeme", rota: "SOLO", campeao: "Malzahar, LeBlanc", k: 2, d: 0, a: 0, cs: 0, visao: 0 }
      ]
    },
    timeVermelho: {
      nome: "Leuxz",
      placarSerie: 0,
      abatesTotais: 0,
      venceu: false,
      jogadores: [
        { nick: "Leuxz", rota: "SOLO", campeao: "Vex, Annie", k: 0, d: 2, a: 0, cs: 0, visao: 0 }
      ]
    }
  },
  {
    id: "37",
    titulo: "X1: Leuxz vs Igor",
    data: "12/12/2026",
    formato: "MELHOR DE UM (MD1)",
    duracao: "O Suficiente",
    mvp: "Igor",
    bans: [],
    timeAzul: {
      nome: "Leuxz",
      placarSerie: 0,
      abatesTotais: 0,
      venceu: false,
      jogadores: [
        { nick: "Leuxz", rota: "SOLO", campeao: "Aurora", k: 0, d: 1, a: 0, cs: 0, visao: 0 }
      ]
    },
    timeVermelho: {
      nome: "Igor",
      placarSerie: 1,
      abatesTotais: 1,
      venceu: true,
      jogadores: [
        { nick: "Igor", rota: "SOLO", campeao: "Yasuo", k: 1, d: 0, a: 0, cs: 0, visao: 0 }
      ]
    }
  },
  {
    id: "38",
    titulo: "X1: Chico vs Jotaeme",
    data: "12/12/2026",
    formato: "MELHOR DE CINCO (MD5)",
    duracao: "O Suficiente",
    mvp: "Jotaeme",
    bans: [],
    timeAzul: {
      nome: "Chico",
      placarSerie: 0,
      abatesTotais: 0,
      venceu: false,
      jogadores: [
        { nick: "Chico", rota: "SOLO", campeao: "Renekton, Pantheon, Rumble", k: 0, d: 3, a: 0, cs: 0, visao: 0 }
      ]
    },
    timeVermelho: {
      nome: "Jotaeme",
      placarSerie: 3,
      abatesTotais: 3,
      venceu: true,
      jogadores: [
        { nick: "Jotaeme", rota: "SOLO", campeao: "Jax, Volibear, Zaahen", k: 3, d: 0, a: 0, cs: 0, visao: 0 }
      ]
    }
  },
  {
    id: "39",
    titulo: "X1: Val vs Leuxz",
    data: "12/12/2026",
    formato: "MELHOR DE UM (MD1)",
    duracao: "O Suficiente",
    mvp: "Val",
    bans: [],
    timeAzul: {
      nome: "Val",
      placarSerie: 1,
      abatesTotais: 1,
      venceu: true,
      jogadores: [
        { nick: "Val", rota: "SOLO", campeao: "Seraphine", k: 1, d: 0, a: 0, cs: 0, visao: 0 }
      ]
    },
    timeVermelho: {
      nome: "Leuxz",
      placarSerie: 0,
      abatesTotais: 0,
      venceu: false,
      jogadores: [
        { nick: "Leuxz", rota: "SOLO", campeao: "Locke", k: 0, d: 1, a: 0, cs: 0, visao: 0 }
      ]
    }
  },
  {
    id: "40",
    titulo: "Jogo 10",
    data: "12/12/2026",
    formato: "PARTIDA ÚNICA",
    duracao: "22:42",
    mvp: "Jotaeme",
    bans: ["Vayne", "Warwick", "Irelia", "LeBlanc", "Ambessa", "Rell", "Yasuo", "Volibear", "Brian", "Seraphine"],
    timeAzul: {
      nome: "Time Azul",
      placarSerie: 1,
      abatesTotais: 38,
      venceu: true,
      jogadores: [
        { nick: "Chico",    rota: "TOP",    campeao: "Pantheon", k: 5,  d: 2, a: 6,  cs: 152, visao: 25, dano: 14960, firstBlood: false },
        { nick: "Jotaeme",  rota: "JUNGLE", campeao: "Vi",       k: 16, d: 3, a: 7,  cs: 195, visao: 44, dano: 26272, firstBlood: false },
        { nick: "Complete", rota: "MID",    campeao: "Vladimir", k: 4,  d: 3, a: 5,  cs: 190, visao: 16, dano: 20238, firstBlood: false },
        { nick: "Igor",     rota: "ADC",    campeao: "Jhin",     k: 7,  d: 1, a: 15, cs: 152, visao: 14, dano: 20283, firstBlood: true  },
        { nick: "Val",      rota: "SUP",    campeao: "Lulu",     k: 3,  d: 3, a: 14, cs: 23,  visao: 46, dano: 4131,  firstBlood: false }
      ]
    },
    timeVermelho: {
      nome: "Time Vermelho",
      placarSerie: 0,
      abatesTotais: 14,
      venceu: false,
      jogadores: [
        { nick: "Complete", rota: "TOP",    campeao: "Garen",  k: 5, d: 4,  a: 0, cs: 178, visao: 26, dano: 9686,  firstBlood: false },
        { nick: "Kall",     rota: "JUNGLE", campeao: "Naafiri",k: 2, d: 10, a: 1, cs: 108, visao: 15, dano: 6305,  firstBlood: false },
        { nick: "Deimos",   rota: "MID",    campeao: "Zed",    k: 4, d: 4,  a: 1, cs: 156, visao: 15, dano: 18947, firstBlood: false },
        { nick: "Galado",   rota: "ADC",    campeao: "Yurana", k: 1, d: 10, a: 3, cs: 164, visao: 16, dano: 13054, firstBlood: false },
        { nick: "Leuxz",    rota: "SUP",    campeao: "Yuumi",  k: 2, d: 7,  a: 4, cs: 0,   visao: 26, dano: 3168,  firstBlood: false }
      ]
    }
  },
  {
    id: "41",
    titulo: "Jogo 11",
    data: "13/12/2026",
    formato: "PARTIDA ÚNICA",
    duracao: "28:28",
    mvp: "Deimos",
    bans: [],
    timeAzul: {
      nome: "Time Azul",
      placarSerie: 0,
      abatesTotais: 17,
      venceu: false,
      jogadores: [
        { nick: "Kall",     rota: "TOP",    campeao: "Gragas",       k: 1, d: 5, a: 8,  cs: 106, visao: 18, dano: 7454,  firstBlood: false },
        { nick: "Leuxz",    rota: "JUNGLE", campeao: "Cho'Gath",     k: 4, d: 8, a: 3,  cs: 118, visao: 21, dano: 9893,  firstBlood: false },
        { nick: "Complete", rota: "MID",    campeao: "Aurelion Sol", k: 2, d: 7, a: 5,  cs: 175, visao: 14, dano: 16052, firstBlood: false },
        { nick: "Jotaeme",  rota: "ADC",    campeao: "Samira",       k: 8, d: 9, a: 4,  cs: 239, visao: 23, dano: 23442, firstBlood: false },
        { nick: "Val",      rota: "SUP",    campeao: "Rell",         k: 2, d: 9, a: 13, cs: 35,  visao: 59, dano: 10646, firstBlood: false }
      ]
    },
    timeVermelho: {
      nome: "Time Vermelho",
      placarSerie: 1,
      abatesTotais: 38,
      venceu: true,
      jogadores: [
        { nick: "Galado",   rota: "TOP",    campeao: "Kalista",  k: 6,  d: 5, a: 4,  cs: 231, visao: 30, dano: 22460, firstBlood: false },
        { nick: "Chico",    rota: "JUNGLE", campeao: "Nocturne", k: 5,  d: 2, a: 11, cs: 192, visao: 30, dano: 11646, firstBlood: false },
        { nick: "Deimos",   rota: "MID",    campeao: "Yone",     k: 10, d: 2, a: 11, cs: 235, visao: 31, dano: 37017, firstBlood: false },
        { nick: "Igor",     rota: "ADC",    campeao: "Yasuo",    k: 14, d: 6, a: 12, cs: 178, visao: 21, dano: 28488, firstBlood: true  },
        { nick: "Complete", rota: "SUP",    campeao: "Lux",      k: 3,  d: 2, a: 22, cs: 58,  visao: 85, dano: 22547, firstBlood: false }
      ]
    }
  },
  {
    id: "42",
    titulo: "Jogo 12",
    data: "13/12/2026",
    formato: "PARTIDA ÚNICA",
    duracao: "31:58",
    mvp: "Jotaeme",
    bans: ["Vayne", "Warwick", "Irelia", "Gangplank", "Twisted Fate", "Volibear", "Sivir", "Ambessa", "Rumble", "Vladimir"],
    timeAzul: {
      nome: "Time Azul",
      placarSerie: 1,
      abatesTotais: 42,
      venceu: true,
      jogadores: [
        { nick: "Chico",      rota: "TOP",    campeao: "Akali", k: 8,  d: 5, a: 7,  cs: 135, visao: 41, dano: 22997, firstBlood: false },
        { nick: "Carolzinha", rota: "JUNGLE", campeao: "Quinn", k: 19, d: 2, a: 11, cs: 251, visao: 35, dano: 41245, firstBlood: true  },
        { nick: "Jotaeme",    rota: "MID",    campeao: "Ahri",  k: 14, d: 1, a: 9,  cs: 285, visao: 51, dano: 38719, firstBlood: false },
        { nick: "Igor",       rota: "ADC",    campeao: "Nilah", k: 4,  d: 3, a: 14, cs: 189, visao: 25, dano: 11889, firstBlood: false },
        { nick: "Leuxz",      rota: "SUP",    campeao: "Lux",   k: 7,  d: 5, a: 8,  cs: 33,  visao: 14, dano: 10614, firstBlood: false }
      ]
    },
    timeVermelho: {
      nome: "Time Vermelho",
      placarSerie: 0,
      abatesTotais: 16,
      venceu: false,
      jogadores: [
        { nick: "Galado",   rota: "TOP",    campeao: "Heimerdinger", k: 4, d: 10, a: 0, cs: 208, visao: 36, dano: 34455, firstBlood: false },
        { nick: "Kall",     rota: "JUNGLE", campeao: "Evelynn",      k: 2, d: 11, a: 1, cs: 128, visao: 18, dano: 6867,  firstBlood: false },
        { nick: "Complete", rota: "MID",    campeao: "Jayce",        k: 5, d: 9,  a: 2, cs: 252, visao: 19, dano: 32578, firstBlood: false },
        { nick: "Deimos",   rota: "ADC",    campeao: "Tristana",     k: 5, d: 12, a: 0, cs: 202, visao: 23, dano: 25212, firstBlood: false },
        { nick: "Val",      rota: "SUP",    campeao: "Soraka",       k: 0, d: 10, a: 6, cs: 20,  visao: 82, dano: 5790,  firstBlood: false }
      ]
    }
  },
  {
    id: "43",
    titulo: "X1: Ryan vs Jotaeme",
    data: "13/12/2026",
    formato: "MELHOR DE TRÊS (MD3)",
    duracao: "O Suficiente",
    mvp: "Jotaeme",
    bans: [],
    timeAzul: {
      nome: "Ryan",
      placarSerie: 0,
      abatesTotais: 0,
      venceu: false,
      jogadores: [
        { nick: "Ryan", rota: "SOLO", campeao: "Ekko, Annie", k: 0, d: 2, a: 0, cs: 0, visao: 0 }
      ]
    },
    timeVermelho: {
      nome: "Jotaeme",
      placarSerie: 2,
      abatesTotais: 2,
      venceu: true,
      jogadores: [
        { nick: "Jotaeme", rota: "SOLO", campeao: "Aurora, LeBlanc", k: 2, d: 0, a: 0, cs: 0, visao: 0 }
      ]
    }
  },
  {
    id: "44",
    titulo: "Jogo 13",
    data: "13/12/2026",
    formato: "PARTIDA ÚNICA",
    duracao: "26:10",
    mvp: "Jotaeme",
    bans: ["Yasuo", "Irelia", "Warwick", "Mordekaiser", "Lux", "Pantheon", "Yunara", "Samira", "Renekton", "Sett"],
    timeAzul: {
      nome: "Time Azul",
      placarSerie: 1,
      abatesTotais: 51,
      venceu: true,
      jogadores: [
        { nick: "Chico",    rota: "TOP",    campeao: "Rumble",  k: 11, d: 3, a: 0,  cs: 193, visao: 23, dano: 22681, firstBlood: false },
        { nick: "Complete", rota: "JUNGLE", campeao: "Ivern",   k: 1,  d: 4, a: 0,  cs: 117, visao: 13, dano: 4689,  firstBlood: false },
        { nick: "Complete", rota: "MID",    campeao: "Galio",   k: 7,  d: 0, a: 8,  cs: 153, visao: 15, dano: 20803, firstBlood: false },
        { nick: "Jotaeme",  rota: "ADC",    campeao: "Jhin",    k: 16, d: 6, a: 7,  cs: 175, visao: 24, dano: 27953, firstBlood: true  },
        { nick: "Ryan",     rota: "SUP",    campeao: "Morgana", k: 3,  d: 6, a: 14, cs: 33,  visao: 61, dano: 11022, firstBlood: false }
      ]
    },
    timeVermelho: {
      nome: "Time Vermelho",
      placarSerie: 0,
      abatesTotais: 18,
      venceu: false,
      jogadores: [
        { nick: "Matheus",  rota: "TOP",    campeao: "Malphite", k: 0, d: 9, a: 3, cs: 131, visao: 23, dano: 5732,  firstBlood: false },
        { nick: "Kall",     rota: "JUNGLE", campeao: "Naafiri",  k: 8, d: 7, a: 4, cs: 142, visao: 27, dano: 12436, firstBlood: false },
        { nick: "Deimos",   rota: "MID",    campeao: "Ezreal",   k: 7, d: 5, a: 2, cs: 124, visao: 24, dano: 23414, firstBlood: false },
        { nick: "Igor",     rota: "ADC",    campeao: "Yone",     k: 1, d: 8, a: 6, cs: 141, visao: 20, dano: 10970, firstBlood: false },
        { nick: "Complete", rota: "SUP",    campeao: "Milio",    k: 2, d: 9, a: 7, cs: 25,  visao: 56, dano: 3780,  firstBlood: false }
      ]
    }
  },
  {
    id: "45",
    titulo: "Jogo 14",
    data: "13/12/2026",
    formato: "PARTIDA ÚNICA",
    duracao: "23:49",
    mvp: "Jotaeme",
    bans: ["Lucian", "Warwick", "Cho'gath", "Kai'sa", "Jinx", "Samira", "Volibear", "Yuumi", "Malzahar", "Zed"],
    timeAzul: {
      nome: "Time Azul",
      placarSerie: 1,
      abatesTotais: 34,
      venceu: true,
      jogadores: [
        { nick: "Complete", rota: "TOP",    campeao: "Fiora",  k: 5,  d: 4, a: 8,  cs: 163, visao: 18, dano: 17385, firstBlood: false },
        { nick: "Complete", rota: "JUNGLE", campeao: "Skarner",k: 5,  d: 3, a: 11, cs: 153, visao: 10, dano: 14779, firstBlood: false },
        { nick: "Jão",      rota: "MID",    campeao: "Lux",    k: 6,  d: 4, a: 7,  cs: 150, visao: 21, dano: 15445, firstBlood: false },
        { nick: "Jotaeme",  rota: "ADC",    campeao: "Yunara", k: 14, d: 4, a: 7,  cs: 245, visao: 22, dano: 44036, firstBlood: false },
        { nick: "Yuna",     rota: "SUP",    campeao: "Lulu",   k: 2,  d: 0, a: 6,  cs: 13,  visao: 24, dano: 4081,  firstBlood: false }
      ]
    },
    timeVermelho: {
      nome: "Time Vermelho",
      placarSerie: 0,
      abatesTotais: 14,
      venceu: false,
      jogadores: [
        { nick: "Leuxz",   rota: "TOP",    campeao: "Malphite", k: 0, d: 6, a: 6, cs: 132, visao: 14, dano: 13432, firstBlood: false },
        { nick: "Kall",    rota: "JUNGLE", campeao: "Naafiri",  k: 2, d: 6, a: 4, cs: 103, visao: 10, dano: 9621,  firstBlood: false },
        { nick: "Ryan",    rota: "MID",    campeao: "Ekko",     k: 8, d: 9, a: 2, cs: 116, visao: 12, dano: 18621, firstBlood: true  },
        { nick: "Chico",   rota: "ADC",    campeao: "Ezreal",   k: 4, d: 4, a: 2, cs: 143, visao: 17, dano: 14550, firstBlood: false },
        { nick: "Matheus", rota: "SUP",    campeao: "Nautilus", k: 0, d: 7, a: 6, cs: 22,  visao: 31, dano: 2111,  firstBlood: false }
      ]
    }
  },
  {
    id: "46",
    titulo: "Jogo 15",
    data: "20/12/2026",
    formato: "PARTIDA ÚNICA",
    duracao: "31:22",
    mvp: "Jotaeme",
    bans: ["LeBlanc", "Kai'Sa", "Irelia", "Elise", "Samira", "Xerath", "Yasuo", "Jhin", "Malzahar", "Lucian"],
    timeAzul: {
      nome: "Time Azul",
      placarSerie: 1,
      abatesTotais: 46,
      venceu: true,
      jogadores: [
        { nick: "Chico",    rota: "TOP",    campeao: "Pantheon", k: 7,  d: 5,  a: 13, cs: 177, visao: 22, dano: 21110, firstBlood: false },
        { nick: "Jotaeme",  rota: "JUNGLE", campeao: "Ambessa",  k: 13, d: 6,  a: 18, cs: 241, visao: 33, dano: 42208, firstBlood: false },
        { nick: "Complete", rota: "MID",    campeao: "Ekko",     k: 11, d: 9,  a: 5,  cs: 154, visao: 22, dano: 24127, firstBlood: false },
        { nick: "Igor",     rota: "ADC",    campeao: "Yone",     k: 8,  d: 8,  a: 9,  cs: 198, visao: 28, dano: 16042, firstBlood: false },
        { nick: "Jão",      rota: "SUP",    campeao: "Lux",      k: 7,  d: 9,  a: 14, cs: 20,  visao: 67, dano: 16876, firstBlood: false }
      ]
    },
    timeVermelho: {
      nome: "Time Vermelho",
      placarSerie: 0,
      abatesTotais: 36,
      venceu: false,
      jogadores: [
        { nick: "Ryan",     rota: "TOP",    campeao: "Malphite", k: 11, d: 7,  a: 2,  cs: 208, visao: 33, dano: 23435, firstBlood: false },
        { nick: "Complete", rota: "JUNGLE", campeao: "Lee Sin",  k: 11, d: 15, a: 10, cs: 165, visao: 30, dano: 28292, firstBlood: true  },
        { nick: "Deimos",   rota: "MID",    campeao: "Zed",      k: 11, d: 11, a: 11, cs: 155, visao: 31, dano: 31411, firstBlood: false },
        { nick: "Complete", rota: "ADC",    campeao: "Sivir",    k: 3,  d: 8,  a: 9,  cs: 211, visao: 23, dano: 14875, firstBlood: false },
        { nick: "Leuxz",    rota: "SUP",    campeao: "Yuumi",    k: 0,  d: 5,  a: 14, cs: 4,   visao: 30, dano: 5360,  firstBlood: false }
      ]
    }
  },
  {
    id: "47",
    titulo: "Jogo 16",
    data: "20/12/2026",
    formato: "PARTIDA ÚNICA",
    duracao: "53:43",
    mvp: "Jotaeme",
    bans: ["Yasuo", "Ahri", "Irelia", "Sejuani", "Qiyana", "Xerath", "Samira", "Jinx", "Katarina", "Caitlyn"],
    timeAzul: {
      nome: "Time Azul",
      placarSerie: 1,
      abatesTotais: 68,
      venceu: true,
      jogadores: [
        { nick: "Chico",    rota: "TOP",    campeao: "Renekton", k: 11, d: 13, a: 16, cs: 269, visao: 36,  dano: 42857,  firstBlood: false },
        { nick: "Ryan",     rota: "JUNGLE", campeao: "Kayn",     k: 7,  d: 16, a: 18, cs: 285, visao: 39,  dano: 42583,  firstBlood: false },
        { nick: "Complete", rota: "MID",    campeao: "Teemo",    k: 12, d: 13, a: 24, cs: 340, visao: 33,  dano: 111545, firstBlood: false },
        { nick: "Jotaeme",  rota: "ADC",    campeao: "Jhin",     k: 36, d: 9,  a: 9,  cs: 422, visao: 43,  dano: 118170, firstBlood: false },
        { nick: "China",    rota: "SUP",    campeao: "Thresh",   k: 2,  d: 16, a: 29, cs: 29,  visao: 126, dano: 19831,  firstBlood: false }
      ]
    },
    timeVermelho: {
      nome: "Time Vermelho",
      placarSerie: 0,
      abatesTotais: 67,
      venceu: false,
      jogadores: [
        { nick: "Deimos",   rota: "TOP",    campeao: "Sett",   k: 8,  d: 17, a: 12, cs: 285, visao: 52, dano: 58128,  firstBlood: false },
        { nick: "Complete", rota: "JUNGLE", campeao: "Amumu",  k: 8,  d: 8,  a: 26, cs: 308, visao: 35, dano: 42008,  firstBlood: false },
        { nick: "Jão",      rota: "MID",    campeao: "Zyra",   k: 15, d: 14, a: 17, cs: 299, visao: 61, dano: 84284,  firstBlood: false },
        { nick: "Complete", rota: "ADC",    campeao: "Kai'Sa", k: 36, d: 14, a: 4,  cs: 440, visao: 62, dano: 132528, firstBlood: false },
        { nick: "Leuxz",    rota: "SUP",    campeao: "Milio",  k: 0,  d: 15, a: 37, cs: 40,  visao: 57, dano: 8066,   firstBlood: false }
      ]
    }
  },
  {
    id: "48",
    titulo: "X1: Deimos vs Ryan",
    data: "20/12/2026",
    formato: "MELHOR DE UM (MD1)",
    duracao: "O Suficiente",
    mvp: "Deimos",
    bans: [],
    timeAzul: {
      nome: "Deimos",
      placarSerie: 1,
      abatesTotais: 1,
      venceu: true,
      jogadores: [
        { nick: "Deimos", rota: "SOLO", campeao: "Irelia", k: 1, d: 0, a: 0, cs: 0, visao: 0 }
      ]
    },
    timeVermelho: {
      nome: "Ryan",
      placarSerie: 0,
      abatesTotais: 0,
      venceu: false,
      jogadores: [
        { nick: "Ryan", rota: "SOLO", campeao: "Ekko", k: 0, d: 1, a: 0, cs: 0, visao: 0 }
      ]
    }
  },
  {
    id: "49",
    titulo: "X1: Deimos vs Ryan",
    data: "20/12/2026",
    formato: "MELHOR DE TRÊS (MD3)",
    duracao: "O Suficiente",
    mvp: "Deimos",
    bans: [],
    timeAzul: {
      nome: "Deimos",
      placarSerie: 2,
      abatesTotais: 2,
      venceu: true,
      jogadores: [
        { nick: "Deimos", rota: "SOLO", campeao: "Zed", k: 2, d: 0, a: 0, cs: 0, visao: 0 }
      ]
    },
    timeVermelho: {
      nome: "Ryan",
      placarSerie: 0,
      abatesTotais: 0,
      venceu: false,
      jogadores: [
        { nick: "Ryan", rota: "SOLO", campeao: "Yone", k: 0, d: 2, a: 0, cs: 0, visao: 0 }
      ]
    }
  },
  {
    id: "50",
    titulo: "X1: Ryan vs Jão",
    data: "20/12/2026",
    formato: "MELHOR DE UM (MD1)",
    duracao: "O Suficiente",
    mvp: "Jão",
    bans: [],
    timeAzul: {
      nome: "Ryan",
      placarSerie: 0,
      abatesTotais: 0,
      venceu: false,
      jogadores: [
        { nick: "Ryan", rota: "SOLO", campeao: "Akali", k: 0, d: 1, a: 0, cs: 0, visao: 0 }
      ]
    },
    timeVermelho: {
      nome: "Jão",
      placarSerie: 1,
      abatesTotais: 1,
      venceu: true,
      jogadores: [
        { nick: "Jão", rota: "SOLO", campeao: "Lux", k: 1, d: 0, a: 0, cs: 0, visao: 0 }
      ]
    }
  },
  {
    id: "51",
    titulo: "X1: Deimos vs Jão",
    data: "20/12/2026",
    formato: "MELHOR DE UM (MD1)",
    duracao: "O Suficiente",
    mvp: "Jão",
    bans: [],
    timeAzul: {
      nome: "Deimos",
      placarSerie: 0,
      abatesTotais: 0,
      venceu: false,
      jogadores: [
        { nick: "Deimos", rota: "SOLO", campeao: "Locke", k: 0, d: 1, a: 0, cs: 0, visao: 0 }
      ]
    },
    timeVermelho: {
      nome: "Jão",
      placarSerie: 1,
      abatesTotais: 1,
      venceu: true,
      jogadores: [
        { nick: "Jão", rota: "SOLO", campeao: "Ahri", k: 1, d: 0, a: 0, cs: 0, visao: 0 }
      ]
    }
  },
  {
    id: "52",
    titulo: "X1: Deimos vs Ryan",
    data: "20/12/2026",
    formato: "MELHOR DE UM (MD1)",
    duracao: "O Suficiente",
    mvp: "Deimos",
    bans: [],
    timeAzul: {
      nome: "Deimos",
      placarSerie: 1,
      abatesTotais: 1,
      venceu: true,
      jogadores: [
        { nick: "Deimos", rota: "SOLO", campeao: "Sylas", k: 1, d: 0, a: 0, cs: 0, visao: 0 }
      ]
    },
    timeVermelho: {
      nome: "Ryan",
      placarSerie: 0,
      abatesTotais: 0,
      venceu: false,
      jogadores: [
        { nick: "Ryan", rota: "SOLO", campeao: "Jax", k: 0, d: 1, a: 0, cs: 0, visao: 0 }
      ]
    }
  },
  {
    id: "53",
    titulo: "X1: Jão vs Ryan",
    data: "20/12/2026",
    formato: "MELHOR DE UM (MD1)",
    duracao: "O Suficiente",
    mvp: "Jão",
    bans: [],
    timeAzul: {
      nome: "Jão",
      placarSerie: 1,
      abatesTotais: 1,
      venceu: true,
      jogadores: [
        { nick: "Jão", rota: "SOLO", campeao: "Zyra", k: 1, d: 0, a: 0, cs: 0, visao: 0 }
      ]
    },
    timeVermelho: {
      nome: "Ryan",
      placarSerie: 0,
      abatesTotais: 0,
      venceu: false,
      jogadores: [
        { nick: "Ryan", rota: "SOLO", campeao: "Aatrox", k: 0, d: 1, a: 0, cs: 0, visao: 0 }
      ]
    }
  },
  {
    id: "54",
    titulo: "X1: Deimos vs Jão",
    data: "20/12/2026",
    formato: "MELHOR DE UM (MD1)",
    duracao: "O Suficiente",
    mvp: "Jão",
    bans: [],
    timeAzul: {
      nome: "Deimos",
      placarSerie: 0,
      abatesTotais: 0,
      venceu: false,
      jogadores: [
        { nick: "Deimos", rota: "SOLO", campeao: "LeBlanc", k: 0, d: 1, a: 0, cs: 0, visao: 0 }
      ]
    },
    timeVermelho: {
      nome: "Jão",
      placarSerie: 1,
      abatesTotais: 1,
      venceu: true,
      jogadores: [
        { nick: "Jão", rota: "SOLO", campeao: "Neeko", k: 1, d: 0, a: 0, cs: 0, visao: 0 }
      ]
    }
  },
  {
    id: "55",
    titulo: "X1: Deimos vs Ryan",
    data: "20/12/2026",
    formato: "MELHOR DE UM (MD1)",
    duracao: "O Suficiente",
    mvp: "Deimos",
    bans: [],
    timeAzul: {
      nome: "Deimos",
      placarSerie: 1,
      abatesTotais: 1,
      venceu: true,
      jogadores: [
        { nick: "Deimos", rota: "SOLO", campeao: "Yasuo", k: 1, d: 0, a: 0, cs: 0, visao: 0 }
      ]
    },
    timeVermelho: {
      nome: "Ryan",
      placarSerie: 0,
      abatesTotais: 0,
      venceu: false,
      jogadores: [
        { nick: "Ryan", rota: "SOLO", campeao: "Vayne", k: 0, d: 1, a: 0, cs: 0, visao: 0 }
      ]
    }
  },
  {
    id: "56",
    titulo: "X1: Ryan vs Jão",
    data: "20/12/2026",
    formato: "MELHOR DE UM (MD1)",
    duracao: "O Suficiente",
    mvp: "Ryan",
    bans: [],
    timeAzul: {
      nome: "Ryan",
      placarSerie: 1,
      abatesTotais: 1,
      venceu: true,
      jogadores: [
        { nick: "Ryan", rota: "SOLO", campeao: "Yone", k: 1, d: 0, a: 0, cs: 0, visao: 0 }
      ]
    },
    timeVermelho: {
      nome: "Jão",
      placarSerie: 0,
      abatesTotais: 0,
      venceu: false,
      jogadores: [
        { nick: "Jão", rota: "SOLO", campeao: "Ahri", k: 0, d: 1, a: 0, cs: 0, visao: 0 }
      ]
    }
  },
  {
    id: "57",
    titulo: "X1: Deimos vs Ryan",
    data: "20/12/2026",
    formato: "MELHOR DE UM (MD1)",
    duracao: "O Suficiente",
    mvp: "Deimos",
    bans: [],
    timeAzul: {
      nome: "Deimos",
      placarSerie: 1,
      abatesTotais: 1,
      venceu: true,
      jogadores: [
        { nick: "Deimos", rota: "SOLO", campeao: "Twisted Fate", k: 1, d: 0, a: 0, cs: 0, visao: 0 }
      ]
    },
    timeVermelho: {
      nome: "Ryan",
      placarSerie: 0,
      abatesTotais: 0,
      venceu: false,
      jogadores: [
        { nick: "Ryan", rota: "SOLO", campeao: "Viego", k: 0, d: 1, a: 0, cs: 0, visao: 0 }
      ]
    }
  },
  {
    id: "58",
    titulo: "X1: Jão vs Leuxz",
    data: "20/12/2026",
    formato: "MELHOR DE UM (MD1)",
    duracao: "O Suficiente",
    mvp: "Jão",
    bans: [],
    timeAzul: {
      nome: "Jão",
      placarSerie: 1,
      abatesTotais: 1,
      venceu: true,
      jogadores: [
        { nick: "Jão", rota: "SOLO", campeao: "Ashe", k: 1, d: 0, a: 0, cs: 0, visao: 0 }
      ]
    },
    timeVermelho: {
      nome: "Leuxz",
      placarSerie: 0,
      abatesTotais: 0,
      venceu: false,
      jogadores: [
        { nick: "Leuxz", rota: "SOLO", campeao: "Vex", k: 0, d: 1, a: 0, cs: 0, visao: 0 }
      ]
    }
  }
];
