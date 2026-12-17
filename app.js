/* ===== Réglages : à remplir une fois (voir LISEZ-MOI.md) ===== */
const CONFIG={
  SUPABASE_URL:"",        // ex. https://abcdxyz.supabase.co
  SUPABASE_ANON_KEY:"",   // clé "anon public" de Supabase (elle peut être publique)
  ALLOWED_DOMAIN:"esp.mr",
  MAX_MB:25,
  CONTACT_EMAIL:""        // e-mail des administrateurs, pour « Signaler un problème » (facultatif)
};

/* ===== Plan d'études IRT (2023). Matière = [code, nom, crédits, CM, TD, TP] (les heures ne sont pas affichées) ===== */
const POLES={he:{name:"Pôle Humanité et Entreprise",c:"var(--p-he)"},st:{name:"Pôle Scientifique et Technique",c:"var(--p-st)"},sp:{name:"Pôle Compétences de Spécialité",c:"var(--p-sp)"}};
const PLAN_IRT=[
{id:"s1",label:"Semestre 1",short:"S1",poles:[
 {p:"he",ues:[
  {code:"UE01",name:"Développement personnel - international",ems:[["HE11","Anglais",4,0,24,24],["HE12","Techniques de communications",2,6,18,0]]},
  {code:"UE02",name:"Projet industriel et entreprise",ems:[["HE13","Économie d'entreprise",2,7.5,7.5,9],["HE14","Projet Entrepreneuriat et Innovation",4,9,30,9]]}]},
 {p:"st",ues:[
  {code:"UE03",name:"Modélisation",ems:[["ST11","Probabilité et statistique",4,24,18,6],["ST12","Informatique",4,27,21,24]]},
  {code:"UE04",name:"Outils avancés de l'ingénieur",ems:[["ST13","Méthodes numériques",3,15,18,15],["ST14","Recherche opérationnelle",3,18,15,15]]}]},
 {p:"sp",ues:[
  {code:"UE05",name:"Système et Réseau",ems:[["IRT11","Réseaux informatiques",2,7.5,4.5,12],["IRT12","Systèmes d'exploitation I",2,7.5,7.5,9]]}]}]},
{id:"s2",label:"Semestre 2",short:"S2",poles:[
 {p:"he",ues:[
  {code:"UE06",name:"Développement personnel - international",ems:[["HE21","Anglais",4,0,24,24],["HE22","Communication de l'entreprise",2,6,18,0]]},
  {code:"",name:"Projet industriel et entreprise",ems:[["HE24","Projet Entrepreneuriat et Innovation",4,9,24,15]]}]},
 {p:"st",ues:[
  {code:"UE08",name:"Outils avancés de l'ingénieur",ems:[["ST21","Signaux et systèmes",2,7.5,7.5,9],["ST22","Analyse et traitement des données",2,7.5,7.5,9],["ST23","Bases de données",2,3,9,12]]}]},
 {p:"sp",ues:[
  {code:"UE09",name:"Développement logiciel",ems:[["IRT21","Programmation C/C++ et structures de données",2,7.5,7.5,9],["IRT22","Programmation orientée objet Java",3,12,9,15],["IRT23","Génie logiciel",2,7.5,7.5,9]]},
  {code:"UE10",name:"Système et Réseau",ems:[["IRT24","Routage",1.5,0,0,0],["IRT25","Codage canal",1.5,6,3,9]]},
  {code:"UE11",name:"Systèmes d'information",ems:[["IRT26","Méthodologies de conception des SI",2,7.5,7.5,9],["IRT27","Système de gestion de bases de données",2,7.5,7.5,9]]}]}]},
{id:"s3",label:"Semestre 3",short:"S3",poles:[
 {p:"he",ues:[
  {code:"UE10",name:"Développement personnel - international",ems:[["HE31","Anglais",4,0,24,24],["HE32","Projet professionnel et personnel (PPP)",2,0,12,12],["HE33","Sociologie et entreprise",2,9,15,0]]},
  {code:"UE11",name:"Projet industriel et entreprise",ems:[["HE34","Gestion d'entreprise",2,9,9,6],["HE35","Projet industriel en entreprise (PIE)",2,0,24,0]]}]},
 {p:"sp",ues:[
  {code:"UE12",name:"Développement logiciel",ems:[["IRT31","Développement JEE",3,9,9,18],["IRT32","Intelligence artificielle",2,7.5,7.5,9],["IRT33","Théorie des langages et compilation",2,7.5,7.5,9]]},
  {code:"UE13",name:"Système et Réseau",ems:[["IRT34","Communications numériques",2,0,0,0],["IRT35","Architecture",3,12,12,12]]},
  {code:"UE14",name:"Système et Réseau",ems:[["IRT36","Réseaux mobiles",2,7.5,7.5,9],["IRT37","Réseaux d'opérateurs",2,7.5,7.5,9],["IRT38","IoT",2,7.5,7.5,9]]}]}]},
{id:"s4",label:"Semestre 4",short:"S4",poles:[
 {p:"he",ues:[
  {code:"UE15",name:"Développement personnel - international",ems:[["HE41","Langue étrangère : Anglais (niveau 4)",4,0,24,24],["HE42","Projet professionnel et personnel (PPP)",2,0,12,12],["HE43","Gestion des ressources humaines",2,9,9,6]]},
  {code:"UE16",name:"Projet industriel et entreprise",ems:[["HE44","Droit de l'entreprise et propriété intellectuelle",2,15,9,0],["HE45","Projet industriel en entreprise (PIE)",2,0,24,0]]}]},
 {p:"sp",ues:[
  {code:"UE17",name:"Développement logiciel",ems:[["IRT41","Technologies web",2,7.5,7.5,9],["IRT42","Projet JEE avancé",2,0,0,24,"jee"],["IRT42","Développement mobile",2,0,0,24,"mobile"]]},
  {code:"UE18",name:"Systèmes d'information",ems:[["IRT43","Big Data",2,7.5,7.5,9],["IRT44","Deep Learning",2,7.5,7.5,9],["IRT45","Virtualisation et Cloud",2,7.5,7.5,9]]},
  {code:"UE19",name:"Système et Réseau",ems:[["IRT46","Sécurité informatique",2,7.5,7.5,9],["IRT47","Next generation networks",2,7.5,7.5,9],["IRT48","Systèmes d'exploitation avancés",2,7.5,7.5,9]]}]}]},
{id:"s5",label:"Semestre 5",short:"S5",poles:[
 {p:"he",ues:[
  {code:"UE20",name:"Développement personnel - international",ems:[["HE51","Anglais",2,0,12,12],["HE52","Projet professionnel et personnel (PPP)",2,0,12,12]]},
  {code:"UE21",name:"Projet industriel et entreprise",ems:[["HE53","Méthodologies de la recherche scientifique",2,7.5,7.5,9],["HE54","Marketing",2,7.5,7.5,9],["HE55","Mondialisation et enjeux de développement durable",2,12,12,0]]}]},
 {p:"sp",ues:[
  {code:"UE22",name:"Outils avancés",ems:[["IRT51","Sécurité informatique",3,12,12,12],["IRT52","SIG et applications en télécommunications",3,9,9,18],["IRT53","Cloud et IoT",2,7.5,7.5,9]]},
  {code:"UE23",name:"",ems:[["IRT54","Certificats CISCO : CCNA 1, 2, 3, 4",4,15,0,33],["IRT55","Certificat Agile",2,6,0,18]]},
  {code:"UE24",name:"Options IRT",ems:[["IRT56","Algorithmique avancée et complexité",2,7.5,7.5,9],["IRT57","Cryptographie",2,7.5,7.5,9],["IRT58","Radar et télédétection",2,7.5,7.5,9],["IRT59","Communication par satellite",2,7.5,7.5,9]]},
  {code:"UE25",name:"Entrepreneuriat",ems:[["HE56","Construire son business model",2,7.5,7.5,9],["HE57","Construire son business plan : marketing et ressources",2,7.5,7.5,9],["HE58","Construire son business plan : juridique et financier",2,7.5,7.5,9]]}]}]}
];
const PLAN_SID=[
{id:"s1",label:"Semestre 1",short:"S1",poles:[{p:"",ues:[
 {code:"UE07",name:"Fondation statistique",ems:[["SID11","Logiciels statistique (R)",2.0,6.0,6.0,12.0],["SID12","Théorie de la mesure",2.0,12.0,12.0,0]]}
 ]}]},
{id:"s2",label:"Semestre 2",short:"S2",poles:[{p:"",ues:[
 {code:"UE08",name:"Ingénierie statistique",ems:[["SID21","Probabilités avancées, estimations et tests",3.0,12.0,15.0,9.0],["SID22","Statistique descriptive appliquées",3.0,9.0,12.0,15.0],["SID23","Logiciels statistique II (Python)",3.0,9.0,12.0,15.0]]},
 {code:"UE09",name:"Modélisation économique",ems:[["SID24","Comportements microéconomiques",2.0,15.0,9.0,0.0],["SID25","Modélisation macroéconomique 1",2.0,15.0,9.0,0.0],["SID26","Outils de Recherche Quantitative",1.0,3.0,3.0,6.0]]}
 ]}]},
{id:"s3",label:"Semestre 3",short:"S3",poles:[{p:"",ues:[
 {code:"UE12",name:"Informatique pour la statistique",ems:[["SID31","DataOps : outils système pour les données",2.0,7.5,7.5,9.0],["SID32","Bases de données avancées",2.0,6.0,6.0,12.0],["SID38","ETL",2.0,7.5,7.5,9.0]]},
 {code:"UE13",name:"Sondage et Apprentissage",ems:[["SID33","Techniques d'enquêtes et Sondage",3.0,15.0,12.0,9.0],["SID34","Apprentissage statistique",2.0,7.5,7.5,9.0]]},
 {code:"UE14",name:"Modélisation économique",ems:[["SID35","Econométrie I",3.0,18.0,12.0,6.0],["SID36","Modélisation macroéconomique 2",2.0,15.0,9.0,0.0],["SID37","Introduction à la Gestion Financière des Entreprise",2.0,12.0,12.0,0]]}
 ]}]},
{id:"s4",label:"Semestre 4",short:"S4",poles:[{p:"",ues:[
 {code:"UE17",name:"Modélisation économique",ems:[["SID41","Econométrie II",3.0,12.0,12.0,12.0],["SID42","Introduction à la gestion bancaire internationale",2.0,15.0,9.0,0.0],["SID43","Théorie des jeux",2.0,15.0,9.0,0.0]]},
 {code:"UE18",name:"Informatique pour la data science",ems:[["SID44","Business Data Challenge",2.0,0,0,0],["SID45","Big Data",2.0,7.5,7.5,9.0]]},
 {code:"UE19",name:"Apprentissage statistique",ems:[["SID46","Traitement des données manquantes",2.0,9.0,6.0,9.0],["SID47","Apprentissage statistique avancé",3.0,12.0,12.0,12.0],["SID48","AI",2.0,7.5,7.5,9.0]]}
 ]}]},
{id:"s5",label:"Semestre 5",short:"S5",poles:[{p:"",ues:[
 {code:"UE22",name:"Modélisation Statistiques",ems:[["SID51","Statistique computationnelle",3.0,9.0,9.0,18.0],["SID52","Processus stochastique",2.0,12.0,6.0,6.0],["SID53","Econométrie avancée",3.0,18.0,12.0,6.0]]},
 {code:"UE23",name:"Certificats",ems:[["SID54","Certificat Apache Spark",2.0,0,0,0],["SID55","Certificat Apache Hadoop",2.0,0,0,0]]},
 {code:"UE24",name:"Options SID",ems:[["SID56","Business Intelligence",2.0,7.5,7.5,9.0],["SID57","Cartographie",2.0,7.5,7.5,9.0],["SID58","Méthodes de suivi évaluation",2.0,12.0,6.0,6.0],["SID59","Sécurité et confidentialité des données",2.0,7.5,7.5,9.0]]}
 ]}]}
];
const PLAN_MPG=[
{id:"s1",label:"Semestre 1",short:"S1",poles:[{p:"",ues:[
 {code:"UE05",name:"Etudes des structures",ems:[["MPG11","Mécanique des Milieux Continus",2.0,15.0,9.0,0.0],["MPG12","Introduction à la géologie",2.0,7.5,7.5,9.0]]}
 ]}]},
{id:"s2",label:"Semestre 2",short:"S2",poles:[{p:"",ues:[
 {code:"UE08",name:"Matériaux et géodynamique",ems:[["MPG21","Géodynamique globale et minéralisations associées",2.0,7.5,7.5,9.0],["MPG22","Résistance des Matériaux (RdM)",2.0,7.5,7.5,9.0]]},
 {code:"UE09",name:"Cartographie, topographie et imagerie",ems:[["MPG23","Cartographie et topographie",2.0,7.5,7.5,9.0],["MPG24","SIG-Télédétection",2.0,4.0,2.0,18.0],["MPG25","Imagerie et cartographie minière",2.0,2.0,2.0,20.0]]},
 {code:"UE10",name:"Initiation à l'exploitation minière et pétrolière",ems:[["MPG26","Exploitation minière I",2.0,7.5,7.5,9.0],["MPG27","Exploitation pétrolière",2.0,7.5,7.5,9.0]]}
 ]}]},
{id:"s3",label:"Semestre 3",short:"S3",poles:[{p:"",ues:[
 {code:"UE13",name:"Géologie fondamentale",ems:[["MPG31","Pétrologie sédimentaire",2.0,7.5,7.5,9.0],["MPG32","Géologie structurale et de terrain",3.0,9.0,9.0,18.0],["MPG33","Pétrologie endogène",3.0,10.5,10.5,15.0]]},
 {code:"UE14",name:"Hydrogéomécanique",ems:[["MPG34","Mécanique des fluides",2.0,7.5,7.5,9.0],["MPG35","Hydrologie et hydrogéologie",2.0,7.5,7.5,9.0],["MPG36","Géotechnique",2.0,7.5,7.5,9.0]]},
 {code:"UE15",name:"Outils de la géologie",ems:[["MPG37","Géophysique",3.0,7.5,7.5,9.0],["MPG38","Forage et diagraphie",2.0,7.5,7.5,9.0]]}
 ]}]},
{id:"s4",label:"Semestre 4",short:"S4",poles:[{p:"",ues:[
 {code:"UE18",name:"Valorisation des ressources minérales",ems:[["MPG41","Géologie des matières preminières minérales",2.0,7.5,7.5,9.0],["MPG42","Ressources naturelles de la Mauritanie",2.0,7.5,7.5,9.0],["MPG43","Projet minier",2.0,6.0,6.0,12.0]]},
 {code:"UE19",name:"Caractérisation des matériaux géologiques",ems:[["MPG44","Génie des procédés et chimie appliquée",2.0,7.5,7.5,9.0],["MPG45","Impact environnemental des industries extractives",2.0,7.5,7.5,9.0],["MPG46","Géomécanique",2.0,7.5,7.5,9.0]]},
 {code:"UE20",name:"Géostatistique et traitement des minerais",ems:[["MPG47","Méthodes physico-chimiques de séparation",4.0,15.0,15.0,18.0],["MPG48","Géostatistique et géomodélisation",2.0,7.5,7.5,9.0]]}
 ]}]},
{id:"s5",label:"Semestre 5",short:"S5",poles:[{p:"",ues:[
 {code:"UE23",name:"Estimation des ressources minières",ems:[["MPG51","Exploitation minière II",2.0,7.5,7.5,9.0],["MPG52","Opérations unitaires des procédés de traitement et bilan matière",2.0,7.5,7.5,9.0],["MPG53","Gestion de la maintenance des engins miniers",4.0,15.0,15.0,18.0]]},
 {code:"UE24",name:"Exploitation minière",ems:[["MPG54","Métallurgie extractive",2.0,7.5,7.5,9.0],["MPG55","Planification minière et géométallurgie",2.0,7.5,7.5,9.0],["MPG56","Exhaure",2.0,7.5,7.5,9.0]]},
 {code:"UE25",name:"Production pétrolière et gazière",ems:[["MPG57","Forage, tubage et cimentation",2.0,7.5,7.5,9.0],["MPG58","Complétion et workover",2.0,7.5,7.5,9.0],["MPG59","Production pétrolière et gazière",2.0,7.5,7.5,9.0]]},
 {code:"UE25",name:"Entreprises des matières preminières",ems:[["MPG57","Economie minière & Droit minier",2.0,7.5,7.5,9.0,"b"],["MPG58","Gestion des déchets et recyclage",2.0,7.5,7.5,9.0,"b"],["MPG59","Sécurité, qualité, assurance",2.0,7.5,7.5,9.0,"b"]]}
 ]}]}
];
const PLAN_GE=[
{id:"s1",label:"Semestre 1",short:"S1",poles:[
 {p:"he",ues:[
  {code:"UE01",name:"Développement personnel - international",ems:[["HE11","Anglais",4,0,24,24],["HE12","Techniques de communications",2,6,6,12]]},
  {code:"UE02",name:"Économie et entrepreneuriat",ems:[["HE13","Économie d'entreprise",2,9,15,0],["HE14","Projet Entrepreneuriat et Innovation",4,9,3,36]]}]},
 {p:"st",ues:[
  {code:"UE03",name:"Modélisation",ems:[["ST11","Probabilité et statistique",4,24,18,6],["ST12","Informatique",4,21,6,21]]},
  {code:"UE04",name:"Outils avancés de l'ingénieur",ems:[["ST13","Méthodes numériques",3,15,15,6],["ST14","Recherche opérationnelle",3,18,9,9]]}]},
 {p:"sp",ues:[
  {code:"UE05",name:"Électricité fondamentale",ems:[["GE11","Lois fondamentales de l'électricité",2,12,9,3],["GE12","Circuits à courant alternatif",2,7.5,7.5,9]]}]}]},
{id:"s2",label:"Semestre 2",short:"S2",poles:[
 {p:"he",ues:[
  {code:"UE06",name:"Développement personnel et entrepreneuriat",ems:[["HE21","Anglais",4,0,24,24],["HE22","Communication de l'entreprise",2,6,6,12],["HE23","Projet Entrepreneuriat et Innovation",4,9,3,36]]}]},
 {p:"st",ues:[
  {code:"UE07",name:"Outils avancés de l'ingénieur",ems:[["ST21","Signaux et systèmes",2,7.5,7.5,9],["ST22","Machine learning",2,7.5,7.5,9],["ST23","Bases de données",2,3,9,12]]}]},
 {p:"sp",ues:[
  {code:"UE08",name:"Systèmes électroniques",ems:[["GE21","Électronique analogique",2,7.5,7.5,9],["GE22","Électronique numérique",2,7.5,7.5,9],["GE23","Électronique modulaire",2,7.5,7.5,9]]},
  {code:"UE09",name:"Systèmes électriques 1",ems:[["GE24","Machines électriques 1",3,15,12,9],["GE25","Mesure et instrumentation",2,7.5,7.5,9]]},
  {code:"UE10",name:"Automatique et programmation",ems:[["GE26","Systèmes linéaires asservis continus",2,7.5,7.5,9],["GE27","Programmation C",1,0,12,0]]}]}]}
];
const CATS=[{id:"cours",label:"Cours"},{id:"td",label:"TD"},{id:"tp",label:"TP"},{id:"devoirs",label:"Archive devoirs"},{id:"examens",label:"Archive examens"}];

