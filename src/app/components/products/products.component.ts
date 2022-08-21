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
  cartProducts:any;
  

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
    quantity:any;
    measureUnit:any;
    productData = {
      "product_id": "",
      "products_name": "",
      "product_price": "",
      "product_category": "",
      "product_description": "",
      "product_availability": "",
      "featured": "",
      "quantity": "",
      "measure": ""
    }

    orderData:any = {
      "customer_firstName": "",
      "customer_lastName": "",
      "customer_email": "",
      "customer_address": "",
      "customer_phone": "",
      "product": "",
      "quantity": "",
      "measure": "",
    }


  constructor(private api: ServerReequestService) {  }

  ngOnInit(): void {
    
    this.getProducts()
    this.getCartProducts()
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



order(){
  for(let product of this.cartProducts){
    this.orderData.product = product.product_id
    this.orderData.quantity = product.quantity
    this.orderData.measure = product.measure
    console.log(this.orderData)
    this.api.post("orders/create-order", this.orderData).subscribe(
      res=>{console.log(res)},
      err=>console.log()
    )
    
  }
  alert("Order successful")
    localStorage.removeItem("nagodeCart")
    location.reload()
  
}

  viewProduct(row:any){
    this.productData.products_name = row.products_name;
    this.productData.product_category = row.product_category;
    this.productData.product_description = row.product_description;
    this.productData.product_availability = row.product_availability;
    this.productData.product_price = row.product_price;
    this.productData.product_id = row.product_id;
    this.productData.featured = row.featured;
  }


  clearOrderData(){
    this.orderData.customer_name = "";
    this.orderData.customer_email = "";
    this.orderData.customer_phone = "";
    this.orderData.product_name = "";
    this.orderData.product_quantity = "",
    this.orderData.product_price = ""
  }

  church = {"me": "you", "we": "us"}

  addToCart(){
    this.productData.quantity = this.quantity
    this.productData.measure = this.measureUnit
    var prod = JSON.parse(localStorage.getItem("nagodeCart") as string)
    console.log(this.productData)

  if(prod == null){
      var product:any=[]
      localStorage.setItem("nagodeCart", JSON.stringify(product))
      

      var cartItem1 = JSON.parse(localStorage.getItem("nagodeCart") as string)
      cartItem1.push(this.productData)
      

      localStorage.setItem("nagodeCart", JSON.stringify(cartItem1))
      var finalData = JSON.parse(localStorage.getItem("nagodeCart") as string)
      console.log(finalData)
      alert("product added to cart")
  }else{
      

      var cartItem3 = JSON.parse(localStorage.getItem("nagodeCart") as string)
      cartItem3.push(this.productData)

      localStorage.setItem("nagodeCart", JSON.stringify(cartItem3))
      finalData = JSON.parse(localStorage.getItem("nagodeCart") as string)
      console.log(finalData)
      alert("product added to cart")
  }

}

getCartProducts(){
  var cartItems = JSON.parse(localStorage.getItem("nagodeCart") as string)
  this.cartProducts = cartItems
  console.log(this.cartProducts)
}

reloadPage(){
  location.reload()
}


}





