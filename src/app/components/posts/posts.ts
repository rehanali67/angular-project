import { HttpClient } from '@angular/common/http';
import { Component, OnInit } from '@angular/core';
  
interface POSTS{
  userId: number;
  id:number;
  title: string;
  body: string;
}

@Component({
  selector: 'app-posts',
  imports: [],
  templateUrl: './posts.html',
  
})
export class Posts implements OnInit {
  posts: POSTS[] = [];
  constructor(private http: HttpClient) {}

  getPostData(){
    this.http.get<POSTS[]>('https://jsonplaceholder.typicode.com/posts')
      .subscribe(data => {
        this.posts = data;
      });
  }

  ngOnInit(): void {
    this.getPostData();
  }
  }


