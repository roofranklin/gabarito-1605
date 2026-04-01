import { DiscountPipe } from '../../pipes/discount.pipe';
import { TruncatePipe } from '../../pipes/truncate.pipe';
import { CommonModule } from '@angular/common';
import { Component, Input, Output, EventEmitter } from '@angular/core';

@Component({
  selector: 'app-card-produto',
  standalone: true,
  imports: [CommonModule, TruncatePipe, DiscountPipe],
  templateUrl: './card-produto.component.html',
  styleUrl: './card-produto.component.css'
})
export class CardProdutoComponent {
  // Recebe o dado de fora. Exclamação significa "confia, vai chegar".
  @Input() produtoRecebido!: any;
  @Output() adicionar = new EventEmitter<any>();

  clicouComprar() {
    this.adicionar.emit(this.produtoRecebido);
  }
}
