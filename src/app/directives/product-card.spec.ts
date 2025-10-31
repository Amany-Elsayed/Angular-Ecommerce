import { ProductCard } from './product-card';

describe('ProductCard', () => {
  it('should create an instance', () => {
    const mockElementRef = { nativeElement: {} } as any;
    const directive = new ProductCard(mockElementRef);
    expect(directive).toBeTruthy();
  });
});
