const questions = [
    {
        question: "Quel est le premier livre de la Bible ?",
        options: ["Genèse", "Exode", "Lévitique", "Nombres"],
        correct: 0
    },
    {
        question: "Combien de jours Dieu a-t-il créé le monde ?",
        options: ["5 jours", "6 jours", "7 jours", "8 jours"],
        correct: 1
    },
    {
        question: "Qui a été jeté dans la fosse aux lions ?",
        options: ["Jérémie", "Élie", "Daniel", "Joseph"],
        correct: 2
    },
    {
        question: "Quel apôtre a renié Jésus trois fois ?",
        options: ["Pierre", "Jean", "Jacques", "André"],
        correct: 0
    },
    {
        question: "Dans quelle ville Jésus est-il né ?",
        options: ["Jérusalem", "Nazareth", "Bethléem", "Capharnaüm"],
        correct: 2
    },
    {
        question: "Qui était la mère de Samuel ?",
        options: ["Anne", "Élisabeth", "Marie", "Rachel"],
        correct: 0
    },
    {
        question: "Combien de plaies d'Égypte y a-t-il eu ?",
        options: ["7", "10", "12", "5"],
        correct: 1
    },
    {
        question: "Quel est le plus long chapitre de la Bible ?",
        options: ["Psaume 119", "Ésaïe 53", "Genèse 1", "Apocalypse 22"],
        correct: 0
    },
    {
        question: "Qui a été lapidé dans le Nouveau Testament ?",
        options: ["Étienne", "Philippe", "Barnabas", "Timothée"],
        correct: 0
    },
    {
        question: "Combien de jours Jonas est-il resté dans le poisson ?",
        options: ["3", "7", "40", "1"],
        correct: 0
    },
    {
    question: "Quel est le dernier livre de la Bible ?",
    options: ["Genèse", "Exode", "Apocalypse", "Psaumes"],
    correct: 2
    },

   {
    question: "Qui a été le premier meurtrier ?",
    options: ["Caïn", "Abel", "Adam", "Lamech"],
    correct: 0
   },


   {
    question: "Combien de temps les Israélites ont-ils marché dans le désert ?",
    options: ["20 ans", "40 ans", "70 ans", "10 ans"],
    correct: 1
},

{
    question: "Quel géant David a-t-il tué ?",
    options: ["Goliath", "Samson", "Saül", "Absalom"],
    correct: 0
},

{
    question: "Qui a été sauvé de Jéricho grâce à une corde rouge ?",
    options: ["Rahab", "Ruth", "Esther", "Débora"],
    correct: 0
},

{
    question: "Quel roi était connu pour sa sagesse ?",
    options: ["David", "Salomon", "Saül", "Josias"],
    correct: 1
},

{
    question: "Qui a été avalé par un grand poisson ?",
    options: ["Jonas", "Job", "Jérémie", "Joël"],
    correct: 0
},

{
    question: "Quel est le premier miracle de Jésus ?",
    options: ["Résurrection de Lazare", "Eau changée en vin", "Marcher sur l'eau", "Nourrir 5000 hommes"],
    correct: 1
},

{
    question: "Qui a reçu les 10 commandements ?",
    options: ["Aaron", "Moïse", "Josué", "Abraham"],
    correct: 1
},

{
    question: "Combien de disciples Jésus a-t-il choisis ?",
    options: ["10", "12", "7", "70"],
    correct: 1
},

{
    question: "Qui a trahi Jésus pour 30 pièces d'argent ?",
    options: ["Pierre", "Judas", "Jean", "Thomas"],
    correct: 1
},

{
    question: "Quel apôtre a douté de la résurrection ?",
    options: ["Pierre", "Jacques", "Thomas", "André"],
    correct: 2
},


{
    question: "Qui était la sœur de Moïse ?",
    options: ["Miriam", "Marie", "Marthe", "Rachel"],
    correct: 0
},

{
    question: "Quel prophète a été nourri par des corbeaux ?",
    options: ["Élie", "Élisée", "Jérémie", "Isaïe"],
    correct: 0
},

{
    question: "Dans quelle ville Jésus est-il ressuscité ?",
    options: ["Bethléem", "Nazareth", "Jérusalem", "Capharnaüm"],
    correct: 2
},

{
    question: "Qui a écrit le livre des Proverbes ?",
    options: ["David", "Salomon", "Moïse", "Job"],
    correct: 1
},

{
    question: "Combien de pains Jésus a-t-il utilisé pour nourrir 5000 hommes ?",
    options: ["2 pains", "5 pains", "7 pains", "12 pains"],
    correct: 1
},

{
    question: "Qui a vu un buisson ardent ?",
    options: ["Abraham", "Moïse", "Josué", "Aaron"],
    correct: 1
},

{
    question: "Quel était le métier de Paul ?",
    options: ["Pêcheur", "Facteur de tentes", "Charpentier", "Prêtre"],
    correct: 1
},

{
    question: "Qui a été changé en statue de sel ?",
    options: ["Lot", "La femme de Lot", "Sarah", "Agar"],
    correct: 1
}
];

