const bancoQuestoes = {
    facil: {
      unidade1: {
        titulo: "Unidade 1: Intro",
        questoes: [
          {
            id: 1,
            pergunta: 'Complete a frase: "Hello! My name __ John."',
            opcoes: ["am", "is", "are", "be"],
            correta: "B",
            explicacao: "Usamos 'is' para a terceira pessoa do singular (My name = it)."
          },
          {
            id: 2,
            pergunta: 'Qual é a resposta mais adequada para a pergunta: "How are you?"',
            opcoes: ["I am 25 years old.", "I am fine, thank you.", "I am from Brazil.", "Nice to meet you."],
            correta: "B",
            explicacao: "'I am fine, thank you' (Estou bem, obrigado) é a resposta padrão para 'Como vai você?'."
          },
          {
            id: 3,
            pergunta: "Se você encontra alguém às 8:00 da manhã, qual cumprimento deve usar?",
            opcoes: ["Good afternoon", "Good evening", "Good morning", "Good night"],
            correta: "C",
            explicacao: "'Good morning' é usado desde o amanhecer até o meio-dia."
          },
          {
            id: 4,
            pergunta: 'Como se diz "Prazer em conhecer você" em inglês?',
            opcoes: ["See you later", "Goodbye", "Nice to meet you", "What's up"],
            correta: "C",
            explicacao: "'Nice to meet you' é a expressão formal e comum para saudar alguém que se conhece pela primeira vez."
          },
          {
            id: 5,
            pergunta: 'Complete o diálogo:\nMary: "Goodbye, Peter!"\nPeter: "____!"',
            opcoes: ["Hello", "See you later", "Welcome", "Hi"],
            correta: "B",
            explicacao: "'See you later' (Até logo) combina com uma despedida."
          },
          {
            id: 6,
            pergunta: "Como você pergunta o nome de alguém de forma educada?",
            opcoes: ["How are you?", "What is your name?", "Where are you from?", "Goodbye."],
            correta: "B",
            explicacao: "'What is your name?' é a estrutura padrão para perguntar o nome."
          },
          {
            id: 7,
            pergunta: 'Complete a frase: "Nice to meet you." — "Nice to meet you, ____."',
            opcoes: ["too", "two", "to", "thank"],
            correta: "A",
            explicacao: "'Too' significa 'também' no final de frases de cortesia."
          },
          {
            id: 8,
            pergunta: "Qual opção abaixo é uma despedida informal?",
            opcoes: ["Hello", "Bye-bye", "Good morning", "Welcome"],
            correta: "B",
            explicacao: "'Bye-bye' é uma forma simples e informal de dizer tchau."
          },
          {
            id: 9,
            pergunta: 'Complete a frase: "Where __ you from?"',
            opcoes: ["am", "is", "are", "be"],
            correta: "C",
            explicacao: "O verbo 'to be' que acompanha o pronome 'you' é 'are'."
          },
          {
            id: 10,
            pergunta: 'Como se diz "De onde você é?" em inglês?',
            opcoes: ["Who are you?", "Where are you from?", "How old are you?", "What do you do?"],
            correta: "B",
            explicacao: "'Where are you from?' é usado para perguntar a origem ou nacionalidade de alguém."
          }
        ]
      },
      unidade2: {
        titulo: "Unidade 2: Alfabeto",
        questoes: [
          {
            id: 1,
            pergunta: "Qual das seguintes letras tem o som de /eɪ/ em inglês?",
            opcoes: ["E", "A", "I", "H"],
            correta: "B",
            explicacao: "A letra 'A' é pronunciada como /eɪ/ no alfabeto em inglês."
          },
          {
            id: 2,
            pergunta: "Como se soletra a palavra 'CAT' em inglês?",
            opcoes: ["/siː/ /eɪ/ /tiː/", "/kaː/ /eɪ/ /te/", "/siː/ /iː/ /tiː/", "/se/ /a/ /te/"],
            correta: "A",
            explicacao: "C = /siː/, A = /eɪ/, T = /tiː/."
          },
          {
            id: 3,
            pergunta: "Qual letra do alfabeto em inglês possui a pronúncia parecida com a palavra 'EYE' (Olho)?",
            opcoes: ["E", "Y", "I", "A"],
            correta: "C",
            explicacao: "A letra 'I' é pronunciada exatamente como /aɪ/ (mesmo som de eye)."
          },
          {
            id: 4,
            pergunta: "Como se pronuncia a letra 'R' no alfabeto em inglês?",
            opcoes: ["/ɑːr/", "/er/", "/re/", "/ɑː/"],
            correta: "A",
            explicacao: "A pronúncia correta da letra R é /ɑːr/."
          },
          {
            id: 5,
            pergunta: "Soletrando o acrônimo 'USA' (United States of America), obtemos:",
            opcoes: ["/juː/ /es/ /eɪ/", "/uː/ /es/ /ɑː/", "/juː/ /si/ /eɪ/", "/u:/ /se/ /a/"],
            correta: "A",
            explicacao: "U = /juː/, S = /es/, A = /eɪ/."
          },
          {
            id: 6,
            pergunta: "Qual par de letras abaixo possui o mesmo som de vogal final em sua pronúncia básica (ex: /biː/, /siː/)?",
            opcoes: ["B e D", "A e E", "F e X", "M e N"],
            correta: "A",
            explicacao: "Tanto B (/biː/) quanto D (/diː/) terminam com o som de 'i' prolongado."
          },
          {
            id: 7,
            pergunta: "Como se pronuncia a letra 'W' em inglês?",
            opcoes: ["/double-u/", "/ve-double/", "/double-ve/", "/we/"],
            correta: "A",
            explicacao: "A letra W chama-se 'double-u' (/ˈdʌbəl.juː/)."
          },
          {
            id: 8,
            pergunta: "Qual dessas letras tem o som de /dʒeɪ/ no alfabeto?",
            opcoes: ["G", "J", "G", "Y"],
            correta: "B",
            explicacao: "A letra J é pronunciada como /dʒeɪ/, enquanto a letra G é /dʒiː/."
          },
          {
            id: 9,
            pergunta: "Na palavra 'DOG', qual é a pronúncia da primeira letra?",
            opcoes: ["/diː/", "/da/", "/te/", "/do/"],
            correta: "A",
            explicacao: "A letra D fala-se /diː/ no alfabeto."
          },
          {
            id: 10,
            pergunta: "Como se soletra o nome 'BOB'?",
            opcoes: ["/biː/ /oʊ/ /biː/", "/be/ /o/ /be/", "/biː/ /uː/ /biː/", "/bɑːb/"],
            correta: "A",
            explicacao: "B = /biː/, O = /oʊ/, B = /biː/."
          }
        ]
      },
      unidade3: {
        titulo: "Unidade 3: Cores",
        questoes: [
          {
            id: 1,
            pergunta: 'Que cor você obtém ao misturar "Blue" e "Yellow"?',
            opcoes: ["Purple", "Orange", "Green", "Pink"],
            correta: "C",
            explicacao: "Azul e amarelo resultam em verde (Green)."
          },
          {
            id: 2,
            pergunta: "Qual das seguintes cores é a cor do céu em um dia limpo?",
            opcoes: ["Red", "Black", "Blue", "Yellow"],
            correta: "C",
            explicacao: "O céu limpo é azul (Blue)."
          },
          {
            id: 3,
            pergunta: "Qual é a cor de um morango maduro?",
            opcoes: ["Yellow", "Green", "Red", "Orange"],
            correta: "C",
            explicacao: "Morangos maduros são vermelhos (Red)."
          },
          {
            id: 4,
            pergunta: "Como se diz a cor 'Cinza' em inglês?",
            opcoes: ["Grey", "Brown", "Purple", "Pink"],
            correta: "A",
            explicacao: "'Grey' (ou Gray) significa cinza."
          },
          {
            id: 5,
            pergunta: "Qual é a cor padrão da gema de um ovo cozido?",
            opcoes: ["White", "Yellow", "Green", "Blue"],
            correta: "B",
            explicacao: "A gema é amarela (Yellow)."
          },
          {
            id: 6,
            pergunta: 'O que significa a cor "Orange"?',
            opcoes: ["Roxo", "Laranja", "Preto", "Marrom"],
            correta: "B",
            explicacao: "'Orange' serve tanto para a fruta laranja quanto para a cor laranja."
          },
          {
            id: 7,
            pergunta: "Misturando as cores 'Red' e 'White', qual cor se forma?",
            opcoes: ["Purple", "Pink", "Brown", "Grey"],
            correta: "B",
            explicacao: "Vermelho e branco formam cor-de-rosa (Pink)."
          },
          {
            id: 8,
            pergunta: "Qual é a cor do carvão ou da noite sem lua?",
            opcoes: ["White", "Black", "Silver", "Gold"],
            correta: "B",
            explicacao: "'Black' significa preto."
          },
          {
            id: 9,
            pergunta: 'Qual o significado da cor "Brown"?',
            opcoes: ["Azul escuro", "Verde claro", "Marrom", "Roxo"],
            correta: "C",
            explicacao: "'Brown' traduz-se como marrom."
          },
          {
            id: 10,
            pergunta: "As folhas das árvores saudáveis na primavera são geralmente:",
            opcoes: ["Yellow", "Red", "Blue", "Green"],
            correta: "D",
            explicacao: "Folhas de árvores são verdes (Green)."
          }
        ]
      },
      unidade4: {
        titulo: "Unidade 4: Números",
        questoes: [
          {
            id: 1,
            pergunta: 'Qual número vem logo após o "Fourteen" (14)?',
            opcoes: ["Forty", "Fifteen", "Thirteen", "Fourth"],
            correta: "B",
            explicacao: "'Fifteen' é o número 15."
          },
          {
            id: 2,
            pergunta: "Qual alternativa representa o número 50?",
            opcoes: ["Fifteen", "Five", "Fifth", "Fifty"],
            correta: "D",
            explicacao: "'Fifty' é cinquenta. 'Fifteen' é quinze."
          },
          {
            id: 3,
            pergunta: "Como se escreve o número 12 em inglês?",
            opcoes: ["Two", "Twenty", "Twelve", "Second"],
            correta: "C",
            explicacao: "'Twelve' é o número doze."
          },
          {
            id: 4,
            pergunta: "Qual alternativa representa o número 100?",
            opcoes: ["One million", "Ten", "One hundred", "One thousand"],
            correta: "C",
            explicacao: "'One hundred' significa cem."
          },
          {
            id: 5,
            pergunta: "Como se diz o número 'Zero' em inglês de forma comum em contagens?",
            opcoes: ["Null", "Zero", "None", "Zip"],
            correta: "B",
            explicacao: "'Zero' é a grafia e termo universal mais comum."
          },
          {
            id: 6,
            pergunta: "Qual é o resultado da soma 'Eight + Two'?",
            opcoes: ["Nine", "Eleven", "Ten", "Twelve"],
            correta: "C",
            explicacao: "8 + 2 = 10 (Ten)."
          },
          {
            id: 7,
            pergunta: "Como se escreve o número 30 em inglês?",
            opcoes: ["Three", "Thirteen", "Thirty", "Third"],
            correta: "C",
            explicacao: "'Thirty' significa trinta."
          },
          {
            id: 8,
            pergunta: "Qual número representa 'Twenty-five'?",
            opcoes: ["25", "52", "205", "15"],
            correta: "A",
            explicacao: "Twenty (20) + five (5) = 25."
          },
          {
            id: 9,
            pergunta: "O número 11 em inglês escreve-se:",
            opcoes: ["Elevent", "Eleven", "Elven", "Evelyn"],
            correta: "B",
            explicacao: "11 escreve-se 'Eleven'."
          },
          {
            id: 10,
            pergunta: "Qual o valor de 'One hundred and fifty'?",
            opcoes: ["105", "150", "500", "1050"],
            correta: "B",
            explicacao: "One hundred (100) + fifty (50) = 150."
          }
        ]
      },
      unidade5: {
        titulo: "Unidade 5: Família",
        questoes: [
          {
            id: 1,
            pergunta: "O irmão do meu pai é meu:",
            opcoes: ["Uncle", "Aunt", "Cousin", "Grandfather"],
            correta: "A",
            explicacao: "'Uncle' significa tio em inglês."
          },
          {
            id: 2,
            pergunta: 'Complete a frase com o pronome correto: "This is Mary. __ is my sister."',
            opcoes: ["He", "It", "They", "She"],
            correta: "D",
            explicacao: "'She' é o pronome feminino singular (Ela)."
          },
          {
            id: 3,
            pergunta: "Como se chama a filha da minha mãe que não sou eu?",
            opcoes: ["Brother", "Mother", "Sister", "Daughter"],
            correta: "C",
            explicacao: "'Sister' significa irmã."
          },
          {
            id: 4,
            pergunta: "A filha do meu tio é minha:",
            opcoes: ["Sister", "Cousin", "Aunt", "Mother"],
            correta: "B",
            explicacao: "'Cousin' significa primo ou prima em inglês."
          },
          {
            id: 5,
            pergunta: 'Complete a frase: "This is my ____. Her name is Sarah, and she is my father\'s wife."',
            opcoes: ["brother", "mother", "uncle", "grandfather"],
            correta: "B",
            explicacao: "A esposa do pai é a mãe (mother)."
          },
          {
            id: 6,
            pergunta: "O pai da minha mãe é meu:",
            opcoes: ["Grandmother", "Grandfather", "Son", "Nephew"],
            correta: "B",
            explicacao: "'Grandfather' significa avô."
          },
          {
            id: 7,
            pergunta: "Como se diz 'Filho' em inglês?",
            opcoes: ["Sun", "Song", "Son", "Boy"],
            correta: "C",
            explicacao: "'Son' é filho. 'Sun' com U significa o astro Sol."
          },
          {
            id: 8,
            pergunta: "A esposa de um homem é sua:",
            opcoes: ["Husband", "Wife", "Aunt", "Daughter"],
            correta: "B",
            explicacao: "'Wife' significa esposa."
          },
          {
            id: 9,
            pergunta: "O filho do meu irmão é meu:",
            opcoes: ["Niece", "Nephew", "Cousin", "Uncle"],
            correta: "B",
            explicacao: "'Nephew' significa sobrinho. (Niece é sobrinha)."
          },
          {
            id: 10,
            pergunta: "Como se diz 'Pais' (pai e mãe juntos) em inglês?",
            opcoes: ["Relatives", "Parents", "Fathers", "Couples"],
            correta: "B",
            explicacao: "'Parents' é um falso amigo e significa especificamente Pai e Mãe. (Relatives significa parentes em geral)."
          }
        ]
      },
      unidade6: {
        titulo: "Unidade 6: Verbos",
        questoes: [
          {
            id: 1,
            pergunta: 'Complete a frase: "I ____ to school every day."',
            opcoes: ["goes", "go", "going", "gone"],
            correta: "B",
            explicacao: "No Present Simple, o verbo fica na forma base para o pronome 'I'."
          },
          {
            id: 2,
            pergunta: 'Complete com a forma correta do verbo: "He ____ breakfast at 7 AM."',
            opcoes: ["eat", "eating", "eats", "eated"],
            correta: "C",
            explicacao: "Para He/She/It no Present Simple, adiciona-se 's' ou 'es' ao verbo."
          },
          {
            id: 3,
            pergunta: 'Qual é a forma negativa correta da frase: "They like milk."',
            opcoes: ["They not like milk.", "They doesn't like milk.", "They don't like milk.", "They isn't like milk."],
            correta: "C",
            explicacao: "Usamos o auxiliar 'don't' para fazer a negativa com 'They'."
          },
          {
            id: 4,
            pergunta: 'O que significa a ação de "Wake up"?',
            opcoes: ["Dormir", "Tomar banho", "Almoçar", "Acordar"],
            correta: "D",
            explicacao: "'Wake up' é o ato de acordar."
          },
          {
            id: 5,
            pergunta: 'Complete a frase: "We ____ tv in the evening."',
            opcoes: ["watch", "watches", "watching", "watched"],
            correta: "A",
            explicacao: "No presente, o pronome 'We' usa o verbo em sua forma base."
          },
          {
            id: 6,
            pergunta: 'Complete a pergunta corretamente: "____ you play video games?"',
            opcoes: ["Does", "Do", "Is", "Are"],
            correta: "B",
            explicacao: "Usamos o auxiliar 'Do' para fazer perguntas com o pronome 'you'."
          },
          {
            id: 7,
            pergunta: 'Complete com a forma verbal correta: "She ____ English very well."',
            opcoes: ["speak", "speaks", "speaking", "speaked"],
            correta: "B",
            explicacao: "Adiciona-se o 's' ao verbo para a terceira pessoa do singular (She) no presente."
          },
          {
            id: 8,
            pergunta: 'Qual é a forma negativa correta da frase: "He works here."',
            opcoes: ["He don't work here.", "He not work here.", "He doesn't work here.", "He isn't work here."],
            correta: "C",
            explicacao: "O auxiliar negativo para He/She/It no presente é 'doesn't'."
          },
          {
            id: 9,
            pergunta: 'O que significa o verbo "To Sleep"?',
            opcoes: ["Correr", "Dormir", "Comer", "Estudar"],
            correta: "B",
            explicacao: "'Sleep' significa dormir."
          },
          {
            id: 10,
            pergunta: 'Como se diz o verbo "Beber" em inglês?',
            opcoes: ["Drink", "Eat", "Drive", "Read"],
            correta: "A",
            explicacao: "'Drink' significa beber."
          }
        ]
      },
      unidade7: {
        titulo: "Unidade 7: Viagem",
        questoes: [
          {
            id: 1,
            pergunta: "Take me to the ____, please. I need to catch my flight.",
            opcoes: ["bus station", "airport", "subway", "harbor"],
            correta: "B",
            explicacao: "'Airport' significa aeroporto, local onde se pegam os voos (flights)."
          },
          {
            id: 2,
            pergunta: "You need to buy a ____ before you board the train.",
            opcoes: ["passport", "luggage", "ticket", "map"],
            correta: "C",
            explicacao: "'Ticket' significa passagem ou bilhete de embarque."
          },
          {
            id: 3,
            pergunta: "You need an official document called a ____ to travel internationally.",
            opcoes: ["ticket", "ID card", "passport", "Driver's license"],
            correta: "C",
            explicacao: "O passaporte é o documento de identificação internacional padrão."
          },
          {
            id: 4,
            pergunta: "Onde guardamos as roupas quando vamos viajar?",
            opcoes: ["In a suitcase", "In a book", "In a kitchen", "In a car"],
            correta: "A",
            explicacao: "'Suitcase' significa mala de viagem."
          },
          {
            id: 5,
            pergunta: 'Como se diz "Hotel" em inglês?',
            opcoes: ["House", "Hotel", "Beach", "Store"],
            correta: "B",
            explicacao: "A palavra escreve-se igual ao português: 'Hotel', mudando apenas a pronúncia do H."
          },
          {
            id: 6,
            pergunta: "O que significa a palavra 'Flight'?",
            opcoes: ["Carro", "Voo", "Navio", "Passaporte"],
            correta: "B",
            explicacao: "'Flight' significa voo."
          },
          {
            id: 7,
            pergunta: "Se você vai à praia nas férias, você vai para a:",
            opcoes: ["Mountain", "Beach", "City", "River"],
            correta: "B",
            explicacao: "'Beach' significa praia."
          },
          {
            id: 8,
            pergunta: 'Como dizemos "Viajar" em inglês?',
            opcoes: ["To Travel", "To Stay", "To Work", "To Live"],
            correta: "A",
            explicacao: "'To Travel' é o verbo viajar."
          },
          {
            id: 9,
            pergunta: "O profissional que pilota o avião é o:",
            opcoes: ["Driver", "Pilot", "Doctor", "Teacher"],
            correta: "B",
            explicacao: "'Pilot' significa piloto."
          },
          {
            id: 10,
            pergunta: 'O que significa a palavra "Map"?',
            opcoes: ["Mala", "Mapa", "Cinto de segurança", "Destino"],
            correta: "B",
            explicacao: "'Map' traduz-se como mapa."
          }
        ]
      }
    },
    intermediario: {
      unidade4: {
        titulo: "Future Forms: Will vs. Going to",
        questoes: [
          {
            id: 1,
            pergunta: "Look at those black clouds! It ____ rain.",
            opcoes: ["will", "is going to", "goes to", "shall"],
            correta: "B",
            explicacao: "Usamos 'going to' para previsões baseadas em evidências físicas atuais."
          }
        ]
      }
    },
    dificil: {
      unidade1: {
        titulo: "Conditionals (Third and Mixed Conditionals)",
        questoes: [
          {
            id: 1,
            pergunta: "If I ____ harder, I would have passed the exam last week.",
            opcoes: ["studied", "had studied", "would study", "have studied"],
            correta: "B",
            explicacao: "O Third Conditional usa 'If + Past Perfect' na oração condicional para falar do passado."
          }
        ]
      }
    }
  };