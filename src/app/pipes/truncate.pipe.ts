import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'truncate',
  standalone: true
})
export class TruncatePipe implements PipeTransform {
  // value é o texto original. limit é o tamanho máximo permitido.
  transform(value: string, limit: number = 20): string {
    if (!value) return '';

    if (value.length > limit) {
      return value.substring(0, limit) + '...';
    }
    return value;
  }
}
