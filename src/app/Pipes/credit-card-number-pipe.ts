import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'creditCardNumber'
})
export class CreditCardNumberPipe implements PipeTransform {

  transform(value: number | string): string {
    const cardNum = value.toString()

    const part1 = cardNum.slice(0, 4);
    const part2 = cardNum.slice(4, 8);
    const part3 = cardNum.slice(8, 12);
    const part4 = cardNum.slice(12, 16);

    return `${part1}-${part2}-${part3}-${part4}`
  }

}
