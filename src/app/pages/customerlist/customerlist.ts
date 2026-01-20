import { Component } from '@angular/core';
import { Apiservice } from '../../apiservice';

@Component({
  selector: 'app-customerlist',
  imports: [],
  templateUrl: './customerlist.html',
  styleUrl: './customerlist.css',
})
export class Customerlist {
  customerlist:any[]=[];
  constructor(private apiservice:Apiservice){}

  ngOnInit(){
    this.apiservice.getCustomerlist().subscribe((data:any)=>{
      this.customerlist=data;
    });
  }


}
