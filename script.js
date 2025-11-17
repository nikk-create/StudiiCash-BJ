// Register service worker for PWA
if ('serviceWorker' in navigator) {
    window.addEventListener('load', function() {
        navigator.serviceWorker.register('/sw.js')
            .then(function(registration) {
                console.log('Service Worker registered successfully');
            })
            .catch(function(error) {
                console.log('Service Worker registration failed:', error);
            });
    });
}

// Global variable for chart instance to allow recalculation
let budgetChart = null;

// Canvas animation for financial theme
const canvas = document.getElementById('background-canvas');
const ctx = canvas.getContext('2d');

function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
}

resizeCanvas();
window.addEventListener('resize', resizeCanvas);

class Particle {
    constructor() {
        this.x = Math.random() * canvas.width;
        this.y = Math.random() * canvas.height;
        this.vx = (Math.random() - 0.5) * 0.5;
        this.vy = (Math.random() - 0.5) * 0.5;
        this.size = Math.random() * 2 + 1;
        this.color = Math.random() > 0.5 ? '#1e3a8a' : '#ea580c';
    }

    update() {
        this.x += this.vx;
        this.y += this.vy;

        if (this.x < 0 || this.x > canvas.width) this.vx *= -1;
        if (this.y < 0 || this.y > canvas.height) this.vy *= -1;
    }

    draw() {
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fillStyle = this.color;
        ctx.fill();
    }
}

const particles = [];
for (let i = 0; i < 50; i++) {
    particles.push(new Particle());
}

function animate() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    particles.forEach(particle => {
        particle.update();
        particle.draw();
    });
    requestAnimationFrame(animate);
}

animate();

// Theme toggle functionality
document.getElementById('theme-toggle-btn').addEventListener('click', function() {
    document.body.classList.toggle('dark-mode');
    const icon = this.querySelector('i');
    if (document.body.classList.contains('dark-mode')) {
        icon.className = 'fas fa-sun';
        this.innerHTML = '<i class="fas fa-sun"></i> Mode Clair';
    } else {
        icon.className = 'fas fa-moon';
        this.innerHTML = '<i class="fas fa-moon"></i> Mode Sombre';
    }
});

