# QR Code Generator

![HTML5](https://img.shields.io/badge/html5-%23E34F26.svg?style=for-the-badge&logo=html5&logoColor=white) ![JavaScript](https://img.shields.io/badge/javascript-%23323330.svg?style=for-the-badge&logo=javascript&logoColor=%23F7DF1E) ![CSS3](https://img.shields.io/badge/css3-%231572B6.svg?style=for-the-badge&logo=css3&logoColor=white)

Aplicação web local para geração de QR Codes a partir de qualquer texto, link ou conteúdo. Interface minimalista, sem servidor, sem instalação — basta abrir o arquivo `index.html` no navegador.

---

## Como executar

```
1. Baixe ou clone o projeto
2. Abra o arquivo index.html diretamente no navegador
```

> A fonte Inter e a biblioteca QRCode são carregadas via CDN. É necessário conexão com a internet na primeira abertura. Após o cache do navegador, funciona offline.

---

## Estrutura do projeto

```
qr-generator/
├── index.html   — estrutura semântica da interface
├── style.css    — todo o visual, variáveis, animações e responsividade
├── script.js    — lógica de geração, validação e download
└── README.md
```

---

## Regras de negócio

### Entrada

- O campo de texto aceita qualquer conteúdo: URLs, e-mails, números de telefone, texto livre, etc.
- O campo não é validado quanto ao formato — qualquer string não vazia é aceita para geração.
- **Campo vazio é bloqueado**: ao tentar gerar com o campo em branco, a ação é impedida, o campo recebe estado de erro visual e uma mensagem é exibida.
- O erro é limpo automaticamente assim que o usuário começa a digitar novamente.
- A geração também pode ser disparada pressionando `Enter` no campo de texto.

### Geração

- A cada nova geração, o QR Code anterior é descartado e um novo é criado do zero.
- O tamanho do QR Code se adapta ao viewport: **256×256px** em desktop, **220×220px** em telas menores que 480px.
- O nível de correção de erros utilizado é **M (Medium)**, que suporta até 15% de dano/oclusão no código — equilíbrio entre densidade e robustez.
- As cores do QR Code são fixas: módulos em `#313131` (escuro) sobre fundo branco `#ffffff`, mantendo consistência com a identidade visual da aplicação.

### Exibição

- A seção de resultado fica **oculta** até a primeira geração bem-sucedida.
- Ao gerar, ela aparece com animação suave de `fade-in` + `slide-up` (opacidade e translação vertical).
- Em mobile, a página rola automaticamente até o QR Code após a geração.

### Download

- O botão "Baixar imagem" só funciona após um QR Code ter sido gerado.
- O arquivo é salvo em formato **PNG**.
- O nome do arquivo é derivado do conteúdo inserido: o protocolo (`https://`) é removido, caracteres especiais são substituídos por `_`, e o nome é truncado em 40 caracteres. Exemplo: `github.com_usuario_repo.png`.
- Se o conteúdo não produzir um nome válido, o arquivo é salvo como `qrcode.png`.
- A imagem exportada é capturada diretamente do `<canvas>` gerado pela biblioteca, garantindo fidelidade máxima ao QR Code exibido na tela.

---

## Tecnologias

| Tecnologia                                          | Versão | Papel                                        |
| --------------------------------------------------- | ------ | -------------------------------------------- |
| HTML5                                               | —      | Estrutura semântica e acessível              |
| CSS3                                                | —      | Estilo, variáveis, animações, responsividade |
| JavaScript                                          | ES6+   | Lógica de geração, validação e download      |
| [qrcodejs](https://github.com/davidshimjs/qrcodejs) | 1.0.0  | Geração do QR Code via `<canvas>` no browser |
| [Inter](https://fonts.google.com/specimen/Inter)    | —      | Tipografia (Google Fonts)                    |

### Por que qrcodejs?

A biblioteca `qrcodejs` (davidshimjs) foi escolhida por ser projetada especificamente para uso direto no browser, sem necessidade de bundler ou Node.js. Ela expõe o construtor `QRCode` como global, injeta um `<canvas>` (com `<img>` como fallback) no elemento container e não possui dependências externas.

---

## Design

- **Paleta**: fundo branco `#ffffff`, textos e elementos em `#313131`
- **Tipografia**: Inter (300, 400, 500, 600) com fallback para fontes do sistema
- **Layout**: container centralizado, largura máxima de 420px, responsivo por media query
- **Interações**: foco no input com borda escura e shadow sutil, hover nos botões com redução de opacidade, clique com leve escala (`scale(0.985)`)
- **Acessibilidade**: `aria-label`, `aria-describedby`, `role="alert"`, `aria-live="polite"` e navegação por teclado com `focus-visible`
