# Especificação de Segurança — Landing Page Estática

- Todas as operações de leitura e escrita no Firestore pelo cliente estão bloqueadas por padrão (`allow read, write: if false;`) para impedir qualquer acesso ou alteração indevida no banco provisionado.
- O site opera como landing page e cardápio digital estático sem painel administrativo ou fluxo de login exposto.
