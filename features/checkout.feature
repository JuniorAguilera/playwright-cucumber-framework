Feature: Checkout de compra

  Scenario: Completar compra exitosamente

    Given el usuario inicia sesión correctamente
    When agrega un producto al carrito
    When procede al checkout
    When completa la información de compra
    Then debería ver el mensaje de confirmación "Thank you for your order!"