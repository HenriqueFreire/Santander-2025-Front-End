# Cliente no Linguajar Web

Resumo da aula com **Diogo Mainardi** explicando os conceitos de **Client-Side** e **Server-Side**, **arquivos estáticos**, **cache**, **responsividade** e **compatibilidade** entre navegadores.

## Client x Server

- **Client (Cliente):** é o dispositivo/aplicação que **consome** a informação na internet (ex.: notebook, celular, tablet, navegador).
- **Server (Servidor):** é o computador que **serve** as informações e arquivos do site (onde o site fica *hospedado*).
- **Fluxo básico:** ao acessar uma URL, o cliente envia uma requisição pela internet → o servidor processa → devolve os arquivos estáticos (HTML, CSS, JS, imagens, áudio etc.).

## Desempenho e Cache

- A experiência do usuário depende da **velocidade de conexão** e do **tamanho dos arquivos** enviados pelo servidor.
- **Cache:** o navegador armazena localmente arquivos estáticos já baixados para evitar tráfego desnecessário em visitas seguintes.
- **Refresh forçado** (ex.: `Ctrl+F5`) ignora/limpa o cache local e busca a versão atualizada no servidor.

## Principais preocupações do *Client-Side* (Front-end)

- **Responsividade:** adaptar a interface a múltiplos tamanhos e orientações de tela (desktops, notebooks, tablets, smartphones em retrato/paisagem, TVs etc.).
- **Compatibilidade:** garantir comportamento consistente em diferentes navegadores (Chrome, Firefox, Edge, Safari, Opera) através de **boas práticas e testes**.
