# somnia-landing-page
# 🌙 Somnia | Wellness

**Somnia** é uma landing page minimalista focada na experiência de relaxamento e sono profundo. O projeto destaca-se pela integração de um feed dinâmico que simula o Instagram, utilizando uma Mock API local.


## ✨ Demonstração

Aqui está o feed dinâmico funcionando com suporte a vídeo:
![somnia](https://github.com/user-attachments/assets/ebd7356d-4d28-4485-a1a2-6cfd44a49ce7)


## 🚀 Destaques Técnicos

Este projeto demonstra habilidades fundamentais de desenvolvimento Front-End:

* **Manipulação de DOM Assíncrona**: O feed não é estático. Ele consome dados de um arquivo `insta-data.json` via `fetch API`.
* **Renderização Dinâmica de Mídia**: Lógica em JavaScript que identifica automaticamente se o conteúdo é uma `imagem` ou `vídeo`, aplicando as tags HTML corretas.
* **UX de Alto Padrão**: Animações de interação nos containers utilizando curvas de aceleração `cubic-bezier` para garantir suavidade premium.

---

## 🛠️ Tecnologias

| Ferramenta | Utilização |
| :--- | :--- |
| **HTML5** | Estrutura semântica e acessível. |
| **CSS3** | Estilização, animações suaves e design responsivo. |
| **JavaScript (ES6+)** | Lógica de consumo de dados e manipulação de interface. |
| **JSON** | Simulação de banco de dados para a Mock API. |

---

## 📂 Estrutura do Projeto

```text
├── assets/             # Assets (Imagens .jpg e Vídeo .mp4)
├── index.html          # Página de entrada
├── sobre.html          # Página institucional
├── style.css           # Estilização e transições suaves
├── script.js           # Lógica de renderização do feed
└── insta-data.json     # Nossa "API" de dados local
