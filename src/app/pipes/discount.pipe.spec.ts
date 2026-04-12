import { DiscountPipe } from './discount.pipe';

describe('DiscountPipe', () => {
  // 1. Instanciamos o pipe
  const pipe = new DiscountPipe();

  it('deve criar a instância do pipe', () => {
    expect(pipe).toBeTruthy();
  });

  // 2. Nosso teste customizado!
  it('deve aplicar 10% de desconto em um valor de 100', () => {
    // O transform(valor, percentual)
    const resultado = pipe.transform(100, 10);

    // Se eu tenho 100 reais e tiro 10%, espero que sobre 90.
    expect(resultado).toBe(90);
  });

  it('deve retornar 0 se o valor for 0', () => {
    const resultado = pipe.transform(0, 50);
    expect(resultado).toBe(0);
  });
});