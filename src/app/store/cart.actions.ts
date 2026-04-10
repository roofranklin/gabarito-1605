import { createAction, props } from '@ngrx/store';

// Definimos o formato do nosso estado
export interface CartState {
  items: any[];
}

// O estado inicial (carrinho vazio)
export const initialCartState: CartState = {
  items: []
};

// A Ação: Formulário de intenção
export const addToCart = createAction(
  '[Product Card] Add To Cart',
  props<{ product: any }>() // A carga (payload) que a ação carrega
);

// Ação para esvaziar o carrinho
export const clearCart = createAction('[Header] Clear Cart');
