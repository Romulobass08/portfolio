# Portfólio de Rômulo Fernandes

Site estático em React, TypeScript, Vite e Styled Components. A vitrine destaca o FinTrack e apresenta HelpDesk Pro, TaskManager, StockControl e DevOps Monitor, além da trajetória profissional e da distinção entre tecnologias de uso profissional e de projetos autorais.

```powershell
npm ci
npm test
npm run build
npm run dev
```

A página local fica em http://localhost:5178. O layout usa Flexbox e respeita a preferência por movimento reduzido. As capturas de TaskManager e StockControl vieram dos registros reais dos projetos. As imagens do FinTrack desktop e do HelpDesk Pro foram fornecidas pelo proprietário e mantêm as cores originais. A ilustração do ambiente de programação foi gerada e é independente das imagens das aplicações.

## Publicação

O [domínio de produção](https://portfolio-romulobass08.vercel.app) usa Vercel Hobby, Node.js 24, `npm run build` e saída `dist`. `vercel.json` desativa o deploy automático por Git. O publicador do Starter valida o plano, o SHA aprovado pelo CI e a lista de inclusão.

O HTML contém os metadados Open Graph e aponta para a imagem JPG de 1200 × 630 do próprio domínio. Após publicar, conferir a URL da imagem e a prévia do LinkedIn Post Inspector.

## Conteúdo pendente

A apresentação local usa a foto fornecida pelo proprietário e as cinco capturas de referência em `public/capturas`. O FinTrack aparece em destaque. O DevOps Monitor está validado localmente e tem link para o repositório. A inclusão de LinkedIn e currículo depende de um perfil confirmado e de um PDF atualizado.