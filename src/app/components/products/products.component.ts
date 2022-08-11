import { Component, OnInit } from '@angular/core';
import { ServerReequestService } from 'src/app/services/server-reequest.service';

@Component({
  selector: 'app-products',
  templateUrl: './products.component.html',
  styleUrls: ['./products.component.css']
})
export class ProductsComponent implements OnInit {

  products:any[] = [];
  prods:any;
  sum = 20;
  orderData:any;
  direction = "";
    productData = {
      "product_id": "",
      "products_name": "",
      "product_price": "",
      "product_category": "",
      "product_description": "",
      "product_availability": "",
      "featured": ""
    }
  constructor(private api: ServerReequestService) { this.appendItems(); }

  ngOnInit(): void {
    
    this.getProducts()
  }

  onScroll() {
    console.log("scrolled!!");
  }

  public getProducts(){
    console.log("hello am working")
    this.api.get("products/all-products").subscribe(
      res=>{ this.prods= res;
            this.products = this.prods;
            console.log(this.products)
        //  for( let prod of this.prods){
        //   this.products = prod;
        //  }
      },
      err=>{console.log(err)}
    )
  }

  public formData(name:any, category:any, description:any, availability:any, ){
    this.productData.products_name= name
    this.productData.product_category = category
    this.productData.product_description = description
    this.productData.product_availability = availability
    console.log(this.productData.products_name) 

}

onScrollDown(ev: any) {
  console.log("scrolled down!!", ev);

  this.sum += 10;
  // this.appendItems();
  
  this.direction = "scroll down";
}

onScrollUp(ev: any) {
  console.log("scrolled up!", ev);
  this.sum += 10;
  this.prependItems();

  this.direction = "scroll up";
}

appendItems() {
  this.addItems("push");
}

prependItems() {
  this.addItems("unshift");
}

addItems(_method: string) {
  for (let i = 0; i < this.sum; ++i) {
    if( _method === 'push'){
      this.products.push([i].join(""));
    }else if( _method === 'unshift'){
      this.products.unshift([i].join(""));
    }
  }
}

order(){
  this.api.post("orders/create-order", this.orderData).subscribe(
    res=>{console.log(res)},
    err=>console.log()
  )
}





}
