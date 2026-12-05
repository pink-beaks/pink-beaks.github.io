// Objectius de la temporada 2027. Per afegir-ne, copia el bloc de l'Oriol amb un altre nom.
// tipus: "birdies"  = birdies en una sola volta
//        "sota_par" = nombre de voltes individuals sota par (amb "marge": -5 compta les voltes de -5 o millor, és a dir 49 cops o menys)
//        "volta"    = fer una volta individual d'aquests cops o menys (p. ex. 60)
//        "proves"   = jugar totes les proves del calendari d'aquests tipus ("proves": ["Interclubs", "Rànquing individual"])
//        "manual"   = objectiu que s'actualitza a mà: "estat": "fet" o "no" (sense estat = pendent), "nota" = text que es mostra
//        "bogeys"   = fer una volta individual amb aquest nombre de bogeys o menys (forats de 4 cops o més; X = 6)
//        "camps_nous" = jugar en aquest nombre de camps on no s'havia jugat mai abans
//        "ranquing" = posició a Competicions Oficials de pitch.cat ("seccio" = nom de l'apartat), objectiu = posició màxima
//        "parelles" = millor volta de parelles respecte al par (p. ex. -10)
//        "hcp"      = arribar a aquest handicap
//        "voltes"   = nombre de torneigs jugats
window.PB_OBJECTIUS_ANY = "2027";
window.PB_OBJECTIUS = {
  "Oriol": [
    { "tipus": "birdies", "objectiu": 7, "text": "7 birdies en una volta" },
    { "tipus": "sota_par", "objectiu": 15, "text": "15 voltes sota par" },
    { "tipus": "parelles", "objectiu": -10, "text": "Volta en parelles de -10" }
  ],
  "Gery": [
    { "tipus": "sota_par", "objectiu": 3, "marge": -5, "text": "3 voltes de -5 individual" },
    { "tipus": "ranquing", "objectiu": 80, "seccio": "Millor Jugador de l'Any", "text": "Quedar dins el top 80 del rànquing individual" },
    { "tipus": "birdies", "objectiu": 10, "text": "10 birdies en una partida" }
  ],
  "Xoldi": [
    { "tipus": "sota_par", "objectiu": 3, "marge": -9, "text": "3 voltes de -9 individual" },
    { "tipus": "parelles", "objectiu": -12, "text": "Volta en parelles de -12" },
    { "tipus": "birdies", "objectiu": 12, "text": "12 birdies en una volta" }
  ],
  "Oscar": [
    { "tipus": "hcp", "objectiu": 7, "text": "Baixar a handicap 7" },
    { "tipus": "volta", "objectiu": 60, "text": "Una volta de 60" },
    { "tipus": "proves", "objectiu": 1, "proves": ["Interclubs", "Rànquing individual"], "text": "Jugar totes les proves d'Interclubs i Rànquing individual" }
  ],
  "Lopas": [
    { "tipus": "hcp", "objectiu": 7, "text": "Baixar a handicap 7" },
    { "tipus": "volta", "objectiu": 59, "text": "Una volta de 59" },
    { "tipus": "parelles", "objectiu": -4, "text": "Volta en parelles de -4" }
  ],
  "Leti": [
    { "tipus": "volta", "objectiu": 60, "text": "Una volta de 60" },
    { "tipus": "hcp", "objectiu": 9.5, "text": "Baixar a handicap 9,5" },
    { "tipus": "manual", "text": "Que les Pink Eagles no quedem últimes el primer any", "nota": "Es veurà al final de l'Interclubs femení" }
  ],
  "Silvia": [
    { "tipus": "manual", "text": "Conèixer gent i passar-m'ho bé" },
    { "tipus": "hcp", "objectiu": 18, "text": "Baixar de handicap almenys a 18" },
    { "tipus": "manual", "text": "Confiar en mi mateixa, no posar-me nerviosa i tenir una actitud positiva 😅" }
  ],
  "Raquel": [
    { "tipus": "hcp", "objectiu": 9.9, "text": "Aconseguir hcp single digit" },
    { "tipus": "parelles", "objectiu": 5, "text": "Aconseguir un +5 o millor en parelles" },
    { "tipus": "manual", "text": "Guanyar algun torneig de hcp" }
  ],
  "Mitzy": [
    { "tipus": "voltes", "objectiu": 7, "text": "Jugar 7 torneigs" },
    { "tipus": "manual", "text": "Guanyar una prova" },
    { "tipus": "camps_nous", "objectiu": 1, "text": "Jugar en un camp nou" }
  ],
  "Olga": [
    { "tipus": "hcp", "objectiu": 9.9, "text": "Baixar a handicap 9,9" },
    { "tipus": "camps_nous", "objectiu": 3, "text": "Jugar 3 camps nous" },
    { "tipus": "manual", "text": "Fer bones amistats" }
  ],
  "Parra": [
    { "tipus": "hcp", "objectiu": 4.5, "text": "Baixar a handicap 4,5" },
    { "tipus": "bogeys", "objectiu": 2, "text": "Fer una volta amb menys de 3 bogeys" },
    { "tipus": "birdies", "objectiu": 5, "text": "Fer una volta amb més de 4 birdies" }
  ]
};
