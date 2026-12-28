// Official logos from the Devicon set (public/icons). Skills without a logo get their initials.
const files = {
  HTML5: 'html5', CSS3: 'css3', JavaScript: 'javascript', React: 'react', Redux: 'redux', TypeScript: 'typescript',
  PHP: 'php', Laravel: 'laravel', 'Node.js': 'nodejs', MySQL: 'mysql', Python: 'python', Pandas: 'pandas', NumPy: 'numpy',
  'Scikit-learn': 'scikitlearn', Plotly: 'plotly', 'Matplotlib': 'matplotlib', 'Streamlit': 'streamlit',  Git: 'git', GitHub: 'github', Vite: 'vitejs', 'VS Code': 'vscode',
};
const initials = { 'REST APIs': 'API', XGBoost: 'XG', SHAP: 'SH', OOP: 'OOP', SQL: 'SQL' };

export default function TechIcon({ name }) {
  return (
    <span className="logo" aria-hidden="true">
      {files[name] ? <img src={`./icons/${files[name]}.svg`} alt="" width="22" height="22" /> : <b>{initials[name]}</b>}
    </span>
  );
}
