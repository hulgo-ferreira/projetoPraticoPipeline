### Testes e Qualidade

#### Ferramentas

| Categoria  | Ferramenta       |
| ---------- | ---------------- |
| Lint       | ESLint           |
| Unidade    | Jest             |
| Integração | Jest + Supertest |
| E2E        | Playwright       |

#### Cobertura Mínima

| Camada   | Linhas | Branches |
| -------- | ------ | -------- |
| Backend  | 80%    | 80%      |
| Frontend | 70%    | 70%      |

#### Diretrizes

* Toda alteração de regra de negócio deve incluir testes automatizados.
* Testes unitários devem validar regras de negócio de forma isolada.
* Testes de integração devem validar APIs, persistência e integração entre componentes.
* Testes E2E devem cobrir os fluxos críticos da aplicação.
* Os testes devem contemplar:

  * Happy Path
  * Failure Path
  * Casos limite relevantes

#### Critérios de Conclusão

Uma alteração somente pode ser considerada concluída quando:

* Não existirem erros de lint.
* Todos os testes estiverem aprovados.
* A cobertura mínima exigida for atingida.
* Não existirem falhas críticas identificadas nos testes E2E aplicáveis.

#### Pipeline Obrigatório

Toda alteração deve executar com sucesso:

1. ESLint
2. Testes Unitários
3. Testes de Integração
4. Testes E2E aplicáveis
5. Verificação de cobertura

#### Diretrizes para Agentes de IA

Agentes de IA devem:

* Criar ou atualizar os testes necessários juntamente com a implementação.
* Executar todos os testes aplicáveis antes de concluir uma tarefa.
* Corrigir falhas de lint, testes ou cobertura identificadas durante a execução.
* Considerar a tarefa concluída somente após a aprovação de todas as validações obrigatórias.