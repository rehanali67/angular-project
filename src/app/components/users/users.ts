import { HttpClient } from '@angular/common/http';
import { Component, OnInit } from '@angular/core';

interface USERS {
  id: number;
  name: string;
  username: string;
  email: string;
  address:{
    street:string,
    suite:string,
    city:string,
    zipcode:string
    geo:{
      lat:string,
      lng:string
    }
  },
  phone:string,
  website:string,
  company:{
    name:string,
    catchPhrase:string,
    bs:string
  }
}



@Component({
  selector: 'app-users',
  imports: [],
  templateUrl: './users.html',
  
})
export class Users implements OnInit {
  usersList: USERS[] =[];

  constructor(private http:HttpClient){}

  getUserData(){
      this.http.get<USERS[]>("https://jsonplaceholder.typicode.com/users").subscribe((user=>{
        this.usersList=user;
      }))
  }

  ngOnInit(): void {
    this.getUserData();
  }

}
