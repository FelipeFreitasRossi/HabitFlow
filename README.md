<!-- ===== HEADER ===== -->
<div align="center">
  <img src="https://img.shields.io/badge/status-em%20desenvolvimento-brightgreen?style=for-the-badge" />
  <img src="https://img.shields.io/badge/versão-1.0.0-blue?style=for-the-badge" />
  <img src="https://img.shields.io/badge/licença-MIT-green?style=for-the-badge" />
  <img src="https://img.shields.io/badge/python-3.10+-blue?style=for-the-badge&logo=python&logoColor=white" />
  <img src="https://img.shields.io/badge/flask-2.2+-lightgrey?style=for-the-badge&logo=flask&logoColor=white" />
  <img src="https://img.shields.io/badge/deploy-Render-46E3B7?style=for-the-badge&logo=render&logoColor=white" />
  <br>
  <img src="https://img.shields.io/github/stars/seu-usuario/habitflow?style=social" />
  <img src="https://img.shields.io/github/forks/seu-usuario/habitflow?style=social" />
  <img src="https://img.shields.io/github/issues/seu-usuario/habitflow" />
</div>

<br>

<!-- ===== TÍTULO ===== -->
<div align="center">
  <h1>📊 HabitFlow</h1>
  <p><strong>Transforme seus dias com pequenos passos.</strong></p>
  <p>
    <a href="#-funcionalidades">Funcionalidades</a> •
    <a href="#-tecnologias">Tecnologias</a> •
    <a href="#-deploy">Deploy</a> •
    <a href="#-instalação">Instalação</a> •
    <a href="#-como-usar">Como usar</a> •
    <a href="#-contribuição">Contribuição</a>
  </p>
  <br>
</div>

---

## 📌 Sobre o projeto

HabitFlow é um **aplicativo web completo** para rastreamento de hábitos pessoais, com suporte a múltiplos usuários, autenticação por PIN, interface responsiva, tema claro/escuro, internacionalização (PT/EN), exportação de dados e visualizações interativas.