// Budget calculator functionality
document.getElementById('budget-form').addEventListener('submit', function(event) {
    event.preventDefault();

    const loyer = parseFloat(document.getElementById('loyer').value) || 0;
    const transport = parseFloat(document.getElementById('transport').value) || 0;
    const nourriture = parseFloat(document.getElementById('nourriture').value) || 0;
    const internet = parseFloat(document.getElementById('internet').value) || 0;
    const eauElectricite = parseFloat(document.getElementById('eau-electricite').value) || 0;
    const divers = parseFloat(document.getElementById('divers').value) || 0;
    const revenu = parseFloat(document.getElementById('revenu').value) || 0;

    if (loyer < 0 || transport < 0 || nourriture < 0 || internet < 0 || eauElectricite < 0 || divers < 0 || revenu < 0) {
        alert('Veuillez entrer des valeurs positives ou nulles.');
        return;
    }

    const totalBudget = loyer + transport + nourriture + internet + eauElectricite + divers;
    const epargne = revenu - totalBudget;

    let advice = '';
    let confettiTrigger = false;
    if (totalBudget > 200000) {
        advice = 'Votre budget est élevé. Au Bénin, les étudiants doivent souvent jongler avec plusieurs sources de revenus. Priorisez les dépenses essentielles et cherchez des revenus complémentaires comme le tutorat ou les petits travaux informatiques.';
    } else if (totalBudget > 150000) {
        advice = 'Votre budget est raisonnable pour un étudiant béninois. Avec l\'inflation actuelle, surveillez particulièrement les prix des denrées alimentaires qui fluctuent beaucoup sur les marchés locaux.';
    } else if (totalBudget > 100000) {
        advice = 'Excellent ! Votre budget est bien maîtrisé. Au Bénin, beaucoup d\'étudiants arrivent à ce niveau en combinant bourses, aides familiales et petits boulots. Continuez à épargner pour faire face aux imprévus.';
        if (epargne > 0) confettiTrigger = true;
    } else {
        advice = 'Votre budget est très bas, ce qui est malheureusement courant chez les étudiants béninois. Voici des stratégies réalistes pour améliorer votre situation financière :';
        advice += '<br>• <strong>Bourses et aides universitaires :</strong> Renseignez-vous auprès du service social de votre université (Université d\'Abomey-Calavi, etc.) pour les bourses d\'excellence ou d\'urgence';
        advice += '<br>• <strong>Revenus complémentaires :</strong> Cherchez des petits boulots adaptés aux étudiants comme cours particuliers, saisie informatique, ou distribution de flyers dans les quartiers commerçants';
        advice += '<br>• <strong>Associations étudiantes :</strong> Rejoignez les associations comme l\'AEB (Association des Étudiants Béninois) qui offrent parfois des aides alimentaires ou des logements subventionnés';
        advice += '<br>• <strong>Économie collaborative :</strong> Organisez des achats groupés avec d\'autres étudiants pour bénéficier de réductions sur les courses ou partagez les frais de transport collectif';
        advice += '<br>• <strong>Soutien familial :</strong> Discutez ouvertement avec votre famille de vos difficultés financières - beaucoup de familles béninoises sont prêtes à aider leurs enfants étudiants';
        advice += '<br>• <strong>Stratégies d\'urgence :</strong> En cas de coup dur, contactez les centres sociaux catholiques ou protestants qui offrent parfois des aides ponctuelles aux étudiants';
    }

    // Conseils personnalisés basés sur les catégories - adaptés au contexte béninois
    let personalizedTips = [];
    if (transport > 30000) {
        personalizedTips.push('Transport élevé : Au Bénin, privilégiez les ZEM (zones économiques multiples) ou les motos-taxis pour les trajets courts. Organisez-vous avec d\'autres étudiants pour partager les frais de transport collectif.');
    }
    if (nourriture > 40000) {
        personalizedTips.push('Nourriture coûteuse : Faites vos courses sur les marchés locaux comme Dantokpa à Cotonou pour des prix plus avantageux. Achetez en gros avec d\'autres étudiants et cuisinez des plats traditionnels béninois (igname, maïs, légumes locaux).');
    }
    if (internet > 15000) {
        personalizedTips.push('Internet cher : Comparez les offres des opérateurs locaux (MTN, Moov, Glo). Utilisez les hotspots WiFi des cybercafés universitaires ou partagez une connexion avec vos colocataires.');
    }
    if (loyer > 80000) {
        personalizedTips.push('Loyer élevé : Cherchez des chambres en colocation dans les quartiers étudiants comme Fidjrossè ou Akpakpa. Les loyers sont plus abordables dans les villes secondaires comme Porto-Novo ou Parakou.');
    }
    if (eauElectricite > 20000) {
        personalizedTips.push('Énergie coûteuse : Avec les fréquentes coupures d\'électricité au Bénin, investissez dans un groupe électrogène partagé ou des panneaux solaires bon marché. Utilisez des lampes LED et débranchez les appareils inutiles.');
    }
    if (divers > 25000) {
        personalizedTips.push('Divers élevé : Au Bénin, les "sorties" peuvent être coûteuses. Organisez des activités gratuites entre étudiants (études de groupe, sport collectif). Achetez vos fournitures scolaires sur les marchés locaux plutôt que dans les boutiques chères.');
    }

    if (personalizedTips.length > 0) {
        advice += '<br><br><strong>Conseils personnalisés :</strong><br>' + personalizedTips.join('<br>');
    }

    const resultText = `Budget mensuel total : ${totalBudget.toFixed(2)} FCFA<br>Épargne possible : ${epargne.toFixed(2)} FCFA`;

    document.getElementById('result-text').innerHTML = resultText;
    document.getElementById('advice').innerHTML = `<strong>Conseil :</strong> ${advice}`;
    document.getElementById('result').style.display = 'block';

    // Show success toast
    Toastify({
        text: "Budget calculé avec succès !",
        duration: 3000,
        gravity: "top",
        position: "right",
        backgroundColor: "#10b981",
    }).showToast();

    // Trigger confetti for good budget
    if (confettiTrigger) {
        confetti({
            particleCount: 100,
            spread: 70,
            origin: { y: 0.6 }
        });
    }

    // Save budget data to localStorage
    const budgetData = {
        loyer, transport, nourriture, internet, eauElectricite, divers, revenu,
        totalBudget, epargne, advice
    };
    saveBudgetToLocalStorage(budgetData);

    // Create or update chart
    const ctx = document.getElementById('budget-chart').getContext('2d');
    const data = {
        labels: ['Loyer', 'Transport', 'Nourriture', 'Internet', 'Eau/Électricité', 'Divers'],
        datasets: [{
            data: [loyer, transport, nourriture, internet, eauElectricite, divers],
            backgroundColor: [
                '#1e3a8a',
                '#ea580c',
                '#10b981',
                '#f59e0b',
                '#8b5cf6',
                '#ef4444'
            ],
            borderWidth: 1
        }]
    };

    // Destroy existing chart if it exists
    if (budgetChart) {
        budgetChart.destroy();
    }

    budgetChart = new Chart(ctx, {
        type: 'pie',
        data: data,
        options: {
            responsive: true,
            plugins: {
                legend: {
                    position: 'bottom',
                },
                tooltip: {
                    callbacks: {
                        label: function(context) {
                            const label = context.label || '';
                            const value = context.parsed;
                            const total = context.dataset.data.reduce((a, b) => a + b, 0);
                            const percentage = ((value / total) * 100).toFixed(1);
                            return `${label}: ${value.toFixed(2)} FCFA (${percentage}%)`;
                        }
                    }
                }
            }
        }
    });
});

