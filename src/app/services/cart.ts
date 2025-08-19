import { Injectable } from '@angular/core';
import { RecipiesResponse, Recipy } from '../types/recipies';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class Cart {
  items: Recipy[]=[];

  addToCart(product: Recipy){
    this.items.push(product);
    console.log(this.items)
  }

  getItems(){
    return this.items;
  }
  delete(product: Recipy){
    this.items=this.items.filter((i)=>i.id!==product.id);
  }

searchItem(term: any): Recipy[] {
  const lowerTerm = term?.toLowerCase().trim() || '';
  return this.items?.filter((recipie) =>
    recipie.name?.toLowerCase().trim().includes(lowerTerm) ||
    recipie.cuisine?.toLowerCase().trim().includes(lowerTerm) ||
    recipie.tags?.some((tag) => tag.toLowerCase().includes(lowerTerm)) ||
    recipie.mealType?.some((meal) => meal.toLowerCase().includes(lowerTerm))
  );
}



  /*
  return this.items?.filter((recipie) =>
  recipie.name?.toLowerCase().trim().includes(lowerTerm) ||
  recipie.cuisine?.toLowerCase().trim().includes(lowerTerm) ||
  recipie.tags?.some((tag) => tag.toLowerCase().includes(lowerTerm)) ||
  recipie.mealType?.some((meal) => meal.toLowerCase().includes(lowerTerm))
);
  */
  addMultiple(recipes: Recipy[]): void {
  this.items.push(...recipes);
}



}
