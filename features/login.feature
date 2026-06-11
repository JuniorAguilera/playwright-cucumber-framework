Feature: Login

  Scenario: Login exitoso

    Given el usuario navega a SauceDemo
    When inicia sesión con "standard_user" y "secret_sauce"
    Then debería visualizar la página de productos

  Scenario: Login con usuario bloqueado

    Given el usuario navega a SauceDemo
    When inicia sesión con "locked_out_user" y "secret_sauce"
    Then debería visualizar un mensaje de usuario bloqueado