# O que são Tags de Mídias

Tags de mídia são elementos do HTML usados para incorporar conteúdo multimídia diretamente em uma página web: **imagens**, **áudios** e **vídeos** (além de faixas/legendas e conteúdo externo).

## Evolução semântica (HTML5)

- Antigamente, mídias e plugins eram inseridos com uma tag genérica como `<embed>`, sem carga semântica clara.
- Com o **HTML5**, surgiram tags dedicadas e semânticas (`<img>`, `<audio>`, `<video>`, `<track>`, `<canvas>`), que permitem aos navegadores, buscadores e tecnologias assistivas entender exatamente o tipo de mídia exibido.

## Pontos de atenção

- **Compatibilidade entre navegadores:** diferentes navegadores podem suportar extensões/formatos distintos de imagem, áudio e vídeo.
- **Acessibilidade:** incluir descrições (como `alt` em imagens) e legendas (`<track>` em vídeos) torna o conteúdo acessível a pessoas com deficiência visual ou auditiva.
