const partidasAram = [
  {
    id: "aram-1",
    titulo: "ARAM Personalizado #1",
    data: "18/12/2026",
    duracao: "00:00",
    mvp: "Deimos",
    timeAzul: {
      nome: "Time Azul",
      venceu: true,
      jogadores: [
        { nick: "Jotaeme", campeao: "K'Sante",  k: 8,  d: 11, a: 11, dano: 66357,  firstBlood: true },
        { nick: "Deimos",  campeao: "Cho'Gath", k: 22, d: 15, a: 9,  dano: 62601,  firstBlood: false },
        { nick: "Jão",     campeao: "Ornn",     k: 7,  d: 13, a: 13, dano: 29776,  firstBlood: false }
      ]
    },
    timeVermelho: {
      nome: "Time Vermelho",
      venceu: false,
      jogadores: [
        { nick: "Matheus", campeao: "Veigar",    k: 6,  d: 15, a: 20, dano: 62684,  firstBlood: false },
        { nick: "Galado",  campeao: "Seraphine", k: 11, d: 9,  a: 23, dano: 44203,  firstBlood: false },
        { nick: "Chico",   campeao: "Gwen",      k: 22, d: 13, a: 11, dano: 159120, firstBlood: false }
      ]
    }
  },
  {
    id: "aram-2",
    titulo: "ARAM Personalizado #2",
    data: "18/12/2026",
    duracao: "00:00",
    mvp: "Jotaeme",
    timeAzul: {
      nome: "Time Azul",
      venceu: true,
      jogadores: [
        { nick: "Galado",  campeao: "Gangplank", k: 10, d: 3,  a: 13, dano: 24772, firstBlood: false },
        { nick: "Deimos",  campeao: "Malphite",  k: 8,  d: 4,  a: 17, dano: 24404, firstBlood: false },
        { nick: "Jotaeme", campeao: "Qiyana",    k: 13, d: 5,  a: 11, dano: 26989, firstBlood: true }
      ]
    },
    timeVermelho: {
      nome: "Time Vermelho",
      venceu: false,
      jogadores: [
        { nick: "Matheus", campeao: "Tryndamere", k: 2, d: 11, a: 7, dano: 19663, firstBlood: false },
        { nick: "Chico",   campeao: "Ezreal",     k: 3, d: 11, a: 3, dano: 16174, firstBlood: false },
        { nick: "Jão",     campeao: "Rakan",      k: 7, d: 9,  a: 4, dano: 6767,  firstBlood: false }
      ]
    }
  },
  {
    id: "aram-3",
    titulo: "ARAM Personalizado #3",
    data: "18/12/2026",
    duracao: "00:00",
    mvp: "Deimos",
    timeAzul: {
      nome: "Time Azul",
      venceu: false,
      jogadores: [
        { nick: "Jão",     campeao: "Nami",    k: 7,  d: 9,  a: 21, dano: 29386, firstBlood: false },
        { nick: "Galado",  campeao: "Thresh",  k: 15, d: 9,  a: 11, dano: 67665, firstBlood: false },
        { nick: "Jotaeme", campeao: "Alistar", k: 10, d: 14, a: 18, dano: 60798, firstBlood: false }
      ]
    },
    timeVermelho: {
      nome: "Time Vermelho",
      venceu: true,
      jogadores: [
        { nick: "Matheus", campeao: "Sion",   k: 4,  d: 9,  a: 18, dano: 32947, firstBlood: false },
        { nick: "Chico",   campeao: "Neeko",  k: 11, d: 13, a: 11, dano: 39036, firstBlood: false },
        { nick: "Deimos",  campeao: "Garen",  k: 16, d: 11, a: 4,  dano: 52835, firstBlood: true }
      ]
    }
  },
  {
    id: "aram-4",
    titulo: "ARAM Personalizado #4",
    data: "18/12/2026",
    duracao: "00:00",
    mvp: "Jotaeme",
    timeAzul: {
      nome: "Time Azul",
      venceu: true,
      jogadores: [
        { nick: "Jotaeme", campeao: "Taliyah", k: 8,  d: 9,  a: 30, dano: 57673, firstBlood: false },
        { nick: "Deimos",  campeao: "Jax",     k: 19, d: 15, a: 15, dano: 51399, firstBlood: true },
        { nick: "Chico",   campeao: "Rumble",  k: 18, d: 11, a: 12, dano: 61333, firstBlood: false }
      ]
    },
    timeVermelho: {
      nome: "Time Vermelho",
      venceu: false,
      jogadores: [
        { nick: "Galado",  campeao: "Ryze",       k: 14, d: 17, a: 12, dano: 49387, firstBlood: false },
        { nick: "Jão",     campeao: "Blitzcrank", k: 7,  d: 15, a: 15, dano: 21584, firstBlood: false },
        { nick: "Matheus", campeao: "Skarner",    k: 10, d: 13, a: 13, dano: 29717, firstBlood: false }
      ]
    }
  },
  {
    id: "aram-5",
    titulo: "ARAM Personalizado #5",
    data: "15/12/2026",
    duracao: "20:26",
    mvp: "Jotaeme",
    timeAzul: {
      nome: "Time Azul",
      venceu: true,
      jogadores: [
        { nick: "Galado",  campeao: "Fiddlesticks", k: 9,  d: 10, a: 21, dano: 37551, firstBlood: false },
        { nick: "Jotaeme", campeao: "Samira",       k: 20, d: 10, a: 14, dano: 53187, firstBlood: false },
        { nick: "Deimos",  campeao: "Hecarim",      k: 12, d: 8,  a: 22, dano: 42871, firstBlood: false }
      ]
    },
    timeVermelho: {
      nome: "Time Vermelho",
      venceu: false,
      jogadores: [
        { nick: "Jão",     campeao: "Ahri",      k: 11, d: 12, a: 8,  dano: 31006, firstBlood: true },
        { nick: "Matheus", campeao: "Lissandra", k: 5,  d: 16, a: 14, dano: 24160, firstBlood: false },
        { nick: "Chico",   campeao: "Yorick",    k: 12, d: 13, a: 10, dano: 36247, firstBlood: false }
      ]
    }
  },
  {
    id: "aram-6",
    titulo: "ARAM Personalizado #6",
    data: "15/12/2026",
    duracao: "28:25",
    mvp: "Galado",
    timeAzul: {
      nome: "Time Azul",
      venceu: true,
      jogadores: [
        { nick: "Matheus", campeao: "Karthus", k: 7,  d: 18, a: 15, dano: 35242, firstBlood: false },
        { nick: "Galado",  campeao: "Yasuo",   k: 32, d: 15, a: 8,  dano: 80631, firstBlood: true },
        { nick: "Jotaeme", campeao: "Lux",     k: 11, d: 12, a: 24, dano: 55502, firstBlood: false }
      ]
    },
    timeVermelho: {
      nome: "Time Vermelho",
      venceu: false,
      jogadores: [
        { nick: "Chico",        campeao: "Caitlyn",      k: 12, d: 16, a: 16, dano: 35255, firstBlood: false },
        { nick: "Deimos",       campeao: "Kalista",      k: 16, d: 19, a: 20, dano: 56412, firstBlood: false },
        { nick: "Jão",          campeao: "Aurelion Sol", k: 17, d: 15, a: 16, dano: 40654, firstBlood: false }
      ]
    }
  }
];
