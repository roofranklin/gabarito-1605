import { Component } from '@angular/core';
// 1. Importações vitais:
import { ReactiveFormsModule, FormGroup, FormControl, Validators } from '@angular/forms';

@Component({
  selector: 'app-checkout',
  standalone: true,
  imports: [ReactiveFormsModule], // 2. Colocar aqui!
  templateUrl: './checkout.component.html'
})
export class CheckoutComponent {
  // 3. Montando a estrutura do formulário
  checkoutForm = new FormGroup({
    nome: new FormControl('', [Validators.required, Validators.minLength(3)]),
    email: new FormControl('', [Validators.required, Validators.email]),
    endereco: new FormControl('', [Validators.required]),
    numeroCartao: new FormControl('', [Validators.required, Validators.minLength(16), Validators.maxLength(16)]),
    codigoSeguranca: new FormControl('', [Validators.required, Validators.minLength(3), Validators.maxLength(3)])
  });

  // 4. Método chamado no botão de submit
  finalizarPedido() {
    if (this.checkoutForm.valid) {
      console.log('Pedido finalizado!', this.checkoutForm.value);
      alert('Compra realizada com sucesso!');
      this.checkoutForm.reset(); // Limpa o formulário
    } else {
      // Força a mostrar os erros se o usuário tentar burlar
      this.checkoutForm.markAllAsTouched(); 
    }
  }
}
