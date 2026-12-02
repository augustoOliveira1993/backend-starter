# Instruções para agentes
Leia BACKEND-STANDARD.md e os documentos específicos antes de editar. A constituição em .specify/memory/constitution.md governa o fluxo SDD.
- Inspecione o projeto e preserve mudanças do usuário. Não migre stack existente sem autorização.
- Para nova feature: requisitos e aceite → esclarecimentos → plano → tarefas → análise → implementação incremental → validação.
- Respeite limites de módulos, domínio puro, contratos públicos, DI, DTOs Zod e mappers explícitos.
- Não introduza infraestrutura opcional sem ADR. Não acesse produção, segredos ou execute migrations destrutivas sem autorização.
- Execute lint, format:check, typecheck, arch:check, testes e build disponíveis. Relate comandos, resultados reais e bloqueios; nunca invente sucesso.
- Atualize OpenAPI, migrations, documentação e testes conforme a alteração. Não marque tarefa concluída sem evidência.