/* Filières de l'ESP. "plan" = plan d'études (semestres > pôles > modules > matières). Les filières sans plan s'affichent « Bientôt ». */
const FILIERES=[
 {id:"gche",code:"GC-HE",name:"Génie Civil, Hydraulique et Environnement",h:205,plan:null},
 {id:"ge",code:"GE",name:"Génie Électrique",h:45,plan:PLAN_GE,note:"Les semestres 1 et 2 sont en ligne. Les semestres 3 à 5 arrivent bientôt."},
 {id:"gm",code:"GM",name:"Génie Mécanique",h:15,plan:null},
 {id:"irt",code:"IRT",name:"Informatique, Réseaux et Télécommunications",h:140,plan:PLAN_IRT},
 {id:"mpg",code:"MPG",name:"Mines, Pétrole et Gaz",h:275,plan:PLAN_MPG},
 {id:"sid",code:"SID",name:"Statistique et Ingénierie de Données",h:335,plan:PLAN_SID}
];
const courseId=(f,s,e)=>f.id+"-"+s.id+"-"+e[0].toLowerCase()+(e[6]?"-"+e[6]:"");
const COURSES={};
FILIERES.filter(f=>f.plan).forEach(f=>f.plan.forEach(s=>s.poles.forEach(pl=>pl.ues.forEach(u=>u.ems.forEach(e=>{
  const id=courseId(f,s,e);
  COURSES[id]={id,code:e[0],name:e[1],cr:e[2],cm:e[3],td:e[4],tp:e[5],fil:f,sem:s,pole:pl.p,ue:u};
})))));

