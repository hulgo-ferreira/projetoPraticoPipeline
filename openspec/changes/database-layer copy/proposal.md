## Why

A aplicação precisa persistir dados. Sem um schema de banco de dados e uma camada de acesso a dados tipada, não é possível implementar funcionalidades CRUD de forma segura e testável. O Supabase (PostgreSQL) foi definido como banco de dados no `config.yaml`, com chaves de API já configuradas no `.env`.

## What Changes

- Criar schema PostgreSQL com migrations para as entidades: `projects`, `tasks`
- Configurar cliente Supabase para Node.js (server-side) e browser (client-side)
- Definir tipos TypeScript para todas as entidades (Project, Task, enums de status/prioridade)
- Implementar camada de acesso a dados (Data Access Layer) com funções tipadas
- Criar schemas de validação Zod para operações CRUD
- Configurar migrations iniciais do Supabase

## Capabilities

### New Capabilities
- `database-schema`: Schema PostgreSQL com tabelas projects, tasks e índices
- `data-access`: Camada de acesso a dados com funções tipadas (findAll, findById, create, update, delete)
- `data-validation`: Schemas Zod para validação de entrada de dados

### Modified Capabilities

Nenhuma.

## Impact

- **Código**: Criação de `src/lib/db/`, `src/types/`, migrations
- **Dependências**: @supabase/supabase-js, zod
- **Sistemas**: Projeto Supabase (deve estar criado com as chaves do .env)

## Escopo Funcional

Criação do schema de banco de dados PostgreSQL (tabelas projects e tasks com relacionamentos), cliente Supabase configurado para server e client, tipos TypeScript completos, camada de acesso a dados com funções CRUD tipadas, e schemas de validação Zod.

## Dependências

- **Change: scaffold-foundation** — estrutura de diretórios e Next.js configurado
- Projeto Supabase ativo (chaves no `.env`)

## Riscos

- **Médio**: Modelagem do schema pode precisar de ajustes quando a UI for definida (prototypes Stitch) — mitigável com migrations incrementais
- **Baixo**: Dependência de serviço externo (Supabase) pode impactar desenvolvimento offline
- **Médio**: Definição de índices pode precisar de refinamento com base em padrões de consulta reais

## Execução de Linter Necessária

- `npm run lint`
- `npx tsc --noEmit`

## Testes Unitários Necessários

- Schemas Zod validam corretamente dados válidos e rejeitam inválidos
- Funções da DAL retornam tipos corretos (teste com mocks do Supabase client)
- Enums de status e prioridade têm valores esperados

## Testes de Integração Necessários

- Migrations do Supabase executam sem erros em ambiente de teste
- Conexão com Supabase é estabelecida com as credenciais configuradas
- CRUD básico via DAL funciona contra banco de testes (projetos: criar, listar, buscar por ID)

## Testes E2E Necessários

- N/A (camada de dados não tem interface de usuário direta)
