# IA & Notícias - Blog sobre Inteligência Artificial

## Descrição

Este é um blog moderno e responsivo sobre inteligência artificial e notícias relacionadas. O site foi desenvolvido com React, Tailwind CSS e componentes shadcn/ui, oferecendo uma experiência de utilizador elegante e funcional.

## URL do Site

🌐 **Site ao vivo:** https://eyeqpaav.manus.space

## Funcionalidades

### ✨ Características Principais

- **Design Responsivo**: Otimizado para desktop, tablet e dispositivos móveis
- **Pesquisa Inteligente**: Sistema de pesquisa em tempo real nos artigos
- **Filtros por Categoria**: Organização de conteúdo por temas (Futuro, Sociedade, Política, etc.)
- **Interface Moderna**: Design gradiente com animações suaves e micro-interações
- **Newsletter**: Sistema de subscrição para atualizações
- **SEO Otimizado**: Estrutura otimizada para motores de busca

### 🎨 Design e UX

- Paleta de cores azul e roxo com gradientes
- Tipografia clara e legível
- Animações hover e transições suaves
- Layout em grid responsivo para artigos
- Navegação intuitiva com menu fixo

### 📱 Responsividade

- Layout adaptativo para diferentes tamanhos de ecrã
- Menu de navegação otimizado para dispositivos móveis
- Imagens responsivas com carregamento otimizado
- Botões e elementos de interface touch-friendly

## Estrutura do Projeto

```
ai-blog/
├── public/                 # Ficheiros públicos
├── src/
│   ├── assets/            # Imagens e recursos
│   ├── components/
│   │   └── ui/           # Componentes UI (shadcn/ui)
│   ├── App.jsx           # Componente principal
│   ├── App.css           # Estilos principais
│   └── main.jsx          # Ponto de entrada
├── artigos/              # Artigos em Markdown
├── dist/                 # Build de produção
└── package.json          # Dependências e scripts
```

## Tecnologias Utilizadas

- **React 18**: Framework JavaScript para UI
- **Vite**: Build tool e servidor de desenvolvimento
- **Tailwind CSS**: Framework CSS utilitário
- **shadcn/ui**: Biblioteca de componentes UI
- **Lucide React**: Ícones SVG
- **Framer Motion**: Animações (pré-instalado)

## Comandos de Desenvolvimento

### Instalação
```bash
cd ai-blog
npm install
```

### Desenvolvimento
```bash
npm run dev
# ou
pnpm run dev
```
O site estará disponível em `http://localhost:5173`

### Build de Produção
```bash
npm run build
# ou
pnpm run build
```

### Preview da Build
```bash
npm run preview
```

## Gestão de Conteúdo

### Artigos

Os artigos estão localizados na pasta `/artigos/` em formato Markdown. Para adicionar novos artigos:

1. Crie um novo ficheiro `.md` na pasta `artigos/`
2. Adicione o artigo ao array `blogPosts` em `src/App.jsx`
3. Inclua uma imagem correspondente na pasta `src/assets/`

### Estrutura de um Artigo

```javascript
{
  id: 7,
  title: "Título do Artigo",
  excerpt: "Resumo do artigo...",
  image: imagemImportada,
  category: "Categoria",
  date: "2025-01-20",
  author: "Nome do Autor",
  readTime: "X min"
}
```

### Categorias Disponíveis

- Futuro
- Sociedade
- Política
- Educação
- História
- Tecnologia

## Personalização

### Cores e Tema

As cores principais podem ser alteradas no ficheiro `src/App.css`:

```css
:root {
  --primary: oklch(0.205 0 0);
  --primary-foreground: oklch(0.985 0 0);
  /* ... outras variáveis */
}
```

### Componentes

Os componentes UI estão na pasta `src/components/ui/` e podem ser personalizados conforme necessário.

## Manutenção

### Atualizações Regulares

1. **Conteúdo**: Adicione novos artigos regularmente
2. **Imagens**: Otimize imagens para web (WebP quando possível)
3. **SEO**: Atualize meta tags e descrições
4. **Performance**: Monitore o desempenho e otimize conforme necessário

### Backup

- Faça backup regular da pasta `src/` e `artigos/`
- Mantenha controlo de versão com Git
- Documente alterações importantes

### Atualizações de Dependências

```bash
npm update
# ou
pnpm update
```

## Implementação

O site está implementado usando o serviço de deployment da Manus. Para atualizações:

1. Faça as alterações necessárias
2. Execute `npm run build`
3. Use o comando de deployment para atualizar o site

## Suporte e Contacto

Para questões técnicas ou sugestões de melhorias, contacte a equipa de desenvolvimento.

## Licença

Este projeto foi desenvolvido para fins educacionais e de demonstração.

---

**Desenvolvido com ❤️ usando React e Tailwind CSS**

