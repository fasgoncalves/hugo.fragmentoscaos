# República dos Absurdos — instalação

Site estático, sem PHP, base de dados, CDN, fontes externas ou dependências de execução. Inclui os três formatos do primeiro volume. O catálogo não faz contagem de downloads nem possui administração autenticada.

## Apache / WordPress

1. No servidor que aloja fragmentoscaos.eu, determine o DocumentRoot real do virtual host (por exemplo, com `sudo apache2ctl -S` e a configuração correspondente em `/etc/apache2/sites-enabled/`). Não é necessário alterar a base de dados do WordPress.
2. Transfira o ZIP para `/tmp` no servidor. Confirme que não existe um directório ou página WordPress com o slug `republica-dos-absurdos` que queira preservar.
3. Substitua `/CAMINHO/DO/DOCUMENTROOT` pelo caminho confirmado:

```sh
DOCROOT=/CAMINHO/DO/DOCUMENTROOT
sudo unzip /tmp/Republica_dos_Absurdos_site.zip -d "$DOCROOT"
sudo find "$DOCROOT/republica-dos-absurdos" -type d -exec chmod 755 {} +
sudo find "$DOCROOT/republica-dos-absurdos" -type f -exec chmod 644 {} +
```

Não execute a extracção sobre uma instalação existente sem cópia de segurança. A conta que gere os conteúdos deve ter permissões de escrita; o servidor web necessita apenas de leitura. As regras habituais do WordPress não reescrevem directórios/ficheiros reais. Se houver regras personalizadas do proxy, WAF ou Apache, verificar o comportamento antes de as alterar.

4. Abra `https://fragmentoscaos.eu/republica-dos-absurdos/`. Confirme que a capa e os links funcionam, incluindo o PDF e EPUB. Não é necessária uma alteração DNS nem um novo certificado se o domínio e HTTPS actuais estiverem funcionais.
5. No WordPress, adicione uma ligação personalizada no menu para esse endereço. A ligação pode chamar-se República dos Absurdos.

## Adicionar um volume

Crie `livros/02-anita-empresa/` com `index.html`, `livro.pdf`, `livro.epub` e `capa.webp`. Duplique o elemento `<article class="book searchable">` de `index.html` na secção `published`, alterando título, sinopse, número, caminhos e metadados. Remova a entrada equivalente na secção `planned` e actualize os contadores no bloco `strip-grid`. Não é necessário editar o JavaScript para que a pesquisa inclua o novo título. Conserve os caminhos relativos.

## Notas

A periodicidade semanal é uma intenção editorial; não é uma promessa de publicação automática. O site não foi instalado no servidor. A exploração comercial de uma personagem associável a uma colecção infantil anterior exige avaliação específica dos direitos de propriedade intelectual; a nota de independência editorial não substitui essa análise. O primeiro volume e a sua capa foram mantidos conforme os ficheiros fornecidos na conversa.
