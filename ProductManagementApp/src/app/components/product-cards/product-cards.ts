import { Component, EventEmitter, Input, Output } from '@angular/core';
import {Product} from '../../Models/product'
import { StockStatusPipe } from '../../pipes/stock-status-pipe';
import { CurrencyPipe } from '@angular/common';
@Component({
  imports: [StockStatusPipe, CurrencyPipe],
  selector: 'app-product-cards',
  standalone: true,
  styleUrl: './product-cards.css',
  templateUrl: './product-cards.html',
})
export class ProductCards {
  @Input() product!:Product;
  @Output() addCard = new EventEmitter<Product>();

  onAddToCard():void{
    this.addCard.emit(this.product); 
  }
}
