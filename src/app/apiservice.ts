import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class Apiservice {
   constructor(private http:HttpClient){}
    getCustomerlist(){
      return this.http.get("http://jsonplaceholder.typicode.com/users")
    }

  
}
