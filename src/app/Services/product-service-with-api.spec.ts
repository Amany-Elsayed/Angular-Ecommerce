import { TestBed } from '@angular/core/testing';

import { ProductServiceWithApi } from './product-service-with-api';

describe('ProductServiceWithApi', () => {
  let service: ProductServiceWithApi;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(ProductServiceWithApi);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
