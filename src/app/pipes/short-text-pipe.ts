import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'shortText',
})
export class ShortTextPipe implements PipeTransform {

  // limit has a default value, so the pipe works with or without a parameter
  transform(value: string, limit: number = 20): string {
    if (!value) {
      return '';
    }

    return value.length > limit
      ? value.substring(0, limit) + '...'
      : value;
  }
}
