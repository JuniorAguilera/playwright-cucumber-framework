Feature: Carrito de compras

  Scenario: Agregar producto al carrito

    Given el usuario inicia sesión correctamente
    When agrega un producto al carrito
    Then debería visualizar el producto en el carrito