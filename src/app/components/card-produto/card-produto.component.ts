import { DiscountPipe } from '../../pipes/discount.pipe';
import { TruncatePipe } from '../../pipes/truncate.pipe';
import { CommonModule } from '@angular/common';
import { Component, Input, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Store } from '@ngrx/store';
import { addToCart } from '../../store/cart.actions';

@Component({
  selector: 'app-card-produto',
  standalone: true,
  imports: [CommonModule, TruncatePipe, DiscountPipe, RouterLink],
  templateUrl: './card-produto.component.html',
  styleUrl: './card-produto.component.css'
})
export class CardProdutoComponent {
  // Recebe o dado de fora. Exclamação significa "confia, vai chegar".
  @Input() produtoRecebido!: any;
  private store = inject(Store); // Injeta o Cofre

  clicouComprar() {
    // Despacha o formulário para o Reducer
    this.store.dispatch(addToCart({ product: this.produtoRecebido }));
  }
}
