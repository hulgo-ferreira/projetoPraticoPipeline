## Why

A aplicação precisa de uma interface de usuário coerente e funcional. Sem componentes compartilhados e um layout consistente, cada página será implementada de forma ad-hoc, resultando em inconsistência visual, maior esforço de manutenção e dificuldade para testar. Componentes reutilizáveis são a base para construir as páginas de funcionalidade na mudança seguinte.

## What Changes

- Criar design system mínimo: Button, Input, Textarea, Select, Card, Modal, Toast/Snackbar, Spinner, Badge, EmptyState, ErrorState
- Implementar layout principal com navbar (logo, navegação, avatar do usuário/logout)
- Adicionar suporte a tema claro/escuro (CSS variables + Tailwind ou CSS Modules)
- Criar layout responsivo (mobile-first com sidebar que colapsa)
- Implementar componentes de feedback: loading skeleton, empty state ilustrado, error state com retry
- Configurar Tailwind CSS (se não estiver presente) ou CSS Modules

## Capabilities

### New Capabilities
- `design-system`: Componentes base reutilizáveis (Button, Input, Card, Modal, Toast)
- `app-layout`: Layout principal com navegação, responsividade e tema
- `ui-states`: Componentes para estados de loading, empty, error com fallbacks visuais

### Modified Capabilities

Nenhuma.

## Impact

- **Código**: Criação de `src/components/`, `src/components/ui/`, `src/components/layout/`, estilos globais
- **Dependências**: tailwindcss (a confirmar), @radix-ui ou @headlessui (para componentes acessíveis), lucide-react ou heroicons (ícones)
- **Sistemas**: Nenhum — apenas frontend

## Escopo Funcional

Criação do design system da aplicação com componentes base (Button, Input, Select, Card, Modal, Toast), layout principal responsivo com navegação e tema claro/escuro, e componentes de estado (loading skeleton, empty state, error state com retry). Tudo construído com acessibilidade e responsividade como requisitos.

## Dependências

- **Change: scaffold-foundation** — Next.js e estrutura de diretórios
- **Change: authentication-clerk** — Componente de avatar do usuário, hook de auth para navbar

## Riscos

- **Baixo**: Escolha da biblioteca de ícones ou CSS framework pode precisar de ajuste
- **Baixo**: Componentes podem precisar de refinamento quando integrados às páginas reais
- **Médio**: Acessibilidade (ARIA, keyboard navigation) pode ser negligenciada se não for verificada desde o início
- **Baixo**: Tema claro/escuro pode ter contraste insuficiente em algumas combinações

## Execução de Linter Necessária

- `npm run lint`
- `npx tsc --noEmit`

## Testes Unitários Necessários

- Button renderiza com diferentes variantes (primary, secondary, ghost, danger)
- Input exibe label, placeholder, mensagem de erro
- Modal abre/fecha com animação e focus trap
- Toast exibe mensagem e desaparece após timeout
- EmptyState exibe imagem/ícone e mensagem configurável
- ErrorState exibe mensagem de erro e botão de retry
- Loading Skeleton renderiza com número correto de linhas
- Navbar exibe avatar do usuário quando autenticado
- Navbar exibe botão de sign-in quando não autenticado

## Testes de Integração Necessários

- Layout responsivo: sidebar colapsa em viewport < 768px
- Modal bloqueia scroll do body quando aberto
- Tema claro/escuro persiste no localStorage e alterna corretamente
- Navegação por teclado funciona nos componentes (Tab, Enter, Escape no modal)
- Toast stack gerencia múltiplas notificações concorrentes

## Testes E2E Necessários

- Nenhum diretamente (componentes são testados via unit/integration; E2E será nas páginas da mudança seguinte)
