import { Injectable } from '@angular/core';
import { ActivatedRouteSnapshot, BaseRouteReuseStrategy } from '@angular/router';

/**
 * Default strategy resuses on same routeconfig, meaning the page component is reused when route params changed.
 * We do not want this, because we want to animate the transition (meaning we need multiple instances).
 * We do want to reuse when only query params change.
 */
@Injectable()
export class ReuseOnSamePathStrategy extends BaseRouteReuseStrategy {
  override shouldReuseRoute(future: ActivatedRouteSnapshot, curr: ActivatedRouteSnapshot): boolean {
    return future.url.join('/') === curr.url.join('/');
  }
}