// Save to localStorage
function saveBudgetToLocalStorage(budgetData) {
    const budgets = JSON.parse(localStorage.getItem('studiiCashBudgets') || '[]');
    budgets.push({ ...budgetData, date: new Date().toISOString() });
    localStorage.setItem('studiiCashBudgets', JSON.stringify(budgets));
}

// Load budgets from localStorage
function loadBudgetsFromLocalStorage() {
    return JSON.parse(localStorage.getItem('studiiCashBudgets') || '[]');
}

// Export functionality
document.getElementById('export-pdf').addEventListener('click', function() {
    const { jsPDF } = window.jspdf;
    const doc = new jsPDF();

    html2canvas(document.getElementById('result'), { scale: 2, useCORS: true }).then(canvas => {
        const imgData = canvas.toDataURL('image/png');
        const imgWidth = 190;
        const imgHeight = (canvas.height * imgWidth) / canvas.width;
        doc.addImage(imgData, 'PNG', 10, 10, imgWidth, imgHeight);
        doc.save('budget-studiiCashBJ.pdf');
        Toastify({
            text: "Export PDF réussi !",
            duration: 3000,
            gravity: "top",
            position: "right",
            backgroundColor: "#10b981",
        }).showToast();
    });
});

document.getElementById('export-image').addEventListener('click', function() {
    html2canvas(document.getElementById('result'), { scale: 2, useCORS: true }).then(canvas => {
        const link = document.createElement('a');
        link.download = 'budget-studiiCashBJ.png';
        link.href = canvas.toDataURL('image/png');
        link.click();
        Toastify({
            text: "Export Image réussi !",
            duration: 3000,
            gravity: "top",
            position: "right",
            backgroundColor: "#10b981",
        }).showToast();
    });
});

// Reset functionality
document.getElementById('reset-btn').addEventListener('click', function() {
    // Reset form inputs
    document.getElementById('budget-form').reset();

    // Hide results
    document.getElementById('result').style.display = 'none';

    // Destroy chart if exists
    if (budgetChart) {
        budgetChart.destroy();
        budgetChart = null;
    }

    // Show reset toast
    Toastify({
        text: "Formulaire réinitialisé !",
        duration: 3000,
        gravity: "top",
        position: "right",
        backgroundColor: "#f59e0b",
    }).showToast();
});

// Informations Bénin - API Integration
class BeninInfoManager {
    constructor() {
        this.currentTab = 'prices';
        this.cache = {};
        this.cacheExpiry = 14 * 24 * 60 * 60 * 1000; // 14 jours en millisecondes
        this.init();
    }

