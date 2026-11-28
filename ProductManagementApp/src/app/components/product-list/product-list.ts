import { Component } from '@angular/core';
import { ProductCards } from '../product-cards/product-cards';
import { Product } from '../../Models/product';
import { Conditional } from '@angular/compiler';

@Component({
  imports: [ProductCards],
  selector: 'app-product-list',
  styleUrl: './product-list.css',
  templateUrl: './product-list.html',
})
export class ProductList {
  products:Product[] = [{
    id: 1001, 
    name: 'Lotion',
    category: 'Cosmetics',
    price: 85000, 
    image: 'https://images.pexels.com/photos/10825676/pexels-photo-10825676.jpeg', 
    stock: 10, 
    createdDate: new Date()
  }, 
  {
     id: 1002, 
    name: 'Vitamin C Serum',
    category: 'Serum',
    price: 3500, 
    image: 'https://images.pexels.com/photos/28255124/pexels-photo-28255124.jpeg', 
    stock: 10, 
    createdDate: new Date()
  }, 
  {
     id: 1003, 
    name: 'Kala Supliment',
    category: 'Cosmetics',
    price: 35000, 
    image: 'https://images.pexels.com/photos/14027296/pexels-photo-14027296.jpeg', 
    stock: 10, 
    createdDate: new Date()
  }
];

handleAddToCard(products:Product):void{
  console.log('Added to card', products);
}
}
