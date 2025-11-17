describe('Testes E2E - Autenticação', () => {
  beforeEach(() => {
    // Limpar localStorage antes de cada teste
    cy.clearLocalStorage()
    // Visitar a página de login
    cy.visit('/login.html')
  })

  describe('1. Login com sucesso', () => {
    it('Deve fazer login com credenciais válidas e redirecionar para home', () => {
      // Preencher credenciais válidas
      cy.get('[data-cy="email-input"]').type('teste@exemplo.com')
      cy.get('[data-cy="password-input"]').type('senha123')
      
      // Verificar que o botão está habilitado
      cy.get('[data-cy="submit-btn"]').should('not.be.disabled')
      
      // Clicar no botão de entrar
      cy.get('[data-cy="submit-btn"]').click()
      
      // Verificar mensagem de sucesso
      cy.get('[data-cy="message"]')
        .should('be.visible')
        .and('contain.text', 'Login efetuado com sucesso!')
      
      // Verificar redirecionamento para /home
      cy.url().should('include', '/home.html')
      
      // Verificar que a página home mostra a mensagem de sucesso
      cy.get('[data-cy="success-message"]')
        .should('be.visible')
        .and('contain.text', 'Login efetuado com sucesso!')
      
      // Verificar que o email do usuário é exibido
      cy.get('[data-cy="user-email"]')
        .should('contain.text', 'teste@exemplo.com')
    })
  })

  describe('2. Login com erro', () => {
    it('Deve exibir erro ao usar credenciais inválidas', () => {
      // Preencher credenciais inválidas
      cy.get('[data-cy="email-input"]').type('invalido@exemplo.com')
      cy.get('[data-cy="password-input"]').type('senhaerrada')
      
      // Clicar no botão de entrar
      cy.get('[data-cy="submit-btn"]').click()
      
      // Verificar mensagem de erro
      cy.get('[data-cy="message"]')
        .should('be.visible')
        .and('contain.text', 'Credenciais inválidas')
      
      // Verificar que permanece na página de login
      cy.url().should('include', '/login.html')
      cy.url().should('not.include', '/home.html')
    })

    it('Deve exibir erro ao usar email válido mas senha incorreta', () => {
      // Preencher email válido mas senha incorreta
      cy.get('[data-cy="email-input"]').type('teste@exemplo.com')
      cy.get('[data-cy="password-input"]').type('senhaerrada123')
      
      // Clicar no botão de entrar
      cy.get('[data-cy="submit-btn"]').click()
      
      // Verificar mensagem de erro
      cy.get('[data-cy="message"]')
        .should('be.visible')
        .and('contain.text', 'Credenciais inválidas')
      
      // Verificar que permanece na página de login
      cy.url().should('include', '/login.html')
    })
  })

  describe('3. Botão desabilitado', () => {
    it('Deve manter o botão desabilitado quando os campos estão vazios', () => {
      // Verificar que o botão está desabilitado inicialmente
      cy.get('[data-cy="submit-btn"]').should('be.disabled')
    })

    it('Deve manter o botão desabilitado quando apenas o email está preenchido', () => {
      // Preencher apenas o email
      cy.get('[data-cy="email-input"]').type('teste@exemplo.com')
      
      // Verificar que o botão ainda está desabilitado
      cy.get('[data-cy="submit-btn"]').should('be.disabled')
    })

    it('Deve manter o botão desabilitado quando apenas a senha está preenchida', () => {
      // Preencher apenas a senha
      cy.get('[data-cy="password-input"]').type('senha123')
      
      // Verificar que o botão ainda está desabilitado
      cy.get('[data-cy="submit-btn"]').should('be.disabled')
    })

    it('Deve habilitar o botão quando ambos os campos estão preenchidos', () => {
      // Preencher email
      cy.get('[data-cy="email-input"]').type('teste@exemplo.com')
      
      // Verificar que o botão está desabilitado
      cy.get('[data-cy="submit-btn"]').should('be.disabled')
      
      // Preencher senha
      cy.get('[data-cy="password-input"]').type('senha123')
      
      // Verificar que o botão está habilitado
      cy.get('[data-cy="submit-btn"]').should('not.be.disabled')
    })

    it('Deve desabilitar o botão novamente se os campos forem esvaziados', () => {
      // Preencher ambos os campos
      cy.get('[data-cy="email-input"]').type('teste@exemplo.com')
      cy.get('[data-cy="password-input"]').type('senha123')
      
      // Verificar que o botão está habilitado
      cy.get('[data-cy="submit-btn"]').should('not.be.disabled')
      
      // Limpar o campo de email
      cy.get('[data-cy="email-input"]').clear()
      
      // Verificar que o botão voltou a estar desabilitado
      cy.get('[data-cy="submit-btn"]').should('be.disabled')
    })
  })

  describe('4. Campos obrigatórios', () => {
    it('Deve exibir mensagem de validação quando email está vazio', () => {
      // Focar no campo de email e depois sair sem preencher
      cy.get('[data-cy="email-input"]').type('a').clear().blur()
      
      // Verificar que a mensagem de validação aparece
      cy.get('[data-cy="email-error"]').should('be.visible')
    })

    it('Deve exibir mensagem de validação quando senha está vazia', () => {
      // Focar no campo de senha e depois sair sem preencher
      cy.get('[data-cy="password-input"]').type('a').clear().blur()
      
      // Verificar que a mensagem de validação aparece
      cy.get('[data-cy="password-error"]').should('be.visible')
    })

    it('Deve validar que ambos os campos são obrigatórios', () => {
      // Tentar interagir com os campos sem preencher
      cy.get('[data-cy="email-input"]').type('a').clear().blur()
      cy.get('[data-cy="password-input"]').type('a').clear().blur()
      
      // Verificar que ambas as mensagens de validação aparecem
      cy.get('[data-cy="email-error"]').should('be.visible')
      cy.get('[data-cy="password-error"]').should('be.visible')
      
      // Verificar que o botão está desabilitado
      cy.get('[data-cy="submit-btn"]').should('be.disabled')
    })

    it('Deve remover mensagens de erro quando campos são preenchidos corretamente', () => {
      // Focar nos campos sem preencher (para mostrar erros)
      cy.get('[data-cy="email-input"]').type('a').clear().blur()
      cy.get('[data-cy="password-input"]').type('a').clear().blur()
      
      // Preencher corretamente
      cy.get('[data-cy="email-input"]').type('teste@exemplo.com')
      cy.get('[data-cy="password-input"]').type('senha123')
      
      // Verificar que as mensagens de erro não estão visíveis
      cy.get('[data-cy="email-error"]').should('not.be.visible')
      cy.get('[data-cy="password-error"]').should('not.be.visible')
      
      // Verificar que o botão está habilitado
      cy.get('[data-cy="submit-btn"]').should('not.be.disabled')
    })
  })

  describe('Testes adicionais de integração', () => {
    it('Deve impedir acesso à página home sem login', () => {
      // Tentar acessar a página home diretamente
      cy.visit('/home.html')
      
      // Deve ser redirecionado para login
      cy.url().should('include', '/login.html')
    })

    it('Deve fazer logout e retornar para a página de login', () => {
      // Fazer login primeiro
      cy.login('teste@exemplo.com', 'senha123')
      
      // Aguardar redirecionamento
      cy.url().should('include', '/home.html')
      
      // Clicar no botão de logout
      cy.get('[data-cy="logout-btn"]').click()
      
      // Verificar redirecionamento para login
      cy.url().should('include', '/login.html')
      
      // Tentar acessar home novamente
      cy.visit('/home.html')
      
      // Deve ser redirecionado para login
      cy.url().should('include', '/login.html')
    })
  })
})
