import { Component, inject, signal } from '@angular/core';
import { Gemini } from '../../services/gemini';
import { FormsModule } from '@angular/forms';
@Component({
  selector: 'app-chat',
  imports: [FormsModule],
  templateUrl: './chat.html',
  
})
export class Chat {
  prompt='';
  output = signal<string | null>(null);
  loading = signal(false);
  gemini = inject(Gemini);

  sendPrompt(): void{
    if(!this.prompt){
      return;
    }
      this.loading.set(true);
      this.output.set(null);
    

    this.gemini.genrateText(this.prompt).subscribe({
      next:
      (response)=>{
        this.output.set(response);
        this.loading.set(false);
      },
      error: (err)=>{
        console.error("Error: ", err);
        this.output.set('An error occurred. Please try again.');
        this.loading.set(false);
      }
    })
    this.prompt='';
  }



}
