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
    console.log('Pedindo produtos para a API...');

    // Precisamos nos INSCREVER no Observable para a requisição acontecer
    this.productService.getProducts().subscribe((dadosDaApi: any[]) => {
      console.log('Os dados chegaram!', dadosDaApi);
      // Pegamos a resposta da API e guardamos na nossa variável
      this.produtos = dadosDaApi;
    });
  }

  receberProduto(produto: any) {
    this.cartService.adicionar(produto);
  }
}
