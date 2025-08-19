import { Component, inject, signal, computed, effect, OnInit } from '@angular/core';
import { Cart } from '../../services/cart';
import { Observable } from 'rxjs';
import { RecipiesResponse, Recipy } from '../../types/recipies';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-search',
  standalone: true,
  templateUrl: './search.html'
})
export class Search implements OnInit {
  private cart = inject(Cart);
private http =inject(HttpClient);
  search = signal('Lebanese');
recipy: Recipy[] = [];
  // Automatically updates based on search term
 filteredItems = computed(() => {
  const term = this.search().toLowerCase().trim();
  return this.recipy.filter((recipie) =>
    recipie.name?.toLowerCase().includes(term) ||
    recipie.cuisine?.toLowerCase().includes(term) ||
    recipie.tags?.some((tag) => tag.toLowerCase().includes(term)) ||
    recipie.mealType?.some((meal) => meal.toLowerCase().includes(term))
  );
});


  // ✅ Call effect() in injection context
  logEffect = effect(() => {
    console.log('Filtered Items:', this.filteredItems());
  });

  constructor() {
    // No need to use ngOnInit
  }
  ngOnInit(): void {
  this.getRecipies().subscribe((res) => {
    this.recipy = res.recipes;
    
  });
}


  getRecipies(): Observable<RecipiesResponse> {
      return this.http.get<RecipiesResponse>('https://dummyjson.com/recipes');
    }

  onSearch(term: string) {
    this.search.set(term);
  }
}
