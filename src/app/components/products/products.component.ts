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
  employess:{ name: string, department: string }[]=[]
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

    orderData:any = {
      "customer_name": "",
      "customer_email": "",
      "customer_phone": "",
      "product_name": "",
      "product_quantity": "",
      "product_price": "0000",
      "order_status": "Pending"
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
            console.log(this.products);
            this.filter
      },
      err=>{console.log(err)}
    )
  }

  public filter(){
    this.employess = [
      { name: 'Alice', department: 'accounting' },
      { name: 'Bob', department: 'human resources' },
      { name: 'Carl', department: 'accounting' },
    ];

    const result = this.employess.find((obj) => {
      return obj.name === 'Bob';
    });

    console.log(result)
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

order(name:any){
  this.orderData.product_name = name
  this.api.post("orders/create-order", this.orderData).subscribe(
    res=>{console.log(res)},
    err=>console.log()
  )
  alert("Order successful")
  location.reload()
  console.log(this.orderData)
}


clearOrderData(){
  this.orderData.customer_name = "";
  this.orderData.customer_email = "";
  this.orderData.customer_phone = "";
  this.orderData.product_name = "";
  this.orderData.product_quantity = "",
  this.orderData.product_price = ""
}




}
