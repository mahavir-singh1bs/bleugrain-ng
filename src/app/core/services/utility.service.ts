import { Injectable } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class UtilityService {
  isUndefinedOrNull(value: any): boolean {
    return value === undefined || value === null;
  }

  isBlank(value: string | null | undefined): boolean {
    return !value || value.trim() === '';
  }
}
