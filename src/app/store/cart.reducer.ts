import { createReducer, on } from '@ngrx/store';
import { addToCart, clearCart, initialCartState } from './cart.actions';

export const cartReducer = createReducer(
  initialCartState, // O caixa começa com o cofre vazio

  // Quando ouvir a ação 'addToCart', faça isso:
  on(addToCart, (estadoAtual, action) => {
    console.log('Reducer foi chamado!', action.product.title);
    return {
      ...estadoAtual, // Copia tudo do estado atual
      items: [...estadoAtual.items, action.product] // Copia os itens antigos e adiciona o novo no final
    };
  }),

  // Quando ouvir a ação 'clearCart', esvazia o carrinho
  on(clearCart, (estadoAtual) => {
    return {
      ...estadoAtual,
      items: []
    };
  })
);