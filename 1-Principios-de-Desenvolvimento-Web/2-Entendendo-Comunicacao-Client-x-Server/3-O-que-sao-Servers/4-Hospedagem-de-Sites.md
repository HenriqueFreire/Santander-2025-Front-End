# Hospedagem de Sites

Resumo da aula com **Diogo Mainardi** encerrando o subtópico **O que são Servers**, explicando **hospedagem**, **certificado SSL (HTTPS)**, **domínio/DNS** e envio de arquivos via **FTP**.

## O que é hospedagem de sites

- É o serviço de manter os arquivos do seu site em um servidor conectado à internet para que qualquer cliente possa acessá-los.
- Um mesmo servidor pode acumular funções (ex.: web + e-mail), embora em cenários maiores o ideal seja separar serviços para evitar disputa por processamento.

## Termos comuns em planos de hospedagem

- **Multiplataforma:** suporte a servidores **Linux** e/ou **Windows**.
- **Certificado SSL (`HTTPS`):** criptografa a comunicação entre cliente e servidor de ponta a ponta, protegendo os dados em trânsito (diferença entre `http://` e `https://`).
- **Domínio e DNS:** o domínio é a identidade/nome do site (no Brasil, `.br` via **Registro.br**). O **DNS** aponta esse domínio para o servidor onde o site está hospedado.
- **Servidor de e-mail:** permite criar contas personalizadas (ex.: `contato@seusite.com.br`).

## Envio de arquivos via FTP

- **FTP (*File Transfer Protocol*):** protocolo usado para enviar e receber arquivos diretamente entre o computador local e o servidor de hospedagem.
- Ferramenta citada: **FileZilla** (usando endereço, usuário e senha fornecidos pela hospedagem).
