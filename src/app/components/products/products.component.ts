import { Component, OnInit } from '@angular/core';
import { ServerReequestService } from 'src/app/services/server-reequest.service';

@Component({
  selector: 'app-products',
  templateUrl: './products.component.html',
  styleUrls: ['./products.component.css']
})
export class ProductsComponent implements OnInit {

  products:any;
  prods:any;
  start = 0;
  end = 10;
  

  cat1 = "Adhesive" 
  cat2 = "Bevarages"
  cat3 ="Construction"
  cat4 ="Cosmetics"
  cat5 ="Detergent"
  cat6 ="Ethanol"
  cat7 ="Industrial Gas"
  cat8 ="Industrial Solvent"
  cat9 ="Food"
  cat10 ="Glass"
  cat11 ="Ink"
  cat12 ="Leather"
  cat13 ="Lubricant"
  cat14 ="Mining"
  cat15 ="Oil Field"
  cat16 ="Paints"
  cat17 ="Pharma"
  cat18 ="Plastic"
  cat19 ="Pu"
  cat20 ="Rigid"
  cat21 ="Textile"
  cat22 ="Water Treatment"

  direction = "";
    filterData: any;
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


  constructor(private api: ServerReequestService) {  }

  ngOnInit(): void {
    
    this.getProducts()
  }

  public getProducts(){
    console.log("hello am working")
    this.api.get("products/all-products").subscribe(
      res=>{ this.prods= res;
            this.products = this.prods.slice(this.start, this.end);
            console.log(this.products);
      },
      err=>{console.log(err)}
    )
  }



  public filter(data:any){
    this.filterData = data;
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
