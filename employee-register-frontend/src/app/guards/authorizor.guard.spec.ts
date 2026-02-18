import { TestBed } from '@angular/core/testing';
import { CanActivateFn } from '@angular/router';

import { authorizorGuard } from './authorizor.guard';

describe('authorizorGuard', () => {
  const executeGuard: CanActivateFn = (...guardParameters) => 
      TestBed.runInInjectionContext(() => authorizorGuard(...guardParameters));

  beforeEach(() => {
    TestBed.configureTestingModule({});
  });

  it('should be created', () => {
    expect(executeGuard).toBeTruthy();
  });
});
