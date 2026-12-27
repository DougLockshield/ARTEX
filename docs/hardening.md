# Hardening do ambiente

## Baseline - 09/12/2026

### Containers Docker

- Privileged: false
- ReadonlyRootfs: true
- CapAdd: none
- CapDrop: ALL
- NoNewPrivileges: true
- Execução com usuários não privilegiados.

### Serviço systemd

- NoNewPrivileges: yes
- Restart: always
- Execução como root.

### Pontos de melhoria

- [ ] Revisar privilégios do serviço systemd.
- [ ] Avaliar proteção do sistema de arquivos.
- [ ] Avaliar proteção do kernel.
- [ ] Implementar política restritiva de saída.
- [ ] Validar isolamento IPv4 e IPv6.
- [ ] Revisar proteção das credenciais.
- [x] Validar integridade das dependências.
- [ ] Implementar testes dos controles defensivos.

A validação de integridade desta etapa é estática e está em [INTEGRITY_REVIEW.md](INTEGRITY_REVIEW.md). Os testes dos controles não foram executados, porque esta etapa não executa a aplicação.
