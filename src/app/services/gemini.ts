import { Injectable } from '@angular/core';
import {GoogleGenerativeAI} from '@google/generative-ai'
import { from, map, Observable } from 'rxjs';
@Injectable({
  providedIn: 'root'
})
export class Gemini {
  private readonly generativeAi = new GoogleGenerativeAI('AIzaSyDpK7MTOZF5xzO2L94DAsTQDGbYDkXmsao');
  private readonly model = this.generativeAi.getGenerativeModel({model: 'gemini-1.5-flash'})

  genrateText(prompt: any): Observable<any>{
    const chat =this.model.startChat({
      history:[]
    })
    const result = chat.sendMessage(prompt);
    return from(result).pipe(map(res=>res.response.text()));

  }
  
  
  
}
