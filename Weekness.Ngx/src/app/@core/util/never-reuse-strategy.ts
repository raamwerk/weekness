import { Injectable } from '@angular/core';
import { BaseRouteReuseStrategy } from '@angular/router';

@Injectable()
export class NeverReuseStrategy extends BaseRouteReuseStrategy {
  override shouldReuseRoute(/*future: ActivatedRouteSnapshot, curr: ActivatedRouteSnapshot*/): boolean {
    return false;
  }
}
