describe('Проверка авториззации', function () {
    
    it('Верный пароль и верный логин', function () {
    cy.visit('/');
    cy.get('#forgotEmailButton').should('have.css', 'color', 'rgb(0, 85, 152)');

    cy.get('#mail'). type ('german@dolnikov.ru');
    cy.get('#pass'). type ('qa_one_love1');
    cy.get('#loginButton'). click();

    cy.get('#messageHeader').contains('Авторизация прошла успешно');
    cy.get('#exitMessageButton > .exitIcon').should('be.visible');
    cy.get('#messageHeader').should('be.visible');
})
})

it('Верный логин и неверный пароль', function () {
    cy.visit('/');
    cy.get('#forgotEmailButton').should('have.css', 'color', 'rgb(0, 85, 152)');
    cy.get('#mail'). type ('german@dolnikov.ru');
    cy.get('#pass'). type ('big bug');
    cy.get('#loginButton'). click();

    cy.get('#messageHeader').contains('Такого логина или пароля нет');
    cy.get('#exitMessageButton > .exitIcon').should('be.visible');
    cy.get('#messageHeader').should('be.visible');
      })

it('Восстановление пароля', function () {
    cy.visit('/');
    cy.get('#forgotEmailButton').should('have.css', 'color', 'rgb(0, 85, 152)');
    cy.get('#forgotEmailButton').click();
    cy.get('#mailForgot').type ('d.sharov1983@mail.ru');
    cy.get('#restoreEmailButton').click();


    cy.get('#messageHeader').contains('Успешно отправили пароль на e-mail');
    cy.get('#exitMessageButton > .exitIcon').should('be.visible');
    cy.get('#messageHeader').should('be.visible');
 })

it('Авторизация НЕправильный логин и правильный пароль', function () {
    cy.visit('/');
    cy.get('#forgotEmailButton').should('have.css', 'color', 'rgb(0, 85, 152)');
    cy.get('#mail'). type ('d.sharov1983@mail.ru');
    cy.get('#pass'). type ('qa_one_love1');
    cy.get('#loginButton'). click();

    cy.get('#messageHeader').contains('Такого логина или пароля нет');
    cy.get('#exitMessageButton > .exitIcon').should('be.visible');
    cy.get('#messageHeader').should('be.visible');
 })

it('Проверка валидации, спецсимвол @', function () {
    cy.visit('/');
    cy.get('#forgotEmailButton').should('have.css', 'color', 'rgb(0, 85, 152)');
    cy.get('#mail'). type ('germandolnikov.ru');
    cy.get('#pass'). type ('qa_one_love1');
    cy.get('#loginButton'). click();

    cy.get('#messageHeader').contains('Нужно исправить проблему валидации');
    cy.get('#exitMessageButton > .exitIcon').should('be.visible');
    cy.get('#messageHeader').should('be.visible');
  })

it('Проверка строчных букв в логине', function () {
    cy.visit('/');
    cy.get('#forgotEmailButton').should('have.css', 'color', 'rgb(0, 85, 152)');
    cy.get('#mail'). type ('GerMan@Dolnikov.ru');
    cy.get('#pass'). type ('qa_one_love1');
    cy.get('#loginButton'). click();

    cy.get('#messageHeader').contains('Такого логина или пароля нет');
    cy.get('#exitMessageButton > .exitIcon').should('be.visible');
    cy.get('#messageHeader').should('be.visible');
    })

describe('Покупка аватра', function () {
  
it('Покупка аватара на сайте pokemonbattle.ru', function () {
    cy.visit('https://pokemonbattle.ru/');
    cy.get('#k_email').type ('USER_LOGIN');
    cy.get('#k_password').type ('USER_PASSWORD');
    cy.get('.MuiButton-root').click();
    cy.wait(3000);
    cy.get('.header_card_trainer').click();
    cy.get('[data-qa="shop"]').click();
    cy.wait(3000);
    cy.get(':nth-child(14) > .shop__button').click();
    cy.wait(3000);
    cy.get('.payment_form_card_form > :nth-child(2) > .style_1_base_input').type('4222222222222');
    cy.get(':nth-child(1) > .style_1_base_input').type('10/26');
    cy.get('.payment_form_card_form_inputs > :nth-child(2) > .style_1_base_input').type('125');
    cy.get('.payment_form_card_form_input_last > .style_1_base_input').type('Patric Bradshaw');
    cy.get('.style_1_base_button_payment_body > .style_1_base_button_payment').click();
    cy.wait(4000);
    cy.get('.style_1_base_input').type('56456');
    cy.get('.style_1_base_button_payment_body > .style_1_base_button_payment').click();
    cy.wait(2000);
  })
})



  