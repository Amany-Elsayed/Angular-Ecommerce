import { Directive, ElementRef, HostListener, Input, OnChanges } from '@angular/core';

@Directive({
  selector: '[appProductCard]'
})
export class ProductCard implements OnChanges{

  @Input() radius: string = '12px';
  @Input() shadow: string = '0 4px 12px rgba(0,0,0,0.15)';
  @Input() hoverShadow: string = '0 8px 20px rgba(0,0,0,0.25)';


  constructor(public el: ElementRef) { }

    ngOnChanges(): void {
      this.applyStyles();
    }

    applyStyles(){
      this.el.nativeElement.style.borderRadius = this.radius;
      this.el.nativeElement.style.boxShadow = this.shadow;
      this.el.nativeElement.style.padding = '12px';
      this.el.nativeElement.transition = 'all 0.3s ease';
    }

    @HostListener('mouseenter') onMouseEnter() {
    this.el.nativeElement.style.boxShadow = this.hoverShadow;
    }

    @HostListener('mouseleave') onMouseLeave() {
    this.el.nativeElement.style.boxShadow = this.shadow;
    }
}

