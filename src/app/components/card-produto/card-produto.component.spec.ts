import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideMockStore } from '@ngrx/store/testing';
import { ActivatedRoute } from '@angular/router';

import { CardProdutoComponent } from './card-produto.component';
import { TruncatePipe } from '../../pipes/truncate.pipe';
import { DiscountPipe } from '../../pipes/discount.pipe';

describe('CardProdutoComponent', () => {
  let component: CardProdutoComponent;
  let fixture: ComponentFixture<CardProdutoComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CardProdutoComponent, TruncatePipe, DiscountPipe],
      providers: [
        provideMockStore(),
        { provide: ActivatedRoute, useValue: {} }
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(CardProdutoComponent);
    component = fixture.componentInstance;
  });

  it('deve exibir o título do produto na tag <h5>', () => {
    // 1. Damos um produto FALSO para o @Input do componente
    component.produtoRecebido = {
      id: 1,
      title: 'Mochila de Teste',
      price: 50,
      image: ''
    };

    // 2. Avisamos ao Angular para atualizar o HTML (Data Binding)
    fixture.detectChanges();

    // 3. Pegamos a tag <h5> do HTML
    const elementoHTML = fixture.nativeElement as HTMLElement;
    const tagH5 = elementoHTML.querySelector('h5');

    // 4. Verificamos se o texto dentro do H5 tem "Mochila de Test"
    // (Usamos toContain porque o pipe de truncate corta em 15 caracteres)
    expect(tagH5?.textContent).toContain('Mochila de Test');
  });
});