    init() {
        // Tab switching
        document.querySelectorAll('.info-tab').forEach(tab => {
            tab.addEventListener('click', (e) => {
                this.switchTab(e.target.dataset.tab);
            });
        });

        // Load initial data
        this.loadData('prices');
    }

    switchTab(tabName) {
        this.currentTab = tabName;

        // Update active tab
        document.querySelectorAll('.info-tab').forEach(tab => {
            tab.classList.remove('active');
        });
        document.querySelector(`[data-tab="${tabName}"]`).classList.add('active');

        // Load data for this tab
        this.loadData(tabName);
    }

    async loadData(tabName) {
        const contentDiv = document.getElementById('benin-info-content');

        // Show loading
        contentDiv.innerHTML = '<div class="loading">Chargement des informations...</div>';

        // Check cache first with expiry
        const cachedData = this.getCachedData(tabName);
        if (cachedData) {
            this.displayData(tabName, cachedData);
            return;
        }

        try {
            let data;
            switch (tabName) {
                case 'prices':
                    data = await this.fetchMarketPrices();
                    break;
                case 'scholarships':
                    data = await this.fetchScholarships();
                    break;
                case 'jobs':
                    data = await this.fetchStudentJobs();
                    break;
                case 'news':
                    data = await this.fetchNews();
                    break;
            }

            // Cache the data with timestamp
            this.setCachedData(tabName, data);
            this.displayData(tabName, data);

        } catch (error) {
            console.error('Erreur lors du chargement des données:', error);
            contentDiv.innerHTML = '<div class="loading">Erreur de chargement. Vérifiez votre connexion internet.</div>';
        }
    }

    async fetchMarketPrices() {
        // Simulation d'API - En production, remplacer par de vraies APIs
        // Pour l'instant, on utilise des données statiques mais réalistes
        return [
            { item: 'Riz local (1kg)', price: '650 FCFA', trend: 'stable', location: 'Marché Dantokpa' },
            { item: 'Tomates (1kg)', price: '1200 FCFA', trend: 'up', location: 'Marché Missèbo' },
            { item: 'Huile rouge (1L)', price: '1800 FCFA', trend: 'down', location: 'Supermarchés' },
            { item: 'Pain français', price: '500 FCFA', trend: 'stable', location: 'Boulangeries' },
            { item: 'Ignames (1kg)', price: '800 FCFA', trend: 'up', location: 'Marchés locaux' }
        ];
    }

    async fetchScholarships() {
        return [
            {
                title: 'Bourse d\'Excellence UAC',
                description: 'Bourse pour étudiants méritants de l\'Université d\'Abomey-Calavi. Montant : 50,000 - 150,000 FCFA/an',
                deadline: '31 Mars 2024',
                contact: 'Service Social UAC'
            },
            {
                title: 'Programme Bénin Excellence',
                description: 'Programme gouvernemental pour étudiants en difficulté. Couvre frais académiques et aides alimentaires.',
                deadline: '15 Avril 2024',
                contact: 'Ministère de l\'Enseignement Supérieur'
            },
            {
                title: 'Bourses Campus France',
                description: 'Bourses pour études en France. Ouvert aux étudiants béninois avec excellent dossier.',
                deadline: '30 Juin 2024',
                contact: 'Ambassade de France'
            }
        ];
    }

    async fetchStudentJobs() {
        return [
            {
                title: 'Cours Particuliers',
                description: 'Donnez des cours en maths, physique, chimie. Tarif : 5,000 - 15,000 FCFA/heure selon le niveau.',
                platforms: 'Facebook groups, AEB, Universités'
            },
            {
                title: 'Saisie Informatique',
                description: 'Travail de saisie de données à domicile. Payé à la tâche : 500 - 1,000 FCFA/page.',
                platforms: 'Upwork, Fiverr, groupes WhatsApp'
            },
            {
                title: 'Distribution Flyers',
                description: 'Distribution de prospectus dans les quartiers. Payé à la journée : 10,000 - 15,000 FCFA.',
                platforms: 'Agences de communication, entreprises locales'
            },
            {
                title: 'Tutorat Universitaire',
                description: 'Aide aux étudiants en difficulté. Rémunération : 20,000 - 50,000 FCFA/mois.',
                platforms: 'Associations étudiantes, centres de tutorat'
            }
        ];
    }

