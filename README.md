# VHS Studio

Site do VHS Studio, com VHS Atlas e VHS Pixel. O código de produção fica na raiz da branch `main`. Depois que o GitHub Pages estiver ativo, cada alteração nessa branch atualiza o site.

## Manutenção

- **Texto e idiomas** — Em [studio.js](studio.js), edite `words` na ordem inglês, espanhol e português. Mantenha os textos iniciais em inglês e os metadados de [index.html](index.html) em sincronia.
- **Curtas** — Em `films`, defina o ID do YouTube, o código do Reel, a duração e os títulos nos três idiomas. Adicione a capa em `assets` com o nome de `cover` e a extensão `.webp`.
- **Contato** — Atualize o texto e o destino de `mailto` em [index.html](index.html). O botão de cópia usa o mesmo endereço.
- **Abertura** — A vinheta está em [assets/ident.mp4](assets/ident.mp4). Ao trocar o vídeo, atualize a duração no botão. A trilha ambiente é `assets/ambience.m4a`.
- **Movimento** — [motion.js](motion.js) e [motion.css](motion.css) controlam a câmera, a fita e as transições. As prévias silenciosas dos canais ficam em `assets/atlas-loop.mp4` e `assets/pixel-loop.mp4`. O site respeita a preferência de movimento reduzido do dispositivo.
- **Identidade visual** — [style.css](style.css) contém as regras de layout. As fontes DM Sans e Bebas Neue e suas respectivas licenças ficam em `assets`.

Para testar localmente, execute `python -m http.server 8080 --bind 127.0.0.1` na raiz e abra [localhost](http://127.0.0.1:8080/). O site dispensa compilação. Preserve `CNAME` e `.nojekyll` ao atualizar.

## 1. Verificar o domínio na conta do GitHub

1. Abra [Pages no perfil pessoal](https://github.com/settings/pages). Em **Add a domain**, digite `vhs-studio.com`.
2. No [Advanced DNS do Spaceship](https://www.spaceship.com/application/advanced-dns-application/), escolha o domínio e abra **DNS records → Custom records → Add record**. Se os servidores de nomes forem de outro provedor, faça as alterações nesse provedor. Mantenha os servidores de nomes atuais.
3. Crie o registro **TXT** indicado pelo GitHub. Para a conta `hhvivaldi`, o campo **Host** deve ser `_github-pages-challenge-hhvivaldi` se o painel acrescentar o domínio automaticamente. Cole em **Value** o código exclusivo exibido pelo GitHub.
4. Volte ao GitHub, clique em **Verify** e mantenha o TXT depois da verificação. Isso ajuda a impedir que outra conta do GitHub assuma o domínio.

## 2. Ativar o GitHub Pages

1. Abra [Settings → Pages do repositório](https://github.com/hhvivaldi/vhs-studio-site/settings/pages).
2. Em **Build and deployment**, selecione **Deploy from a branch → main → /(root) → Save**.
3. Em **Custom domain**, salve `vhs-studio.com` antes de apontar o tráfego para o GitHub. Confira esse campo mesmo se já existir um arquivo `CNAME` no repositório. O arquivo deve conter somente `vhs-studio.com`.

## 3. Apontar o site no Spaceship

Guarde uma cópia dos registros atuais. Em **Custom records**, substitua apenas os destinos antigos do site ou da página de estacionamento que conflitem em `@` e `www`. Verifique também endereços IPv6 antigos, aliases e redirecionamentos. Preserve os registros de e-mail, incluindo MX, SPF, DKIM e DMARC, e os demais serviços. Evite o curinga `*`.

Adicione cada linha separadamente e mantenha o TTL padrão.

| Tipo | Host | Valor |
|---|---|---|
| A | `@` | `185.199.108.153` |
| A | `@` | `185.199.109.153` |
| A | `@` | `185.199.110.153` |
| A | `@` | `185.199.111.153` |
| CNAME | `www` | `hhvivaldi.github.io` |

O destino de `www` usa apenas o nome da conta proprietária seguido de `.github.io`, sem protocolo, barra ou nome do repositório.

## 4. Validar e atualizar

- Em **Settings → Pages**, aguarde a validação do DNS e ative **Enforce HTTPS** assim que disponível. A propagação do DNS e a liberação do HTTPS podem levar até 24 horas cada.
- Teste `https://vhs-studio.com` e `https://www.vhs-studio.com`. Ambos devem abrir o site sem alertas e terminar no endereço sem `www`.
- Para publicar mudanças, atualize os arquivos em `main` e confira a implantação em **Actions**. Se o GitHub criou o arquivo `CNAME`, sincronize antes a cópia local e preserve esse arquivo. O DNS só precisa mudar se mudar o destino.
- Antes de desativar o Pages ou apagar o repositório, remova ou redirecione os registros do site. Mantenha os registros dos demais serviços.

### Documentação oficial

[Publicação pelo GitHub Pages](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site) · [Verificação de domínio](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/verifying-your-custom-domain-for-github-pages) · [Domínio personalizado e HTTPS](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/managing-a-custom-domain-for-your-github-pages-site) · [Registros DNS no Spaceship](https://www.spaceship.com/knowledgebase/dns-records-types/)
