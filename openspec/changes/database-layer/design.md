## Context

O projeto é uma aplicação Next.js com Supabase (PostgreSQL) como banco de dados e Clerk para autenticação. Atualmente não há schema de banco definido nem camada de acesso a dados. O Supabase está configurado no ambiente mas sem migrations ou tipos.

O schema precisa suportar entidades de projetos e tarefas (kanban-like) com relacionamentos, índices e políticas de segurança por tenant (cada usuário vê apenas seus próprios dados).

## Goals / Non-Goals

**Goals:**
- Schema PostgreSQL com tabelas `projects` e `tasks` e relacionamento N:1 (task → project)
- Migrations versionadas via Supabase CLI
- Tipos TypeScript gerados a partir do schema (ou manuais) para `Project`, `Task`
- Cliente Supabase configurado para server-side (service role) e client-side (anon key com RLS)
- Camada de acesso a dados (DAL) com funções tipadas: CRUD filtrando por `user_id`
- Schemas Zod para validação de entrada em operações de escrita

**Non-Goals:**
- UI ou componentes React (escopo de changes futuras)
- Autenticação/autorização além do `user_id` vindo do Clerk (fora do escopo desta change)
- Seed data ou fixtures
- Tests E2E da camada de dados (apenas unitários e integração)

## Decisions

1. **Supabase CLI para migrations** — migrations SQL em `supabase/migrations/` com timestamps, versionadas no git. Alternativa considerada: Prisma — rejeitado porque o Supabase já gerencia o schema e RLS; adicionar Prisma seria overhead desnecessário.

2. **Tipos manuais (não gerados)** — tipos TypeScript para `Project` e `Task` serão escritos manualmente em `src/types/database.ts`. O Supabase gera tipos via `supabase gen types`, mas para este projeto os tipos manuais dão mais controle e evitam dependência de schema deployado.

3. **DAL separada por entidade** — arquivos `src/lib/db/projects.ts` e `src/lib/db/tasks.ts` com funções `findAll`, `findById`, `create`, `update`, `delete`. Todas recebem `userId` para filtrar por tenant. Alternativa考虑: DAL genérica — rejeitado por reduzir clareza e tipagem.

4. **Zod para validação em vez de interfaces** — schemas validam payloads antes de enviar ao banco, garantindo que dados malformados não cheguem ao Supabase. Centralizado em `src/lib/validation/`.

5. **Cliente server-side com service role** para operações administrativas (futuras). Cliente client-side com anon key + RLS para operações do usuário logado. Ambos em `src/lib/supabase/`.

## Risks / Trade-offs

- **[Performance]** Sem índices compostos adicionais além da PK e FK — pode impactar consultas futuras. Mitigação: adicionar índices sob demanda.
- **[Segurança]** RLS depende de `auth.uid()` do Supabase; como o auth é via Clerk, será necessário um trigger/middleware para sincronizar usuários. Mitigação: usar `user_id` como coluna em vez de depender de RLS inicialmente.
- **[Manutenção]** Tipos manuais podem dessincronizar do schema real. Mitigação: manter arquivo de tipos como única fonte da verdade e revisar em cada migração.
- **[Acoplamento]** DAL exposta diretamente às rotas API sem camada de serviço intermediária. Mitigação: aceitável para o escopo atual; uma camada de serviço pode ser adicionada depois se necessário.