    async fetchNews() {
        // Simulation de news - En production, connecter à une API de news béninoise
        return [
            {
                title: 'Nouveaux tarifs des transports en commun à Cotonou',
                summary: 'La mairie de Cotonou annonce une révision des tarifs ZEM à compter du 1er mars 2024.',
                date: '15 Février 2024',
                source: 'La Nation Bénin'
            },
            {
                title: 'Programme de bourses 2024-2025 ouvert',
                summary: 'Le gouvernement béninois lance un nouveau programme de bourses pour 5,000 étudiants.',
                date: '10 Février 2024',
                source: 'Ministère de l\'Enseignement Supérieur'
            },
            {
                title: 'Hausse des prix des denrées alimentaires',
                summary: 'L\'inflation touche particulièrement les produits importés. Les prix du riz augmentent de 15%.',
                date: '5 Février 2024',
                source: 'Banque Centrale du Bénin'
            }
        ];
    }

    getCachedData(tabName) {
        const cached = localStorage.getItem(`beninInfo_${tabName}`);
        if (!cached) return null;

        const { data, timestamp } = JSON.parse(cached);
        const now = Date.now();

        if (now - timestamp > this.cacheExpiry) {
            localStorage.removeItem(`beninInfo_${tabName}`);
            return null;
        }

        return data;
    }

    setCachedData(tabName, data) {
        const cacheData = {
            data: data,
            timestamp: Date.now()
        };
        localStorage.setItem(`beninInfo_${tabName}`, JSON.stringify(cacheData));
    }

    displayData(tabName, data) {
        const contentDiv = document.getElementById('benin-info-content');
        let html = '';

        switch (tabName) {
            case 'prices':
                html = data.map(item => `
                    <div class="info-item">
                        <div class="price-info">
                            <h4>${item.item}</h4>
                            <span class="price">${item.price}</span>
                        </div>
                        <p><strong>Lieu:</strong> ${item.location}</p>
                        <span class="price-trend ${item.trend}">Tendance: ${item.trend === 'up' ? '↗️ Augmentation' : item.trend === 'down' ? '↘️ Baisse' : '➡️ Stable'}</span>
                    </div>
                `).join('');
                break;

            case 'scholarships':
                html = data.map(item => `
                    <div class="info-item">
                        <h4>${item.title}</h4>
                        <p>${item.description}</p>
                        <p><strong>Date limite:</strong> ${item.deadline}</p>
                        <p><strong>Contact:</strong> ${item.contact}</p>
                    </div>
                `).join('');
                break;

            case 'jobs':
                html = data.map(item => `
                    <div class="info-item">
                        <h4>${item.title}</h4>
                        <p>${item.description}</p>
                        <p><strong>Où trouver:</strong> ${item.platforms}</p>
                    </div>
                `).join('');
                break;

            case 'news':
                html = data.map(item => `
                    <div class="info-item">
                        <h4>${item.title}</h4>
                        <p>${item.summary}</p>
                        <p><strong>Date:</strong> ${item.date} | <strong>Source:</strong> ${item.source}</p>
                    </div>
                `).join('');
                break;
        }

        contentDiv.innerHTML = html;
    }
}

// Tab switching functionality
document.addEventListener('DOMContentLoaded', function() {
    const loadingScreen = document.getElementById('loading-screen');
    const container = document.querySelector('.container');

    // Hide loading screen after 3 seconds
    setTimeout(() => {
        loadingScreen.style.animation = 'fadeOut 0.5s ease-in-out forwards';
        setTimeout(() => {
            loadingScreen.style.display = 'none';
            container.style.display = 'block';
        }, 500);
    }, 3000);

    // Main tab switching
    document.querySelectorAll('.main-tab').forEach(tab => {
        tab.addEventListener('click', (e) => {
            const section = e.target.dataset.section;

            // Update active main tab
            document.querySelectorAll('.main-tab').forEach(t => t.classList.remove('active'));
            e.target.classList.add('active');

            // Show corresponding section
            document.querySelectorAll('.section').forEach(s => s.classList.remove('active'));
            document.getElementById(`${section}-section`).classList.add('active');
        });
    });

    // Initialize Benin Info Manager
    new BeninInfoManager();
});
