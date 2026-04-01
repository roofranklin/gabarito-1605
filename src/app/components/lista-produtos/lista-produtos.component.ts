import { CartService } from '../../services/cart.service';
import { Component, inject, OnInit } from '@angular/core';
import { CardProdutoComponent } from '../card-produto/card-produto.component';
import { ProductService } from '../../services/product.service';


@Component({
  selector: 'app-lista-produtos',
  imports: [CardProdutoComponent],
  templateUrl: './lista-produtos.component.html',
  styleUrl: './lista-produtos.component.css'
})
export class ListaProdutosComponent implements OnInit {
  // Injeção de Dependência Moderna
  productService = inject(ProductService);
  cartService = inject(CartService);
  produtos: any[] = [];

  ngOnInit() {
    console.log('O componente ProductList nasceu!');
    // Simulamos que fomos buscar na internet
    this.produtos = this.productService.getProducts();
  }

  receberProduto(produto: any) {
    this.cartService.adicionar(produto);
  }
}
