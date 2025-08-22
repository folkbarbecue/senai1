# 🔍 Sistema de Verificação de Códigos de Barras

Um sistema web moderno e responsivo para leitura e verificação de códigos de barras, desenvolvido em HTML, CSS e JavaScript.

## ✨ Funcionalidades

### 📋 Leitura de Códigos de Barras
- **Scanner de Solicitação**: Leia códigos de barras da solicitação usando a câmera
- **Scanner de Estoque**: Leia códigos de barras dos produtos no estoque
- **Entrada Manual**: Digite códigos manualmente quando necessário
- **Suporte a Múltiplos Formatos**: Compatível com diversos tipos de códigos de barras

### ✅ Verificação Automática
- **Comparação Automática**: Compara automaticamente os códigos lidos
- **Status Visual**: Mostra "CORRETO" ou "INCORRETO" com animações
- **Feedback Sonoro**: Sons diferentes para resultados corretos e incorretos
- **Reset Automático**: Limpa os códigos após 3 segundos para nova verificação

### 📊 Histórico e Relatórios
- **Histórico Completo**: Mantém registro de todas as verificações
- **Persistência Local**: Dados salvos no navegador (localStorage)
- **Visualização Detalhada**: Mostra códigos, timestamps e resultados
- **Limpeza de Histórico**: Opção para limpar histórico quando necessário

### 🎨 Interface Moderna
- **Design Responsivo**: Funciona em desktop, tablet e mobile
- **Animações Suaves**: Transições e efeitos visuais modernos
- **Notificações**: Sistema de notificações em tempo real
- **Tema Gradiente**: Interface visualmente atrativa

## 🚀 Como Usar

### 1. Abertura do Sistema
1. Abra o arquivo `index.html` em um navegador moderno
2. Permita o acesso à câmera quando solicitado
3. O sistema estará pronto para uso

### 2. Leitura do Código de Solicitação
1. Clique em **"🎥 Iniciar Scanner"** na seção "Código de Barras de Solicitação"
2. Posicione o código de barras dentro da área destacada na tela
3. O código será lido automaticamente e exibido
4. Clique em **"⏹️ Parar Scanner"** quando terminar

### 3. Verificação no Estoque
1. Clique em **"🎥 Iniciar Scanner"** na seção "Verificação de Estoque"
2. Escaneie o código de barras do produto no estoque
3. O sistema comparará automaticamente os códigos
4. O resultado será exibido na seção "Resultado da Verificação"

### 4. Entrada Manual (Opcional)
- Use o botão **"⌨️ Entrada Manual"** para digitar códigos
- Digite o código no modal que aparecer
- Pressione Enter ou clique em "Confirmar"

## 📱 Compatibilidade

### Navegadores Suportados
- ✅ Chrome 60+
- ✅ Firefox 55+
- ✅ Safari 11+
- ✅ Edge 79+

### Dispositivos
- ✅ Desktop/Laptop
- ✅ Tablet
- ✅ Smartphone (com câmera)

### Requisitos
- Câmera funcional
- Conexão HTTPS (para acesso à câmera)
- JavaScript habilitado

## 🛠️ Tecnologias Utilizadas

- **HTML5**: Estrutura semântica e moderna
- **CSS3**: Estilos avançados com gradientes e animações
- **JavaScript ES6+**: Funcionalidade dinâmica e interativa
- **ZXing Library**: Leitura de códigos de barras
- **Web Audio API**: Sons de notificação
- **LocalStorage**: Persistência de dados

## 📁 Estrutura do Projeto

```
sistema-codigos-barras/
├── index.html          # Página principal
├── style.css           # Estilos CSS
├── script.js           # Lógica JavaScript
└── README.md           # Documentação
```

## 🔧 Personalização

### Cores do Tema
As cores principais podem ser alteradas no arquivo `style.css`:
```css
/* Gradiente principal */
background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);

/* Cores de status */
.correct { background: linear-gradient(135deg, #48bb78, #38a169); }
.incorrect { background: linear-gradient(135deg, #f56565, #e53e3e); }
```

### Sons de Notificação
Os sons podem ser personalizados no arquivo `script.js`:
```javascript
// Som de sucesso (frequências)
playTone(audioContext, 523.25, 0.1); // C5
playTone(audioContext, 659.25, 0.1); // E5
playTone(audioContext, 783.99, 0.2); // G5
```

## 🐛 Solução de Problemas

### Câmera não funciona
1. Verifique se o navegador tem permissão para acessar a câmera
2. Certifique-se de que está usando HTTPS ou localhost
3. Tente atualizar o navegador
4. Use a entrada manual como alternativa

### Códigos não são lidos
1. Verifique se o código de barras está bem iluminado
2. Mantenha a câmera estável
3. Posicione o código dentro da área destacada
4. Tente diferentes ângulos

### Histórico não salva
1. Verifique se o localStorage está habilitado
2. Limpe o cache do navegador
3. Tente em modo privado/incógnito

## 📈 Melhorias Futuras

- [ ] Exportação de relatórios em PDF
- [ ] Sincronização com banco de dados
- [ ] Múltiplas câmeras simultâneas
- [ ] Reconhecimento de QR Code
- [ ] Modo offline
- [ ] Integração com sistemas ERP
- [ ] Relatórios estatísticos
- [ ] Backup automático

## 📄 Licença

Este projeto é de código aberto e pode ser usado livremente para fins educacionais e comerciais.

## 🤝 Contribuição

Contribuições são bem-vindas! Sinta-se à vontade para:
- Reportar bugs
- Sugerir melhorias
- Enviar pull requests
- Melhorar a documentação

---

**Desenvolvido com ❤️ para facilitar a verificação de códigos de barras**
