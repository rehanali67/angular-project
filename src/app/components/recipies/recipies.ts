import { HttpClient } from '@angular/common/http';
import { Component, inject, OnInit } from '@angular/core';
import { Recipy, RecipiesResponse } from '../../types/recipies'; // Update path accordingly
import { Observable } from 'rxjs';
import { Cart } from '../../services/cart';

@Component({
  selector: 'app-recipies',
  standalone: true,
  imports: [],
  templateUrl: './recipies.html',
  providers:[]
})
export class RecipiesComponent implements OnInit {
  recipes: Recipy[] = [];
  cartService=inject(Cart);
  constructor(private http: HttpClient) {}
  
  ngOnInit(): void {
    this.getRecipies().subscribe((res) => {
      this.recipes = res.recipes;
    });
  }

  getRecipies(): Observable<RecipiesResponse> {
    return this.http.get<RecipiesResponse>('https://dummyjson.com/recipes');
  }

  addToCart(product: Recipy){
    this.cartService.addToCart(product);
  }
  deleteItem(product: Recipy){
    this.cartService.delete(product);
  }
}