/* Documents d'exemple, affichés tant que Supabase n'est pas configuré */
const DEMO=[
 {id:"d1",course:"irt-s1-he11",category:"cours",title:"Grammar review : fiche de révision",year:"2025-2026",author_name:"Exemple",file_name:"grammar.pdf",file_size:482000,created_at:"2026-12-01"},
 {id:"d2",course:"irt-s1-he11",category:"examens",title:"Examen final 2024",year:"2024-2025",author_name:"Exemple",file_name:"examen-2024.pdf",file_size:760000,created_at:"2026-11-20"},
 {id:"d3",course:"irt-s1-st11",category:"td",title:"TD 2 : lois de probabilité (corrigé)",year:"2025-2026",author_name:"Exemple",file_name:"td2.pdf",file_size:1250000,created_at:"2026-11-28"},
 {id:"d4",course:"irt-s1-st11",category:"cours",title:"Cours complet de probabilités",year:"2025-2026",author_name:"Exemple",file_name:"proba.pdf",file_size:2100000,created_at:"2026-11-10"},
 {id:"d5",course:"irt-s2-irt22",category:"tp",title:"TP 1 : classes et objets",year:"2025-2026",author_name:"Exemple",file_name:"tp1.zip",file_size:95000,created_at:"2026-12-05"},
 {id:"d6",course:"irt-s2-irt22",category:"devoirs",title:"Devoir maison : gestion de bibliothèque",year:"2024-2025",author_name:"Exemple",file_name:"dm.docx",file_size:310000,created_at:"2026-10-12"},
 {id:"d7",course:"irt-s3-irt31",category:"cours",title:"Servlets et JSP",year:"2025-2026",author_name:"Exemple",file_name:"jee.pdf",file_size:1800000,created_at:"2026-12-09"}
];