let questionsCourantes = [...questions];
let reponsesUtilisateur = new Array(questions.length).fill(null);
let questionActuelle = 0;

function getElement(id) {
    const element = document.getElementById(id);
    if (!element) {
        console.warn('Élément avec l id" ${id}" non trouvé');
    }
    return element;
}

const pages = {
    accueil: getElement('page-accueil'),
    inscription: getElement('page-inscription'),
    principale: getElement('page-principale'),
    quiz: getElement('page-quiz'),
    fin: getElement('page-fin')
};

const btnCommencer = getElement('btn-commencer');
const formInscription = getElement('form-inscription');
const btnCommencerQuiz = getElement('btn-commencer-quiz');
const btnSuivant = getElement('btn-suivant');
const btnRejouer = getElement('btn-rejouer');

const nomUtilisateurSpan = getElement('nom-utilisateur');
const userNameQuizSpan = getElement('user-name-quiz');
const scoreActuelSpan = getElement('score-actuel');
const scoreFinalSpan = getElement('score-final');
const messageFin = getElement('message-fin');
const questionText = getElement('question-text');
const optionsContainer = getElement('options-container');
const questionCompteur = getElement('question-compteur');
const messageInscription = getElement('message-inscription');
const totalQuestionsSpan = getElement('total-questions');

function afficherPage(nomPage) {
    if (!pages[nomPage]) {
        console.error(`Page "${nomPage}" non trouvée`);
        return;
    }
    
    Object.values(pages).forEach(page => {
        if (page) {
            page.classList.remove('active-page');
        }
    });
    
    pages[nomPage].classList.add('active-page');
}

if (formInscription) {
    formInscription.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const nom = getElement('nom');
        const email = getElement('email');
        const password = getElement('password');
        
        if (nom && email && password) {
            const nomValue = nom.value.trim();
            const emailValue = email.value;
            const passwordValue = password.value;
            
            if (nomValue && emailValue && passwordValue) {
                localStorage.setItem('quizBiblique_nom', nomValue);
                
                if (messageInscription) {
                    messageInscription.innerHTML = '✅ Inscription réussie !';
                    messageInscription.style.display = 'block';
                }
                
                setTimeout(function() {
                    afficherPage('principale');
                    if (nomUtilisateurSpan) {
                        nomUtilisateurSpan.textContent = nomValue;
                    }
                }, 1000);
            }
        }
    });
}
function chargerNomUtilisateur() {
    const nom = localStorage.getItem('quizBiblique_nom');
    if (nom) {
        if (nomUtilisateurSpan) nomUtilisateurSpan.textContent = nom;
        if (userNameQuizSpan) userNameQuizSpan.textContent = nom;
    }
}

