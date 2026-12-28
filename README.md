# Site da equipe Asteroide

Para mudar o site, edite os arquivos aqui mesmo no GitHub. A página se atualiza sozinha em alguns minutos.

## Mudar um texto

1. Clique em **equipe.yml**.
2. Clique no lápis, no canto direito.
3. Mude o texto e clique em **Commit changes**.

## Onde fica cada coisa

| Arquivo ou pasta | O que muda no site |
|---|---|
| `equipe.yml` | nome, descrição, cor, redes, supervisão, conquistas e publicações |
| `logo.png` | logo da equipe |
| `capa.jpg` | foto de fundo do topo (apague para ficar sem foto) |
| `galeria/` | fotos; cada subpasta vira um álbum |
| `noticias/` | uma notícia por arquivo `.md` |
| `projetos/` | um robô ou pesquisa por arquivo `.md`, com as fotos |
| `publicacoes/` | PDFs |
| `supervisao/` | fotos das pessoas adultas |
| `patrocinadores/` | logos de quem apoia |

Cada pasta tem um `LEIA-ME.txt` com o modelo para copiar. Uma seção vazia não aparece no site.

As pastas `_layouts`, `_includes`, `assets` e o arquivo `_config.yml` são o desenho do site. Não é preciso mexer neles.

## Enviar uma foto

Abra a pasta, clique em **Add file › Upload files**, arraste a foto e clique em **Commit changes**.

## Cuidado com as crianças

O site e o repositório são públicos. Não publique nome completo nem foto de estudante sem autorização dos responsáveis. Uma foto apagada continua no histórico.

## Se o site não atualizar

Abra a aba **Actions**. Um X vermelho quase sempre é erro no `equipe.yml`: TAB no lugar de espaços, falta de espaço depois dos dois-pontos ou aspas sem fechar. O site antigo continua no ar até o erro ser corrigido.

Na primeira vez, ligue a publicação em **Settings › Pages**: "Deploy from a branch", branch `main`, pasta `/ (root)`.
