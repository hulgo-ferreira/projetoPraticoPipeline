## Context

O projeto já possui componentes UI básicos (Button, Input, Textarea, Select, Card, Modal, Badge, Skeleton, EmptyState, ErrorState) construídos com Tailwind CSS puro no diretório `src/components/ui/`. O layout atual em `src/app/layout.tsx` é simples: um header com autenticação Clerk e uma `<main>` centralizada. Não há sidebar, tema claro/escuro, Toast system ou Spinner.

Esta mudança completa o design system adicionando componentes faltantes e implementa um layout responsivo com navegação lateral.

## Goals / Non-Goals

**Goals:**
- Adicionar Toast/Snackbar para feedback de ações do usuário
- Adicionar Spinner para loading states inline
- Implementar layout principal com sidebar colapsável (navegação entre projetos, dashboard)
- Suporte a tema claro/escuro via CSS variables + Tailwind `darkMode: 'class'`
- Responsividade mobile-first: sidebar colapsa em drawer em viewport < 768px
- Persistência de tema e estado da sidebar no localStorage
- Manter acessibilidade (ARIA, keyboard navigation) como requisito primário

**Non-Goals:**
- Não implementar microanimações complexas (foco em transições Tailwind nativas)
- Não criar um sistema de design tokens genérico (CSS variables diretas no :root)
- Não substituir componentes existentes (apenas adicionar onde faltam)
- Não implementar testes E2E para componentes (cobertos por unit/integration)

## Decisions

1. **Toast via Context + Reducer em vez de biblioteca externa**
   - *Alternativa considerada*: react-hot-toast, sonner
   - *Decisão*: Implementação própria (~80 linhas) para evitar dependência extra. O sistema é simples o suficiente e o Context é testável.
   - *Callback de undo não suportado inicialmente* — adicionar se necessário.

2. **CSS Variables para tema em vez de Tailwind `dark:` classes exclusivamente**
   - *Alternativa considerada*: Apenas `dark:` modifier do Tailwind
   - *Decisão*: Usar `dark:` modifier combinado com CSS variables que alternam no `:root`/`.dark`. Isso permite que terceiros (ex: bibliotecas) consumam as cores via variável.
   - *Implementação*: `color-scheme: light/dark` no HTML, variáveis definidas em `globals.css`.

3. **Sidebar colapsável com estado gerenciado via Context**
   - *Alternativa considerada*: Zustand para estado global
   - *Decisão*: Context + useReducer, pois o estado é pequeno (sidebar aberta/fechada, tema) e não justifica dependência extra.
   - *Persistência*: `useEffect` que lê/escreve `localStorage` no mount.

4. **Layout separado em `src/components/layout/` com Server/Client Components**
   - Server Components para estrutura estática (nav items, logo, links)
   - Client Components apenas para partes interativas (toggle sidebar, theme switch, toast container)
   - *Decisão*: O layout raiz (`app/layout.tsx`) permanece Server Component; os wrappers interativos são extraídos para client components.

5. **Spinner inline em SVG (sem dependência de ícones)**
   - *Alternativa*: lucide-react, heroicons
   - *Decisão*: Manter o SVG inline já usado no Button (loading state) e extrair como componente reutilizável Spinner.

6. **Tailwind `darkMode: 'class'`** para alternância via JavaScript
   - *Alternativa*: `darkMode: 'media'` (baseado em preferência do SO)
   - *Decisão*: `class` permite botão de toggle manual, que é requisito do produto. A preferência do SO é usada apenas como default inicial.

## Risks / Trade-offs

| Risco | Mitigação |
|-------|-----------|
| [Alto] Contraste insuficiente no dark mode para algumas cores | Testar contraste AA mínimo (4.5:1 para texto normal) usando ferramenta de acessibilidade |
| [Médio] Sidebar drawer em mobile pode conflitar com scroll da página | Usar `overflow-hidden` no body quando drawer aberto (mesma técnica do Modal) |
| [Médio] Tema pode causar FOUC (flash of unstyled content) se não for sincronizado antes do primeiro render | Aplicar tema via script inline no `<head>` antes da hidratação do React, lendo `localStorage` diretamente |
| [Baixo] Toast stack pode sobrepor elementos importantes | Posicionar toasts com `z-50` (mesmo nível do Modal) e limitar a 3 toasts visíveis simultaneamente |
| [Baixo] Sidebar colapsada em desktop pode confundir usuários | Adicionar tooltip nos ícones da sidebar colapsada e manter o estado aberto como default em desktop (>= 1024px) |
