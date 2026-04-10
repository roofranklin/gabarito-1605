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
  carregando = true;

  ngOnInit() {
    console.log('Pedindo produtos para a API...');

    // Precisamos nos INSCREVER no Observable para a requisição acontecer
    this.productService.getProducts().subscribe({
      next: (dadosDaApi: any) => {
        console.log('Os dados chegaram!', dadosDaApi);
        this.produtos = dadosDaApi.products;
        this.carregando = false; // Desliga o carregamento quando chegar!
      },
      error: (erro: any) => {
        console.error('Ops, deu ruim:', erro);
        this.carregando = false; // Desliga mesmo se der erro, pra não travar a tela
        alert('Erro ao buscar produtos!');
      }
    });
  }

  receberProduto(produto: any) {
    this.cartService.adicionar(produto);
  }
}
