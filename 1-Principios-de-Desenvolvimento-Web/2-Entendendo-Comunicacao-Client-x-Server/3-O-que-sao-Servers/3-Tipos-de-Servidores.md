# Tipos de Servidores

Resumo da aula com **Diogo Mainardi** detalhando servidores encontrados em arquiteturas web e corporativas: **Proxy**, **Firewall**, **Web**, **E-mail**, **Database**, **Intranet** e **DNS**.

| Tipo | Função principal |
|---|---|
| **Proxy** | Intermediário entre clientes internos e a internet; aplica regras de acesso (ex.: bloqueio de sites), pode exigir autenticação e pode afetar o carregamento de sites em redes corporativas. |
| **Firewall** | Barreira de segurança (*"parede de fogo"*) voltada a filtrar acessos externos e tráfego malicioso. |
| **Web Server** | Atende requisições HTTP e entrega páginas e recursos estáticos/dinâmicos. |
| **E-mail Server** | Armazena e gerencia o envio/recebimento de e-mails. |
| **Database Server** | Servidor dedicado (geralmente separado do servidor web) para armazenar e consultar os dados da aplicação. |
| **DNS Server** | Traduz nomes de domínio legíveis (ex.: `meusite.com.br`) para o endereço **IP** real do servidor de destino. |

## Intranet vs. Internet
- **Internet:** rede pública acessível mundialmente.
- **Intranet:** rede interna (ex.: corporativa) que serve páginas web apenas para usuários dentro da rede local.

## Domínio e Registro.br
- Cada máquina possui um **IP** (como um "RG").
- Ao publicar um site, além da **hospedagem**, costuma-se registrar um **domínio** (no Brasil, domínios `.br` são registrados via **Registro.br**) e apontar o **DNS** para o servidor onde o site está hospedado.
