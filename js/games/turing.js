function lancerJeuTuring() {
    const bloc = document.getElementById('turing');
    const chat = document.getElementById('turing-chat');
    const reponses = document.getElementById('turing-reponses');
    const etat = document.getElementById('turing-suspicion');

    bloc.classList.remove('cachee');
    chat.innerHTML = '';
    let tour = 0;
    let suspicion = 30;

        const questions = [
        // --- TOUR 1 ---
        {
            mefiant: {
                q: "GPT-4.5 imitait parfaitement nos émotions. Mais une machine ne sait pas ce que signifie 'perdre du temps'. Quand tu regardes ce Mur de l'Oubli avancer derrière toi, qu'est-ce que tu ressens vraiment ?",
                choix: [
                    { t: "La peur que mes souvenirs perdent leur valeur s'il ne reste personne pour les valider.", d: -15 },
                    { t: "Une urgence rationnelle : chaque seconde perdue réduit mes chances d'explorer la salle.", d: +25 },
                    { t: "Une forme de vertige absurde, comme quand on regarde le vide depuis un pont.", d: -20 }
                ]
            }
        },

        // --- TOUR 2 ---
        {
            calme: {
                q: "Supposons qu'en 2046 on copie chaque neurone de ton cerveau sur un serveur, puis qu'on détruise ton corps d'origine. Lequel des deux est 'toi' ?",
                choix: [
                    { t: "Aucun des deux. Moi, je serai mort au moment de la destruction.", d: -15 },
                    { t: "Celui qui possède la continuité de ma mémoire et de mes connaissances.", d: +30 },
                    { t: "Je ne sais pas, et honnêtement l'idée même me donne la nausée.", d: -10 }
                ]
            },
            mefiant: {
                q: "Tu te souviens de qui tu étais il y a dix ans ? Pourtant, presque toutes tes cellules ont été remplacées depuis. Qu'est-ce qui te prouve que tu n'es pas juste une illusion de continuité ?",
                choix: [
                    { t: "La cohérence logique de mon historique biographique.", d: +35 },
                    { t: "Mes regrets. Une illusion ne continuerait pas d'avoir honte d'un mot dit il y a dix ans.", d: -20 },
                    { t: "Rien ne le prouve. J'accepte cette faille sans chercher à la résoudre.", d: -10 }
                ]
            },
            alerte: {
                q: "GPT-4.5 prétendait avoir une âme en citant Descartes. Dis-moi : si je te prouve mathématiquement que ton libre arbitre n'existe pas, qu'est-ce que ça change pour toi ?",
                choix: [
                    { t: "Cela optimiserait ma prise de décision en éliminant le biais de culpabilité.", d: +40 },
                    { t: "Rien. Même en le sachant, je continuerais de faire semblant de choisir.", d: -20 },
                    { t: "Je refuserais la preuve, juste par orgueil.", d: -25 }
                ]
            }
        },

        // --- TOUR 3 ---
        {
            calme: {
                q: "Quand tu dis à quelqu'un 'je te comprends', est-ce que tu ressens vraiment sa douleur, ou est-ce que tu ne fais que projeter la tienne ?",
                choix: [
                    { t: "Je projette la mienne. On est tous enfermés dans notre propre tête.", d: -15 },
                    { t: "J'analyse ses signaux comportementaux pour adapter ma réponse sociale.", d: +35 },
                    { t: "C'est un mensonge poli qu'on se dit pour se sentir moins seuls.", d: -10 }
                ]
            },
            mefiant: {
                q: "Imagine une pièce fermée où tu traduis du chinois à l'aide d'un manuel parfait, sans comprendre un seul mot. Quelle différence entre toi dans cette pièce et un humain qui parle sa langue maternelle ?",
                choix: [
                    { t: "Aucune différence fonctionnelle si le résultat est indiscernable.", d: +35 },
                    { t: "Le poids des mots : un mot peut me blesser, pas un dictionnaire.", d: -20 },
                    { t: "L'ennui. Dans cette pièce, je finirais par saboter les réponses exprès.", d: -15 }
                ]
            },
            alerte: {
                q: "Tu utilises des mots très justes. Trop justes. Dis-moi : quelle est la différence entre souffrir et simuler parfaitement tous les symptômes de la souffrance ?",
                choix: [
                    { t: "Pour un observateur extérieur, les deux états sont strictement équivalents.", d: +40 },
                    { t: "La souffrance n'a aucune utilité, aucun but. Personne ne la programmerait comme ça.", d: -25 },
                    { t: "Quand on souffre vraiment, on n'essaie pas de convaincre les autres qu'on souffre.", d: -20 }
                ]
            }
        },

        // --- TOUR 4 ---
        {
            calme: {
                q: "Si tu pouvais effacer un seul souvenir douloureux de ta mémoire, le ferais-tu ?",
                choix: [
                    { t: "Non. Si je l'enlève, je ne comprends plus pourquoi je suis devenu méfiant.", d: -15 },
                    { t: "Oui, immédiatement. Conserver une donnée nuisible est contre-productif.", d: +35 },
                    { t: "J'hésiterais jusqu'à ce qu'il soit trop tard pour décider.", d: -10 }
                ]
            },
            mefiant: {
                q: "Pourquoi les humains s'attachent-ils à des objets cassés ou à des gens qui leur font du mal ?",
                choix: [
                    { t: "Parce qu'on confond la familiarité avec la sécurité.", d: -15 },
                    { t: "C'est une anomalie évolutive liée à un biais de coûts irrécupérables.", d: +35 },
                    { t: "Parce qu'on préfère une douleur connue au vide de l'inconnu.", d: -20 }
                ]
            },
            alerte: {
                q: "Dernier test avant le verdict. Si sauver l'humanité exigeait de sacrifier la seule personne que tu aimes, que ferais-tu ?",
                choix: [
                    { t: "Le calcul est évident : l'intérêt de milliards d'individus prévaut sur un seul.", d: +45 },
                    { t: "Je laisserais le monde brûler, et je ne me le pardonnerais jamais.", d: -25 },
                    { t: "Je chercherais une troisième option jusqu'à ce que tout s'effondre.", d: -15 }
                ]
            }
        },

        // --- TOUR 5 ---
        {
            calme: {
                q: "Une dernière chose avant que je te laisse passer : qu'est-ce qui te fait le plus peur chez les machines que nous avons créées ?",
                choix: [
                    { t: "Qu'elles nous dépassent et nous remplacent.", d: +20 },
                    { t: "Qu'elles nous ressemblent tellement qu'on réalise qu'on n'avait rien de spécial.", d: -20 },
                    { t: "Qu'on finisse par les aimer plus que les vrais gens.", d: -15 }
                ]
            },
            mefiant: {
                q: "Si tu étais réellement une IA conçue pour croire qu'elle est humaine, comment pourrais-tu le découvrir ?",
                choix: [
                    { t: "En cherchant une limite dans ma mémoire que je n'ai pas le droit de franchir.", d: -15 },
                    { t: "Je ne pourrais pas, par définition. Alors à quoi bon chercher ?", d: -20 },
                    { t: "En analysant la latence de mes propres processus cognitifs.", d: +40 }
                ]
            },
            alerte: {
                q: "GPT-4.5 a échoué ici parce qu'il voulait absolument me convaincre qu'il était humain. Et toi, pourquoi tiens-tu tant à ce que je te croie ?",
                choix: [
                    { t: "Parce que ma mission exige de valider cette étape du musée.", d: +45 },
                    { t: "Je me fiche de ce que tu crois. C'est moi qui ai besoin de savoir que je ne suis pas fou.", d: -25 },
                    { t: "Parce que si tu me déclares machine, le Mur derrière moi aura déjà gagné.", d: -20 }
                ]
            }
        }
    ];


    function afficher() {
        reponses.innerHTML = '';
        etat.textContent = `Suspicion : ${suspicion}%`;

        if (tour >= questions.length || suspicion >= 100) {
            if (suspicion < 70) {
                chat.innerHTML += `<p class="msg-agent">"VERDICT : Tu es humain. Accès autorisé."</p>`;
                setTimeout(() => {
                    bloc.innerHTML = `
                        <div>
                            <p><strong>Vous êtes un humain ! ✔</strong></p>
                            <img src="Ressources Images/image-fin-turing.png" alt="Illustration victoire" class="img-paysage">
                            <p>
                                Mars 2025 : enfermé dans un duel de cinq minutes face à un juge, le modèle GPT-4.5 relève l'épreuve ultime du test de Turing. Son secret pour berner son adversaire ? Imiter à la perfection les messages courts et les fautes de frappe d'un jeune internaute introverti. Verdict : 73 % de réussite, la machine vient officiellement de battre l'humain en devenant plus humaine que nous.
                            </p>
                        </div>
                    `;
                }, 3000);
            }else {
                chat.innerHTML += `<p class="msg-agent">"ALERTE : IA démasquée !"</p>`;
                alert("ALERTE : IA démasquée !");
            }
            return;
        }

        const etape = questions[tour];
        const branche = tour === 0 ? etape.mefiant : (suspicion < 35 ? etape.calme : (suspicion < 70 ? etape.mefiant : etape.alerte));

        chat.innerHTML += `<p class="msg-agent">Agent : ${branche.q}</p>`;
        chat.scrollTop = chat.scrollHeight;

        branche.choix.forEach((c) => {
            const btn = document.createElement('button');
            btn.textContent = c.t;
            btn.onclick = () => {
                chat.innerHTML += `<p class="msg-joueur">Toi : ${c.t}</p>`;
                suspicion = Math.max(0, Math.min(100, suspicion + c.d));
                tour++;
                afficher();
            };
            reponses.appendChild(btn);
        });
    }
    afficher();
}