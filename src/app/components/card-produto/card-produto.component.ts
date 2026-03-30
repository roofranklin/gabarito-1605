import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-card-produto',
  imports: [],
  templateUrl: './card-produto.component.html',
  styleUrl: './card-produto.component.css'
})
export class CardProdutoComponent {
  // Recebe o dado de fora. Exclamação significa "confia, vai chegar".
  @Input() produtoRecebido!: any;
}
