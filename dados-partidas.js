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
        { nick: "Jotaeme",  rota: "TOP",    campeao: "Xin Zhao",     k: 33, d: 12, a: 7,  cs: 325 },
        { nick: "Chico",    rota: "MID",    campeao: "Pantheon",     k: 14, d: 9,  a: 12, cs: 300 },
        { nick: "Complete", rota: "JUNGLE", campeao: "Lee Sin",      k: 16, d: 12, a: 13, cs: 265 },
        { nick: "China",    rota: "ADC",    campeao: "Akali",        k: 12, d: 17, a: 17, cs: 118 },
        { nick: "Ryan",     rota: "SUP",    campeao: "Camille",      k: 9,  d: 12, a: 15, cs: 74 }
      ]
    },
    timeVermelho: {
      nome: "Time Vermelho",
      placarSerie: 0,
      abatesTotais: 0,
      venceu: false,
      jogadores: [
        { nick: "Complete", rota: "MID",    campeao: "Aurelion Sol", k: 14, d: 10, a: 22, cs: 247 },
        { nick: "Kall",     rota: "ADC",    campeao: "Caitlyn",      k: 10, d: 18, a: 15, cs: 120 },
        { nick: "Max",      rota: "JUNGLE", campeao: "Udyr",         k: 4,  d: 23, a: 26, cs: 158 },
        { nick: "Leuxz",    rota: "SUP",    campeao: "Morgana",      k: 6,  d: 15, a: 21, cs: 34 },
        { nick: "Deimos",   rota: "TOP",    campeao: "Irelia",       k: 27, d: 18, a: 17, cs: 338 }
      ]
    }
  },
  {
    id: "2",
    titulo: "Jogo 2",
    data: "29/11/2026",
    formato: "PARTIDA ÚNICA",
    duracao: "34:34",
    mvp: "Jotaeme",
    bans: ["Yummi", "LeBlanc", "Zed", "Aatrox", "Warwick", "Yunara", "Ambessa", "Orianna", "Briar", "Blitzcrank"],
    timeAzul: {
      nome: "Time Azul",
      placarSerie: 0,
      abatesTotais: 0,
      venceu: false,
      jogadores: [
        { nick: "Ryan",     rota: "TOP",    campeao: "Malphite",     k: 5,  d: 7,  a: 12, cs: 242 },
        { nick: "Complete", rota: "JUNGLE", campeao: "Gwen",         k: 14, d: 9,  a: 11, cs: 239 },
        { nick: "Deimos",   rota: "MID",    campeao: "Mel",          k: 13, d: 8,  a: 4,  cs: 225 },
        { nick: "China",    rota: "ADC",    campeao: "Samira",       k: 1,  d: 11, a: 5,  cs: 134 },
        { nick: "Leuxz",    rota: "SUP",    campeao: "Lulu",         k: 1,  d: 10, a: 10, cs: 27 }
      ]
    },
    timeVermelho: {
      nome: "Time Vermelho",
      placarSerie: 1,
      abatesTotais: 0,
      venceu: true,
      jogadores: [
        { nick: "Jotaeme",  rota: "ADC",    campeao: "Jhin",         k: 11, d: 7,  a: 10, cs: 231 },
        { nick: "Chico",    rota: "TOP",    campeao: "Renekton",     k: 13, d: 6,  a: 6,  cs: 261 },
        { nick: "Pancada",  rota: "JUNGLE", campeao: "Rek'Sai",      k: 6,  d: 5,  a: 12, cs: 149 },
        { nick: "Galado",   rota: "MID",    campeao: "Yasuo",        k: 12, d: 9,  a: 9,  cs: 269 },
        { nick: "Kall",     rota: "SUP",    campeao: "Seraphine",    k: 3,  d: 7,  a: 19, cs: 35 }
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
        { nick: "Kall",     rota: "TOP",    campeao: "Warwick",      k: 2,  d: 8,  a: 14, cs: 188 },
        { nick: "Complete", rota: "JUNGLE", campeao: "Kayn",         k: 12, d: 10, a: 16, cs: 215 },
        { nick: "Deimos",   rota: "MID",    campeao: "Zed",          k: 15, d: 11, a: 13, cs: 221 },
        { nick: "Galado",   rota: "ADC",    campeao: "Kai'sa",       k: 13, d: 9,  a: 17, cs: 297 },
        { nick: "China",    rota: "SUP",    campeao: "Blitzcrank",   k: 1,  d: 14, a: 17, cs: 35 }
      ]
    },
    timeVermelho: {
      nome: "Time Vermelho",
      placarSerie: 0,
      abatesTotais: 0,
      venceu: false,
      jogadores: [
        { nick: "Jotaeme",  rota: "ADC",    campeao: "Xayah",        k: 30, d: 8,  a: 11, cs: 328 },
        { nick: "Chico",    rota: "MID",    campeao: "Lissandra",    k: 3,  d: 7,  a: 14, cs: 267 },
        { nick: "Pancada",  rota: "JUNGLE", campeao: "Sejuani",      k: 11, d: 6,  a: 20, cs: 185 },
        { nick: "Ryan",     rota: "SUP",    campeao: "Thresh",       k: 4,  d: 13, a: 31, cs: 30 },
        { nick: "Leuxz",    rota: "TOP",    campeao: "Heimerdinger", k: 4,  d: 9,  a: 7,  cs: 142 }
      ]
    }
  }
];