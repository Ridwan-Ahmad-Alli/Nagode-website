import { Component, OnInit } from '@angular/core';
import { ServerReequestService } from 'src/app/services/server-reequest.service';

@Component({
  selector: 'app-products',
  templateUrl: './products.component.html',
  styleUrls: ['./products.component.css']
})
export class ProductsComponent implements OnInit {

  products:any;
    // productData = {
    //   "product_id": "",
    //   "products_name": "",
    //   "product_price": "",
    //   "product_category": "",
    //   "product_description": "",
    //   "product_availability": "",
    //   "featured": ""
    // }
  constructor(private api: ServerReequestService) { }

  ngOnInit(): void {
    this.getProducts()
  }

  public getProducts(){
    console.log("hello am working")
    this.api.get("products/all-products").subscribe(
      res=>{this.products = res, console.log(this.products)},
      err=>{console.log(err)}
    )
  }

//   public formData(name:any, category:any, description:any, availability:any, ){
//     this.productData.products_name= name
//     this.productData.product_category = category
//     this.productData.product_description = description
//     this.productData.product_availability = availability
//     console.log(this.productData.products_name) 

// }



}
