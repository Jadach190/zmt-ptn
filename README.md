# CT ZMT PTN — Landing page

Landing page do CT ZMT PTN (Zé Mário Team · Presidente Tancredo Neves/BA).
Stack: React 19 + Vite + TypeScript + Tailwind CSS v4 + Framer Motion + Lucide.

## Rodar localmente

```bash
npm install
npm run dev       # desenvolvimento
npm run build     # checagem de tipos + build de produção em dist/
npm run preview   # serve o build
```

## Editar dados de contato

Tudo fica em `src/config/site.ts`:

- `whatsapp`: preencha só com números (ex.: `5573999999999`). Assim que for
  preenchido, todos os botões “Quero treinar”, os cards de aulas e o formulário
  passam a abrir o WhatsApp com a mensagem pronta, e o ícone aparece no rodapé.
  Enquanto estiver vazio, tudo leva ao Direct do Instagram (`ig.me/m/zmtptn`).
- `phone` e `address`: ao preencher, aparecem na seção Contato (endereço também
  alimenta o link do Google Maps).

Textos das seções: `src/data/content.ts`.

## Fotos

Os originais ficam em `image-sources/`. Para adicionar ou trocar uma foto,
coloque o arquivo lá e rode `npm run images`: o script gera a versão WebP
otimizada em `public/images/` (use `img('nome.webp')` no código).

## Publicar

- **Vercel**: importe o repositório; `vercel.json` já define build e pasta `dist`.
- **Netlify**: importe o repositório; `netlify.toml` já define build e pasta `dist`.

Depois de ter o domínio, adicione no `index.html` a tag
`<link rel="canonical" href="https://seudominio/">` e troque as URLs de
`og:image` para absolutas (`https://seudominio/images/og-cover.jpg`), que o
WhatsApp/Facebook exigem para mostrar a prévia.

## Estrutura

```
src/
  config/site.ts        dados da marca e contatos
  data/content.ts       textos, aulas, diferenciais, galeria
  lib/contact.ts        links de WhatsApp/Direct
  components/           Header, Hero, About, Classes, Differentials,
                        Gallery (com lightbox), CallToAction, Contact, Footer
  components/ui/        Button, Reveal, SectionHeading, Logo, BrandIcons
```

## Origem do conteúdo

Todas as informações vêm do Instagram público @zmtptn e do post oficial da
@zemario_team sobre a Copa Regional de Gandu (nov/2026). Não há depoimentos de
clientes no perfil, então a seção de depoimentos não foi criada. As fotos são
do perfil, usadas com autorização da equipe.
