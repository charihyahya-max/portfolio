export const projects = [
  {
    id: 'smarthealth', tag: 'AI', title: 'SmartHealth AI', image: 'images/smarthealth.webp',
    tech: ['Python', 'Streamlit', 'Plotly', 'XGBoost', 'BRFSS'],
    demo: 'https://smarthealth-ai-v2.streamlit.app',
    github: 'https://github.com/charihyahya-max/SmartHealth-AI-V2',
    text: {
      fr: 'Application de prédiction du risque de diabète, entraînée sur le jeu de données BRFSS, avec des visualisations interactives. Projet à but éducatif, sans valeur de diagnostic médical.',
      en: 'Diabetes risk prediction app trained on the BRFSS dataset, with interactive visualisations. Educational project, not a medical diagnosis tool.',
    },
  },
  {
    id: 'churnguard', tag: 'ML', title: 'ChurnGuard AI',
    tech: ['Python', 'XGBoost', 'SHAP', 'IBM Telco dataset'],
    metrics: [['F1 (test)', '0.6203'], ['ROC-AUC', '0.8353'], ['PR-AUC', '0.6444']],
    text: {
      fr: "Prédiction de l'attrition client par machine learning, avec un modèle XGBoost dont les décisions sont expliquées par SHAP.",
      en: 'Customer churn prediction with an XGBoost model whose decisions are explained with SHAP.',
    },
  },
  {
    id: 'procureflow', tag: 'Full Stack', title: 'ProcureFlow Enterprise', status: 'dev',
    tech: ['React', 'TypeScript', 'Vite', 'Tailwind CSS', 'Laravel', 'MySQL'],
    text: {
      fr: "Plateforme de gestion des achats et des fournisseurs : gestion des organisations, demandes d'achat, journaux d'audit et circuits de validation.",
      en: 'Procurement and supplier management platform: organisation management, purchase requests, audit logs and approval workflows.',
    },
  },
  {
    id: 'betta', tag: 'AI', title: 'Betta Fish AI', status: 'dev',
    tech: ['React', 'TypeScript', 'Tailwind CSS', 'FastAPI', 'TensorFlow'],
    text: {
      fr: "Classification d'images de poissons Betta par intelligence artificielle.",
      en: 'AI image classification of Betta fish.',
    },
  },
  {
    id: 'olist', tag: 'Data',
    github: 'https://github.com/charihyahya-max/olist-ecommerce-analytics', title: 'Olist — E-Commerce Data Analysis', image: 'images/olist.webp',
    tech: ['Python', 'Pandas', 'NumPy', 'Matplotlib', 'Jupyter'],
    text: {
      fr: 'Nettoyage, jointure et analyse exploratoire de 99 441 commandes Olist : 91,9 % livrées à temps ou en avance, note moyenne de 4,29/5 à temps contre 2,57/5 en retard.',
      en: 'Cleaning, joining and exploring 99,441 Olist orders: 91.9% delivered on time or early, average rating 4.29/5 on time versus 2.57/5 when late.',
    },
  },
  {
    id: 'infoshop', tag: 'Web', title: 'Info-Shop',
    tech: ['HTML', 'CSS', 'JavaScript', 'SQL'],
    text: {
      fr: 'Participation au développement et à l’amélioration des interfaces d’une application web : intégration front-end, débogage et tests.',
      en: 'Contributed to building and improving the interfaces of a web application: front-end integration, debugging and testing.',
    },
  },
];