const $=id=>document.getElementById(id);
const esc=t=>String(t??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const norm=s=>String(s).normalize("NFD").replace(/[̀-ͯ]/g,"").toLowerCase();
const demo=!CONFIG.SUPABASE_URL||!CONFIG.SUPABASE_ANON_KEY;
const sb=demo?null:supabase.createClient(CONFIG.SUPABASE_URL,CONFIG.SUPABASE_ANON_KEY);
let docs=demo?DEMO:[],user=null,q="",yearFilter="",grpFilter="",loaded=demo,loadError=false;
const fmtH=n=>String(n).replace(".",",");
const isEsp=u=>!!u&&(u.email||"").toLowerCase().endsWith("@"+CONFIG.ALLOWED_DOMAIN);
const canAdd=()=>isEsp(user);
const hint=()=>canAdd()?"":user
  ?`<p class="hint">Ton compte (${esc(user.email)}) n'est pas une adresse @${esc(CONFIG.ALLOWED_DOMAIN)} : tu peux consulter les documents, pas en ajouter.</p>`
  :`<p class="hint">Pour ajouter un document, <button class="link" type="button" data-login>connecte-toi avec ton e-mail ESP</button>.</p>`;
const fsize=n=>n>=1048576?(n/1048576).toFixed(1).replace(".",",")+" Mo":Math.max(1,Math.round(n/1024))+" Ko";
const ext=n=>(String(n).split(".").pop()||"").toUpperCase().slice(0,4);
const fileUrl=d=>d.file_path&&sb?sb.storage.from("documents").getPublicUrl(d.file_path).data.publicUrl:"";
function toast(t){const e=$("toast");e.textContent=t;e.hidden=false;clearTimeout(toast.t);toast.t=setTimeout(()=>e.hidden=true,4000);}
function say(id,t,err){const e=$(id);e.textContent=t;e.hidden=!t;e.classList.toggle("err",!!err);}
function academicYears(){const n=new Date(),y=n.getMonth()>=8?n.getFullYear():n.getFullYear()-1;return[0,1,2,3,4,5].map(i=>`${y-i}-${y-i+1}`);}
const YEARS=academicYears();
const countFor=(id,cat)=>docs.filter(d=>d.course===id&&(!cat||d.category===cat)).length;

/* ===== Navigation par le hash : # (filières), #irt, #irt-s2 (semestre), #irt-s2-irt22 (matière), #irt-s2-irt22-td (rubrique) ===== */
function route(){
  const h=decodeURIComponent(location.hash.slice(1)).toLowerCase();
  const m=h.match(/^(.*)-(cours|td|tp|devoirs|examens)$/);
  if(m&&COURSES[m[1]])return{view:"course",id:m[1],cat:m[2]};
  if(COURSES[h])return{view:"course",id:h,cat:"cours"};
  const mm=h.match(/^([a-z]+)(?:-(s\d))?$/),f=mm&&FILIERES.find(x=>x.id===mm[1]);
  if(f){const sem=f.plan&&(f.plan.find(x=>x.id===mm[2])||f.plan[0]);return{view:"fil",fil:f.id,sem:sem&&sem.id};}
  return{view:"home"};
}

function emRow(c){
  const n=countFor(c.id);
  return `<a class="em" href="#${c.id}"><span class="code">${esc(c.code)}</span><span class="nm">${esc(c.name)}</span>
    <span class="go"><span>${fmtH(c.cr)} crédit${c.cr>1?"s":""}</span>${n?`<b>${n} document${n>1?"s":""}</b>`:""}</span>
</a>`;
}
const SEARCH_SVG='<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>';
function heroTools(){
  return `<div class="row"><div class="search">${SEARCH_SVG}<input id="q" type="search" value="${esc(q)}" placeholder="Une matière ou un code : Géologie, IRT22, Statistique…" aria-label="Rechercher une matière" autocomplete="off"></div>
    ${canAdd()?'<button class="btn" type="button" data-add>+ Ajouter un document</button>':""}</div>${hint()}`;
}
function searchResults(){
  const nq=norm(q.trim());
  const hits=Object.values(COURSES).filter(c=>norm([c.code,c.name,c.ue.name,c.ue.code,c.sem.label,c.fil.code,c.fil.name].join(" ")).includes(nq));
  return `<h2 class="h2">Résultats</h2><p class="sub">${hits.length} matière${hits.length>1?"s":""} pour « ${esc(q)} »</p>`+
    (hits.length?`<div class="ue" style="--pc:var(--accent)">${hits.map(c=>`<div><small class="rl">${esc(c.fil.code)} · ${esc(c.sem.label)} · ${esc(c.ue.name||c.ue.code)}</small>${emRow(c)}</div>`).join("")}</div>`
    :`<div class="empty"><b>Aucune matière trouvée.</b>Essaie un code (IRT22) ou un mot plus court.</div>`);
}
function latestBlock(fid){
  const sorted=docs.filter(d=>COURSES[d.course]&&(!fid||COURSES[d.course].fil.id===fid)).sort((a,b)=>String(b.created_at||"").localeCompare(String(a.created_at||""))).slice(0,6);
  if(!sorted.length)return"";
  return `<section class="latest"><h2 class="h2">Derniers ajouts</h2><p class="sub">${fid?"Les documents les plus récents de cette filière.":"Les documents les plus récents, toutes filières confondues."}</p><ul>${sorted.map(d=>{const c=COURSES[d.course];if(!c)return"";
    return `<li><a href="#${c.id}-${d.category}"><small>${esc(c.fil.code)} · ${esc(c.code)} · ${esc(CATS.find(x=>x.id===d.category)?.label||"")}</small><b>${esc(d.title)}</b><small>${esc(c.name)}</small></a></li>`;}).join("")}</ul></section>`;
}
function homeView(){
  const cards=FILIERES.map(f=>{
    return `<a class="fil${f.plan?"":" soon"}" href="#${f.id}" style="--fc:hsl(${f.h} 50% 42%)"><b>${esc(f.code)}</b><span>${esc(f.name)}</span>${f.plan?"":"<small>Bientôt disponible</small>"}</a>`;}).join("");
  return `<section class="hero"><div class="wrap">
    <h1>Les archives de l'ESP, au même endroit.</h1>
    <p class="lead">Cours, TD, TP, devoirs et examens des années précédentes, classés par filière, semestre et matière. Les étudiants connectés avec leur e-mail ESP peuvent y ajouter leurs documents.</p>
    ${heroTools()}</div></section>
    <main><div class="wrap">${q?searchResults():`<h2 class="h2">Choisis ta filière</h2><p class="sub">Les autres filières apparaissent dès que leur plan d'études est ajouté.</p><div class="fils">${cards}</div><div style="height:34px"></div>${latestBlock()}`}</div></main>`;
}
function filView(r){
  const f=FILIERES.find(x=>x.id===r.fil);
  const crumbs=`<nav class="crumbs" aria-label="Fil d'Ariane"><a href="#">Toutes les filières</a><span aria-hidden="true">›</span><span>${esc(f.code)}</span></nav>`;
  if(!f.plan)return `<section class="hero"><div class="wrap">${crumbs}<h1>${esc(f.name)}</h1>
    <div class="empty" style="margin-top:20px"><b>Le plan d'études de ${esc(f.code)} arrive bientôt.</b>Les matières et les documents de cette filière seront ajoutés dès que son plan d'études sera en ligne.<a class="btn small" href="#">Voir les autres filières</a></div></div></section>`;
  const sem=f.plan.find(s=>s.id===r.sem);
  const sems=f.plan.map(s=>{const n=Object.values(COURSES).filter(c=>c.sem===s).length;
    return `<a class="sem" href="#${f.id}-${s.id}" ${s.id===sem.id&&!q?'aria-current="page"':""}><b>${s.short}</b><span>${n} matières</span></a>`;}).join("");
  const GROUP={he:"tc",st:"tc",sp:"sp","":"sp"};
  const tc=sem.poles.filter(pl=>GROUP[pl.p||""]==="tc"),spe=sem.poles.filter(pl=>GROUP[pl.p||""]==="sp");
  const poles=(list,head)=>list.map(pl=>`<section class="pole" style="--pc:${pl.p?POLES[pl.p].c:"var(--accent)"}">${pl.p&&head?`<h3><i></i>${esc(POLES[pl.p].name)}</h3>`:""}<div class="ues">`+
    pl.ues.map(u=>`<article class="ue"><header>${u.code?`<small>${esc(u.code)}</small>`:""}<b>${esc(u.name||"Module "+u.code)}</b></header>${u.ems.map(e=>emRow(COURSES[courseId(f,sem,e)])).join("")}</article>`).join("")+`</div></section>`).join("");
  const groups=[["tc","Tronc commun",tc,true],["sp","Spécialité "+f.code,spe,false]].filter(x=>x[2].length&&(!grpFilter||grpFilter===x[0]));
  const seg=tc.length&&spe.length?`<div class="seg" role="group" aria-label="Type de matières">${[["","Tout"],["tc","Tronc commun"],["sp","Spécialité"]].map(([v,l])=>`<button type="button" data-grp="${v}" aria-pressed="${grpFilter===v}">${l}</button>`).join("")}</div>`:"";
  const body=q?searchResults():`<div class="semhead"><div><h2 class="h2">${esc(sem.label)}</h2><p class="sub">Choisis une matière pour voir ses cours, TD, TP et archives.</p></div>${seg}</div>`+
    groups.map(([g,label,list,head])=>`<section class="grp"><h2 class="grp-h">${esc(label)}</h2>${poles(list,head)}</section>`).join("");
  return `<section class="hero"><div class="wrap">${crumbs}<h1>${esc(f.name)}</h1>
    <p class="lead">Choisis un semestre, puis une matière.</p>${f.note?`<p class="note">${esc(f.note)}</p>`:""}${heroTools()}</div></section>
    <div class="sems"><div class="wrap" role="navigation" aria-label="Semestres">${sems}</div></div>
    <main><div class="wrap">${body}${q?"":latestBlock(f.id)}</div></main>`;
}

function courseView(r){
  const c=COURSES[r.id],cat=CATS.find(x=>x.id===r.cat);
  const tabs=CATS.map(t=>{const n=countFor(c.id,t.id);return `<a class="tab" role="tab" href="#${c.id}-${t.id}" ${t.id===r.cat?'aria-current="page"':""}>${esc(t.label)}<em>${loaded?n:"·"}</em></a>`;}).join("");
  const list=docs.filter(d=>d.course===c.id&&d.category===r.cat&&(!yearFilter||d.year===yearFilter))
    .sort((a,b)=>b.year.localeCompare(a.year)||String(b.created_at||"").localeCompare(String(a.created_at||"")));
  const years=[...new Set(docs.filter(d=>d.course===c.id&&d.category===r.cat).map(d=>d.year))].sort().reverse();
  const rows=!loaded?`<div class="empty"><b>${loadError?"Impossible de charger les documents.":"Chargement des documents…"}</b>${loadError?'<button class="btn small" type="button" data-retry>Réessayer</button>':""}</div>`:list.length?list.map(d=>{const u=fileUrl(d),mine=user&&d.author_id&&d.author_id===user.id;
    return `<article class="doc"><div class="ext" aria-hidden="true">${esc(ext(d.file_name))}</div><h4>${esc(d.title)}</h4>
      <div class="by">${esc(d.year)} · par ${esc(d.author_name||"un étudiant")} · ${fsize(d.file_size)}</div>
      <div class="act">${u?`<a class="btn small" href="${esc(u)}" target="_blank" rel="noopener">Ouvrir le fichier</a>`:`<span class="chip o">Exemple</span>`}${mine?`<button class="link danger" type="button" data-del="${esc(d.id)}">Supprimer</button>`:""}</div></article>`;}).join("")
    :`<div class="empty"><b>${yearFilter?"Rien pour cette année.":"Rien dans « "+esc(cat.label)+" » pour l'instant."}</b>${yearFilter?"Choisis une autre année.":(canAdd()?"Sois le premier à ajouter un document ici.":"Reviens plus tard, ou connecte-toi pour en ajouter.")}${canAdd()&&!yearFilter?'<button class="btn small" type="button" data-add>+ Ajouter un document</button>':""}</div>`;
  return `<section class="hero"><div class="wrap">
    <nav class="crumbs" aria-label="Fil d'Ariane"><a href="#">Filières</a><span aria-hidden="true">›</span><a href="#${c.fil.id}">${esc(c.fil.code)}</a><span aria-hidden="true">›</span><a href="#${c.fil.id}-${c.sem.id}">${esc(c.sem.label)}</a><span aria-hidden="true">›</span><span>${esc(c.ue.name||c.ue.code)}</span></nav>
    <div class="ch"><div class="chips"><span class="chip">${esc(c.fil.code)}</span><span class="chip">${esc(c.code)}</span>${c.pole?`<span class="chip o">${esc(POLES[c.pole].name)}</span>`:""}</div>
    <h1>${esc(c.name)}</h1>
    <div class="chips"><span class="chip o">${fmtH(c.cr)} crédit${c.cr>1?"s":""}</span></div></div>
    <div class="tabs" role="tablist" aria-label="Rubriques">${tabs}</div></div></section>
    <main style="padding-top:0"><div class="wrap">
    <div class="tools"><span class="count">${loaded?list.length+" document"+(list.length>1?"s":""):""}</span>
    <div class="row">${years.length>1?`<select id="yearSel" aria-label="Année"><option value="">Toutes les années</option>${years.map(y=>`<option ${y===yearFilter?"selected":""}>${esc(y)}</option>`).join("")}</select>`:""}
    ${canAdd()?'<button class="btn small" type="button" data-add>+ Ajouter ici</button>':""}</div></div>
    ${canAdd()?"":hint()}
    <div class="docs">${rows}</div></div></main>`;
}

let lastKey="";
function render(){
  const r=route(),key=r.view+(r.id||"")+(r.cat||"")+(r.fil||"")+(r.sem||"");
  if(key!==lastKey){yearFilter="";grpFilter="";lastKey=key;if(r.view==="course")window.scrollTo(0,0);}
  const hadFocus=document.activeElement&&document.activeElement.id==="q";
  $("app").innerHTML=r.view==="course"?courseView(r):r.view==="fil"?filView(r):homeView();
  if(hadFocus){const i=$("q");i.focus();i.setSelectionRange(i.value.length,i.value.length);}
}
function drawAuth(){
  $("who").innerHTML=user?`<span>${esc(user.email)}</span><button class="link" id="logout" type="button">Se déconnecter</button>`:`<button class="btn small ghost" id="login" type="button">Se connecter</button>`;
  const n=$("note");n.hidden=!demo;
  if(demo)n.textContent="Mode démo : documents d'exemple. « Se connecter » simule un étudiant ESP. Connecte Supabase pour activer l'envoi réel de fichiers.";
}
async function load(){
  if(demo)return;
  const {data,error}=await sb.from("documents").select("*").eq("hidden",false).order("created_at",{ascending:false});
  if(error){loadError=true;loaded=false;render();return;}
  docs=data;loaded=true;loadError=false;render();
}

/* ===== Événements ===== */
window.addEventListener("hashchange",()=>{q="";render();});
document.addEventListener("input",e=>{if(e.target.id==="q"){q=e.target.value;if(route().view!=="course")render();}});
document.addEventListener("change",e=>{if(e.target.id==="yearSel"){yearFilter=e.target.value;render();}});
document.addEventListener("click",e=>{
  const c=e.target.closest("[data-close]");if(c)$(c.dataset.close).close();
  if(e.target.closest("[data-add]"))openAdd();
  if(e.target.id==="login"||e.target.closest("[data-login]"))openLogin();
  if(e.target.id==="logout")logout();
  const gb=e.target.closest("[data-grp]");if(gb){grpFilter=gb.dataset.grp;render();}
  if(e.target.closest("[data-retry]")){loadError=false;render();load();}
  const del=e.target.closest("[data-del]");if(del)removeDoc(del.dataset.del);
});

/* ===== Listes du formulaire ===== */
$("f-course").innerHTML=FILIERES.filter(f=>f.plan).map(f=>f.plan.map(sm=>`<optgroup label="${esc(f.code)} · ${esc(sm.label)}">`+Object.values(COURSES).filter(c=>c.sem===sm).map(c=>`<option value="${c.id}">${esc(c.code)} · ${esc(c.name)}</option>`).join("")+`</optgroup>`).join("")).join("");
$("f-cat").innerHTML=CATS.map(c=>`<option value="${c.id}">${esc(c.label)}</option>`).join("");
$("f-year").innerHTML=YEARS.map(y=>`<option>${y}</option>`).join("");
$("fileHelp").textContent=`PDF, Word, PowerPoint, Excel, image ou zip, ${CONFIG.MAX_MB} Mo maximum`;

function openLogin(){
  say("loginMsg","");setStep("email");
  if(demo){user={id:"demo",email:"etudiant@"+CONFIG.ALLOWED_DOMAIN};drawAuth();render();toast("Démo : tu es connecté comme un étudiant ESP.");return;}
  $("dlgLogin").showModal();
}
function logout(){if(demo){user=null;drawAuth();render();}else sb.auth.signOut();}
function openAdd(){
  if(!canAdd())return;
  if(demo){toast("Mode démo : l'envoi sera actif une fois Supabase configuré.");return;}
  const r=route();
  if(r.view==="course"){$("f-course").value=r.id;$("f-cat").value=r.cat;}
  say("addMsg",isEsp(user)?"":`Seules les adresses @${CONFIG.ALLOWED_DOMAIN} peuvent ajouter des documents.`,true);
  $("dlgAdd").showModal();
}

/* ===== Connexion : code à usage unique reçu par e-mail (le lien de l'e-mail marche aussi) ===== */
let loginStep="email",loginEmail="";
function setStep(st){
  loginStep=st;
  $("stepEmail").hidden=st!=="email";$("stepCode").hidden=st!=="code";
  $("loginSend").textContent=st==="email"?"Recevoir le code":"Se connecter";
  $("email").required=st==="email";$("code").required=st==="code";
  if(st==="code"){$("codeTo").textContent=loginEmail;$("code").value="";$("code").focus();}
}
$("loginBack").addEventListener("click",()=>{setStep("email");say("loginMsg","");});
$("loginForm").addEventListener("submit",async e=>{
  e.preventDefault();
  const btn=$("loginSend");
  if(loginStep==="email"){
    const email=$("email").value.trim().toLowerCase();
    if(!email.endsWith("@"+CONFIG.ALLOWED_DOMAIN)){say("loginMsg",`Utilise ton adresse @${CONFIG.ALLOWED_DOMAIN}.`,true);return;}
    btn.disabled=true;
    const {error}=await sb.auth.signInWithOtp({email,options:{emailRedirectTo:location.origin+location.pathname}});
    btn.disabled=false;
    if(error){say("loginMsg",error.status===429?"Trop de demandes. Attends quelques minutes puis réessaie.":"L'envoi a échoué. Vérifie l'adresse puis réessaie.",true);return;}
    loginEmail=email;say("loginMsg","");setStep("code");return;
  }
  const token=$("code").value.replace(/\s+/g,"");
  if(!/^\d{6,10}$/.test(token)){say("loginMsg","Le code contient 6 à 10 chiffres.",true);return;}
  btn.disabled=true;
  const {error}=await sb.auth.verifyOtp({email:loginEmail,token,type:"email"});
  btn.disabled=false;
  if(error){say("loginMsg","Code incorrect ou expiré. Vérifie-le ou demande un nouveau code.",true);return;}
  $("dlgLogin").close();toast("Connecté. Tu peux ajouter des documents.");
});

/* ===== Envoi d'un document ===== */
$("addForm").addEventListener("submit",async e=>{
  e.preventDefault();
  if(!isEsp(user)){say("addMsg",`Seules les adresses @${CONFIG.ALLOWED_DOMAIN} peuvent ajouter des documents.`,true);return;}
  const file=$("f-file").files[0];
  if(!file)return;
  if(file.size>CONFIG.MAX_MB*1048576){say("addMsg",`Ce fichier dépasse ${CONFIG.MAX_MB} Mo. Compresse-le puis réessaie.`,true);return;}
  const done=()=>{$("addSend").disabled=false;$("addSend").textContent="Envoyer";};
  say("addMsg","");$("addSend").disabled=true;$("addSend").textContent="Envoi en cours…";
  const safe=file.name.normalize("NFD").replace(/[̀-ͯ]/g,"").replace(/[^A-Za-z0-9._-]+/g,"_").slice(-80);
  const path=`${user.id}/${crypto.randomUUID()}-${safe}`;
  const up=await sb.storage.from("documents").upload(path,file,{contentType:file.type||undefined});
  if(up.error){say("addMsg","Le fichier n'a pas pu être envoyé. Vérifie son format et sa taille.",true);return done();}
  const row={course:$("f-course").value,category:$("f-cat").value,title:$("f-title").value.trim(),year:$("f-year").value,
    author_name:$("f-name").value.trim()||null,file_path:path,file_name:file.name,file_size:file.size};
  const ins=await sb.from("documents").insert(row);
  if(ins.error){await sb.storage.from("documents").remove([path]);say("addMsg","Le document n'a pas pu être enregistré. Réessaie.",true);return done();}
  $("addForm").reset();$("dlgAdd").close();done();toast("Merci ! Ton document est en ligne.");
  location.hash=`#${row.course}-${row.category}`;load();
});

async function removeDoc(id){
  const d=docs.find(x=>x.id===id);
  if(!d||!confirm("Supprimer ce document pour tout le monde ?"))return;
  const del=await sb.from("documents").delete().eq("id",id);
  if(del.error){toast("Suppression impossible.");return;}
  await sb.storage.from("documents").remove([d.file_path]);
  toast("Document supprimé.");load();
}

if(sb){
  sb.auth.getSession().then(({data})=>{user=data.session?.user||null;drawAuth();render();});
  sb.auth.onAuthStateChange((_e,s)=>{user=s?.user||null;drawAuth();render();if(user&&$("dlgLogin").open)$("dlgLogin").close();});
}
if(/error_code=|error=access_denied/.test(location.hash)){toast("Ce lien de connexion a expiré. Demande un nouveau code.");history.replaceState(null,"",location.pathname);}
if(CONFIG.CONTACT_EMAIL){const f=$("contact");f.href="mailto:"+CONFIG.CONTACT_EMAIL+"?subject="+encodeURIComponent("Archives ESP : signalement");f.hidden=false;$("contactTxt").hidden=true;}
drawAuth();render();load();