> 🚀 **Acesse a aplicação em:** [https://habitflow.onrender.com](https://habitflow-vlfz.onrender.com/)

---

## ✨ Funcionalidades

| Área | Funcionalidades |
|:-----|:----------------|
| **🔐 Autenticação** | Login com PIN de 4 dígitos, dados isolados por usuário. |
| **📋 Hábitos** | Adicionar, editar, excluir e marcar como concluído. |
| **🏷️ Categorias** | Organize por: Saúde, Estudo, Lazer, Trabalho, Geral. |
| **🔎 Filtros** | Visualize apenas hábitos de uma categoria específica. |
| **🔥 Streaks** | Acompanhe sua sequência de dias consecutivos. |
| **📊 Dashboard** | Estatísticas rápidas, gráfico de progresso semanal e calendário mensal. |
| **🔄 Drag & Drop** | Reorganize seus hábitos por ordem de prioridade. |
| **📤 Exportação** | Baixe seu histórico em CSV ou Excel. |
| **📱 Compartilhamento** | Gere uma imagem do seu progresso e compartilhe. |
| **🌍 Internacionalização** | Interface em Português e Inglês, com alternância em tempo real. |
| **🌓 Tema** | Alternância entre tema claro e escuro. |
| **📱 Responsivo** | Otimizado para desktop, tablet e mobile. |

---

## 🛠️ Tecnologias

### Backend
<div align="center">
  <img src="https://img.shields.io/badge/Python-3776AB?style=for-the-badge&logo=python&logoColor=white" />
  <img src="https://img.shields.io/badge/Flask-000000?style=for-the-badge&logo=flask&logoColor=white" />
  <img src="https://img.shields.io/badge/Gunicorn-499848?style=for-the-badge&logo=gunicorn&logoColor=white" />
  <br>
  <sub>Armazenamento local em JSON</sub>
</div>

### Frontend
<div align="center">
  <img src="https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white" />
  <img src="https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white" />
  <img src="https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black" />
  <img src="https://img.shields.io/badge/GSAP-88CE02?style=for-the-badge&logo=greensock&logoColor=white" />
  <img src="https://img.shields.io/badge/Chart.js-FF6384?style=for-the-badge&logo=chartdotjs&logoColor=white" />
  <img src="https://img.shields.io/badge/Font_Awesome-528DD7?style=for-the-badge&logo=fontawesome&logoColor=white" />
</div>

### Infraestrutura
<div align="center">
  <img src="https://img.shields.io/badge/Git-F05032?style=for-the-badge&logo=git&logoColor=white" />
  <img src="https://img.shields.io/badge/GitHub-181717?style=for-the-badge&logo=github&logoColor=white" />
  <img src="https://img.shields.io/badge/Render-46E3B7?style=for-the-badge&logo=render&logoColor=white" />
</div>

---

## 🚀 Deploy

O HabitFlow está hospedado no **Render** (plano gratuito).  
🔗 **URL:** [https://habitflow.onrender.com](https://habitflow-vlfz.onrender.com/)

> ⚠️ O plano gratuito do Render coloca o serviço em "hibernação" após 15 minutos de inatividade. A primeira requisição pode levar alguns segundos para "acordar" o servidor.

---

## 📦 Instalação local

### Pré-requisitos
- Python 3.10+
- Git (opcional)
- Pip

### Passos

1. **Clone o repositório**  
   git clone https://github.com/FelipeFreitasRossi/habitflow.git
   cd habitflow
Crie um ambiente virtual

python -m venv venv
source venv/bin/activate      # Linux/macOS
venv\Scripts\activate         # Windows
Instale as dependências

pip install -r requirements.txt
Execute o servidor

python app.py
Acesse http://localhost:5000 no navegador.

🧭 Como usar
Cadastre-se – informe seu nome e um PIN de 4 dígitos.

Adicione hábitos – use o campo de texto e escolha uma categoria.

Marque como concluído – clique no círculo ao lado do hábito.

Acompanhe – veja o gráfico semanal e o calendário mensal.

Ferramentas – use Check-in, Filtro, Exportar e Compartilhar.

Menu lateral – acesse Perfil (editar nome/e-mail) e Configurações (idioma/tema).

🤝 Contribuição
Contribuições são bem-vindas!

Fork o projeto.

Crie uma branch: git checkout -b feature/nova-funcionalidade

Commit: git commit -m 'Adiciona nova funcionalidade'

Push: git push origin feature/nova-funcionalidade

Abra um Pull Request.

📄 Licença
Este projeto está sob a licença MIT. Veja o arquivo LICENSE para mais detalhes.

💡 Agradecimentos
Desenvolvido como projeto pessoal para aprendizado e prática de desenvolvimento web full-stack.

Agradecimento especial à comunidade open-source pelas ferramentas incríveis.

<div align="center"> <p>Feito por <strong>Felipe de Freitas Rossi</strong></p> <p> <a href="mailto:feliperossidev@gmail.com"><img src="https://img.shields.io/badge/-feliperossidev@gmail.com-c14438?style=flat-square&logo=Gmail&logoColor=white&link=mailto:feliperossidev@gmail.com" /></a> <a href="https://linkedin.com/in/seu-perfil"><img src="https://img.shields.io/badge/-LinkedIn-0077B5?style=flat-square&logo=Linkedin&logoColor=white&link=https://linkedin.com/in/seu-perfil" /></a> <a href="https://github.com/seu-usuario"><img src="https://img.shields.io/github/followers/seu-usuario?label=follow&style=social" /></a> </p> <p>🌟 Se gostou, deixe uma ⭐ no repositório!</p> </div> 



---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------



<div align="center">
  <img src="https://img.shields.io/badge/status-active-brightgreen?style=for-the-badge" />
  <img src="https://img.shields.io/badge/version-1.0.0-blue?style=for-the-badge" />
  <img src="https://img.shields.io/badge/license-MIT-green?style=for-the-badge" />
  <img src="https://img.shields.io/badge/python-3.10+-blue?style=for-the-badge&logo=python&logoColor=white" />
  <img src="https://img.shields.io/badge/flask-2.2+-lightgrey?style=for-the-badge&logo=flask&logoColor=white" />
  <img src="https://img.shields.io/badge/deploy-Render-46E3B7?style=for-the-badge&logo=render&logoColor=white" />
  <br>
  <img src="https://img.shields.io/github/stars/seu-usuario/habitflow?style=social" />
  <img src="https://img.shields.io/github/forks/seu-usuario/habitflow?style=social" />
  <img src="https://img.shields.io/github/issues/seu-usuario/habitflow" />
</div>

<br>

<!-- ===== TITLE ===== -->
<div align="center">
  <h1>📊 HabitFlow</h1>
  <p><strong>Transform your days with small steps.</strong></p>
  <p>
    <a href="#-features">Features</a> •
    <a href="#-tech-stack">Tech Stack</a> •
    <a href="#-deploy">Deploy</a> •
    <a href="#-local-installation">Installation</a> •
    <a href="#-how-to-use">How to use</a> •
    <a href="#-contributing">Contributing</a>
  </p>
  <br>
</div>

---

## 📌 About

HabitFlow is a **full‑stack web application** for personal habit tracking, featuring multi‑user support, PIN authentication, responsive design, light/dark theme, internationalization (PT/EN), data export, and interactive visualizations.

> 🚀 **Live demo:** [https://habitflow.onrender.com](https://habitflow-vlfz.onrender.com/)

---

## ✨ Features

| Area | Features |
|:-----|:---------|
| **🔐 Authentication** | 4‑digit PIN login, user‑isolated data. |
| **📋 Habits** | Add, edit, delete and mark as done. |
| **🏷️ Categories** | Organize by: Health, Study, Leisure, Work, General. |
| **🔎 Filters** | View only habits from a specific category. |
| **🔥 Streaks** | Track your consecutive days streak. |
| **📊 Dashboard** | Quick stats, weekly progress chart, monthly calendar. |
| **🔄 Drag & Drop** | Reorder habits by priority. |
| **📤 Export** | Download your history as CSV or Excel. |
| **📱 Share** | Generate an image of your progress and share it. |
| **🌍 i18n** | Interface in Portuguese and English, real‑time switching. |
| **🌓 Theme** | Toggle between light and dark mode. |
| **📱 Responsive** | Optimized for desktop, tablet and mobile. |

---

## 🛠️ Tech Stack

### Backend
<div align="center">
  <img src="https://img.shields.io/badge/Python-3776AB?style=for-the-badge&logo=python&logoColor=white" />
  <img src="https://img.shields.io/badge/Flask-000000?style=for-the-badge&logo=flask&logoColor=white" />
  <img src="https://img.shields.io/badge/Gunicorn-499848?style=for-the-badge&logo=gunicorn&logoColor=white" />
  <br>
  <sub>Local JSON storage</sub>
</div>

### Frontend
<div align="center">
  <img src="https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white" />
  <img src="https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white" />
  <img src="https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black" />
  <img src="https://img.shields.io/badge/GSAP-88CE02?style=for-the-badge&logo=greensock&logoColor=white" />
  <img src="https://img.shields.io/badge/Chart.js-FF6384?style=for-the-badge&logo=chartdotjs&logoColor=white" />
  <img src="https://img.shields.io/badge/Font_Awesome-528DD7?style=for-the-badge&logo=fontawesome&logoColor=white" />
</div>

### Infrastructure
<div align="center">
  <img src="https://img.shields.io/badge/Git-F05032?style=for-the-badge&logo=git&logoColor=white" />
  <img src="https://img.shields.io/badge/GitHub-181717?style=for-the-badge&logo=github&logoColor=white" />
  <img src="https://img.shields.io/badge/Render-46E3B7?style=for-the-badge&logo=render&logoColor=white" />
</div>

---

## 🚀 Deploy

HabitFlow is hosted on **Render** (free tier).  
🔗 **URL:** [https://habitflow.onrender.com](https://habitflow-vlfz.onrender.com/)

> ⚠️ The free tier puts the service to sleep after 15 minutes of inactivity. The first request may take a few seconds to wake up the server.

---

## 📦 Local Installation

### Prerequisites
- Python 3.10+
- Git (optional)
- Pip

### Steps

1. **Clone the repository**
   git clone https://github.com/FelipeFreitasRossi/habitflow.git
   cd habitflow
Create a virtual environment

python -m venv venv
source venv/bin/activate      # Linux/macOS
venv\Scripts\activate         # Windows
Install dependencies

pip install -r requirements.txt
Run the server

python app.py
Open http://localhost:5000 in your browser.

🧭 How to use
Sign up – enter your name and a 4‑digit PIN.

Add habits – use the text field and choose a category.

Mark as done – click the circle next to the habit.

Track – view the weekly chart and monthly calendar.

Tools – use Check‑in, Filter, Export and Share.

Sidebar – access Profile (edit name/email) and Settings (language/theme).

🤝 Contributing
Contributions are welcome!

Fork the project.

Create a branch: git checkout -b feature/new-feature

Commit: git commit -m 'Add new feature'

Push: git push origin feature/new-feature

Open a Pull Request.

📄 License
This project is licensed under the MIT License. See the LICENSE file for details.

💡 Acknowledgements
Developed as a personal project for learning and practicing full‑stack web development.

Special thanks to the open‑source community for the amazing tools.

<div align="center"> <p>Made by <strong>Felipe de Freitas Rossi</strong></p> <p> <a href="mailto:feliperossidev@gmail.com"><img src="https://img.shields.io/badge/-feliperossidev@gmail.com-c14438?style=flat-square&logo=Gmail&logoColor=white&link=mailto:feliperossidev@gmail.com" /></a> <a href="https://linkedin.com/in/your-profile"><img src="https://img.shields.io/badge/-LinkedIn-0077B5?style=flat-square&logo=Linkedin&logoColor=white&link=https://linkedin.com/in/your-profile" /></a> <a href="https://github.com/your-username"><img src="https://img.shields.io/github/followers/your-username?label=follow&style=social" /></a> </p> <p>🌟 If you like this project, leave a ⭐ on the repository!</p> </div>
