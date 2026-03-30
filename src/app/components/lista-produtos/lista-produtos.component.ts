import { CartService } from '../../services/cart.service';
import { Component, inject } from '@angular/core';
import { CardProdutoComponent } from '../card-produto/card-produto.component';
import { ProductService } from '../../services/product.service';


@Component({
  selector: 'app-lista-produtos',
  imports: [CardProdutoComponent],
  templateUrl: './lista-produtos.component.html',
  styleUrl: './lista-produtos.component.css'
})
export class ListaProdutosComponent {
  // Injeção de Dependência Moderna
  productService = inject(ProductService);
  cartService = inject(CartService);
  produtos = this.productService.getProducts();

  receberProduto(produto: any) {
    console.log("Produto adicionado:", produto.title);
    this.cartService.adicionar(produto);
  }
}