function initialiserQuiz() {
    questionActuelle = 0;
    reponsesUtilisateur = new Array(questions.length).fill(null);
    
    if (totalQuestionsSpan) {
        totalQuestionsSpan.textContent = questions.length;
    }
    
    afficherQuestion(0);
    mettreAJourScore();
    
    if (btnSuivant) {
        btnSuivant.disabled = true;
    }
}

function afficherQuestion(index) {
    if (!questionsCourantes[index] || !questionText || !optionsContainer) return;
    
    const question = questionsCourantes[index];
    questionText.textContent = question.question;
    
    if (questionCompteur) {
        questionCompteur.textContent = 'Question ' + (index + 1) + '/' + questions.length;
    }
    
    optionsContainer.innerHTML = '';
    
    question.options.forEach(function(option, i) {
        const optionDiv = document.createElement('div');
        optionDiv.className = 'option';
        
        const reponseUtilisateur = reponsesUtilisateur[index];
        if (reponseUtilisateur !== null) {
            if (i === question.correct) {
                optionDiv.classList.add('correct');
            } else if (i === reponseUtilisateur && i !== question.correct) {
                optionDiv.classList.add('incorrect');
            }
        }
        
        const icones = ['a', 'b', 'c', 'd'];
        optionDiv.innerHTML = '<i class="fas fa-' + icones[i] + '"></i> ' + option;
        
        optionDiv.addEventListener('click', function() {
            if (reponsesUtilisateur[index] !== null) return;
            
            reponsesUtilisateur[index] = i;
            
            if (btnSuivant) {
                btnSuivant.disabled = false;
            }
            
            afficherQuestion(index);
            mettreAJourScore();
        });
        
        optionsContainer.appendChild(optionDiv);
    });
    
    if (btnSuivant) {
        btnSuivant.disabled = reponsesUtilisateur[index] === null;
    }
}

function mettreAJourScore() {
    const reponsesDonnees = reponsesUtilisateur.filter(function(r) {
        return r !== null;
    }).length;
    
    if (scoreActuelSpan) {
        scoreActuelSpan.textContent = reponsesDonnees;
    }
}

function calculerScoreFinal() {
    let total = 0;
    for (let i = 0; i < questions.length; i++) {
        if (reponsesUtilisateur[i] === questions[i].correct) {
            total++;
        }
    }
    return total;
}

function terminerQuiz() {
    const scoreFinal = calculerScoreFinal();
    
    if (scoreFinalSpan) {
        scoreFinalSpan.textContent = scoreFinal;
    }
    
    if (messageFin) {
        if (scoreFinal === 30) {
            messageFin.textContent = 'Parfait ! Tu es un expert de la Bible ! 🌟';
        } else if (scoreFinal >= 25) {
            messageFin.textContent = 'Bravo ! Continue à apprendre la parole de Dieu ! 📖';
        } else {
            messageFin.textContent = 'Bien essayé ! La Bible a encore des secrets pour toi. Continue ! 💪';
        }
    }
    
    afficherPage('fin');
}

if (btnCommencer) {
    btnCommencer.addEventListener('click', function() {
        afficherPage('inscription');
    });
}

if (btnCommencerQuiz) {
    btnCommencerQuiz.addEventListener('click', function() {
        initialiserQuiz();
        afficherPage('quiz');
    });
}

if (btnSuivant) {
    btnSuivant.addEventListener('click', function() {
        if (questionActuelle < questions.length - 1) {
            questionActuelle++;
            afficherQuestion(questionActuelle);
            mettreAJourScore();
        } else {
            terminerQuiz();
        }
    });
}

if (btnRejouer) {
    btnRejouer.addEventListener('click', function() {
        initialiserQuiz();
        afficherPage('quiz');
    });
}

// ===== 9. INITIALISATION =====
window.addEventListener('load', function() {
    chargerNomUtilisateur();
    afficherPage('accueil');
    
    // Initialiser le total des questions si l'élément existe
    if (totalQuestionsSpan) {
        totalQuestionsSpan.textContent = questions.length;
    }
});