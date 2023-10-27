import { Component, OnInit } from '@angular/core';
import { ServerReequestService } from 'src/app/services/server-reequest.service';
import { faChevronRight } from '@fortawesome/free-solid-svg-icons';
import { faChevronLeft } from '@fortawesome/free-solid-svg-icons';
import {MatSnackBar} from '@angular/material/snack-bar';
import { ThisReceiver } from '@angular/compiler';
import {map, startWith} from 'rxjs/operators';
import {Observable} from 'rxjs';
import { FormControl } from '@angular/forms';
import { FormsModule } from '@angular/forms';
import { __values } from 'tslib';


@Component({
  selector: 'app-products',
  templateUrl: './products.component.html',
  styleUrls: ['./products.component.css']
})
export class ProductsComponent implements OnInit {

  faChevronRight = faChevronRight;
  faChevronLeft = faChevronLeft;
  subCat: boolean = false;
  segment:boolean=true;
  products:any;
  all_products:any;
  prods:any;
  start = 0;
  empty = [];
  spinner:boolean=true;
 

  cartProducts:any;
  search_item:any;
  


  cat1 = "OILFIELD & LUBE CHEMICALS" 
  cat2 = "PAINT CHEMICALS"
  cat3 ="ETHANOL"
  cat4 ="FOOD CHEMICALS"
  cat5 = "Trade"
  cat6 = "CONSTRUCTION CHEMICALS"
  cat7 = "COSMETICS CHEMICALS"
  cat8 ="PU CHEMICALS"
  cat9 ="RIGID FOAM CHEMICALS"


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
      "image_name": "",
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

    categories = ['Adhesives', 'Agrochemicals', 'Animal Feed', 'Bakery', 'Beverages', 
                  'ceramics', 'Confectionary', 'Construction', 'Corrugated Boxes', 
                  'Dairy', 'Detergent', 'Disinfectants', 'Edible Oil Refining', 
                  'Fisheries', 'fisheries', 'Flexible Foam', 'Flexible Packaging', 
                  'Flour Mills', 'Flour', 'Mills', 'Food', 'Footwear', 'glass', 'Glass',
                   'Greases', 'Hair Care', 'Home Care', 'Ice Cream', 'Industrial Chemicals',
                    'Industrial Gas', 'Industrial Solvents', 'Solvents', 'Ink', 'Leather', 
                    'Lubricants', 'Metal', 'Mining', 'Oilfield', 'Paint Intermediates', 
                    'Paints', 'Paper', 'Pharma', 'Pharma api', 'Polymers', 'Rigid Foam', 
                    'Seasoning', 'Skin Care', 'Soap', 'Sugar']


  constructor(private api: ServerReequestService, private _snackBar: MatSnackBar) {  }

  myControl = new FormControl('');
  options: string[] = [];
  filteredOptions!: Observable<string[]>;

  private _filter(value: string): string[] {
    const filterValue = value.toLowerCase();

    return this.options.filter(option => option.toLowerCase().includes(filterValue));
  }

  ngOnInit(): void {
    
    // this.getallProducts()
    this.getCartProducts()
    this.getProducts()
    this.getallProducts()
    

    console.log(this.myControl)

    this.filteredOptions = this.myControl.valueChanges.pipe(
      startWith(''),
      map(value => this._filter(value || '')),
    );
    
  }

  keyDownFunction(event:any) {
    console.log("click working")
    if (event.keyCode === 13) {
      this.search()
      // rest of your code
    }
  }


  toggleSegment(){
    this.segment = !this.segment
  }

  // this code display subcategory in the category list
  isSubcategory(){
    this.subCat = !this.subCat
  }

  // this code get the product in 20s from the server
  public getProducts(){
    let range = {"start": this.start, "end": 20}
    this.api.post("products/paginated-products", range).subscribe(
      res=>{ this.prods= res;
            this.products = this.prods;
            console.log(this.products);
            this.start = this.start + 20;
            console.log(this.start)
      },
      err=>{console.log(err)}
    )
    }

    
    public populateSuggestions(data:any){
      for (const product of data) {
        console.log("pushing to options")
        let name = product.products_name;
        this.options.push(name)
        
      }
    }
    

  public getallProducts(){
    let range = {"start": this.start, "end": 20}
    this.api.get("products/all-products").subscribe(
      res=>{ this.prods= res;
            this.all_products = this.prods;
            console.log(this.all_products);
            this.populateSuggestions(this.all_products)
      },
      err=>{console.log(err)}
    )

    
    
  }


// this code gets the next 20 product
  public getNextProducts(num:number){
    let range = {"start": this.start, "end": this.start + num}
    this.api.post("products/paginated-products", range).subscribe(
      res=>{ this.prods= res;
            this.products = this.prods;
            console.log(this.products);
            this.start = this.start + num;
            console.log(this.start)
      },
      err=>{console.log(err)}
    )


  }


// this code get the previous 20 products
  public getPreviousProducts(num:number){
    let range = {"start": this.start - num, "end": this.start }
    this.api.post("products/paginated-products", range).subscribe(
      res=>{ this.prods= res;
            this.products = this.prods;
            console.log(this.products);
            this.start = this.start - num;
            console.log(this.start)
      },
      err=>{console.log(err)}
    )
  }


  // this code filter through all categories
  public filter(cat:any){
    this.spinner=true;
    let category = {"category": cat}
    this.api.post("products/product-filter", category).subscribe(
      res=>{ this.prods= res;
            this.products = this.prods;
            console.log(this.products);
            console.log(this.products.length)
            this.spinner=false;
      },
      err=>{console.log(err)}
    )
    
  }

  // this code search through all products
  public search(){
    this.spinner=true;
    console.log(this.myControl.value)

    this.search_item = {"search_term": this.myControl.value}
    this.api.post("products/product-search", this.search_item).subscribe(
      res=>{ this.prods= res;
            this.products = this.prods;
            console.log(this.products);
            console.log(this.products.length)
            this.spinner=false;
      },
      err=>{console.log(err)}
    )
    
  }


  openSnackBar(message:string) {
    this._snackBar.open(message, 'dismiss', {
      horizontalPosition: 'start',
      verticalPosition: 'bottom',
      duration: 3000
    });
  }


  


// this code manages the orders
order(){
  for(let product of this.cartProducts){
    this.orderData.product = product.product_id
    this.orderData.quantity = product.quantity
    this.orderData.measure = product.measure
    console.log(this.orderData)
    this.api.post("orders/create-order", this.orderData).subscribe(
      res=>{console.log(res);
          this.openSnackBar('Order successfull!!')
      },
      err=>console.log()
    )
    
  }
  // alert("Order successful")
  //   localStorage.removeItem("nagodeCart")
  //   location.reload()
  
}

// this code gives the view product data
  viewProduct(row:any){
    this.productData.products_name = row.products_name;
    this.productData.product_category = row.product_category;
    this.productData.product_description = row.product_description;
    this.productData.product_availability = row.product_availability;
    this.productData.product_price = row.product_price;
    this.productData.product_id = row.product_id;
    this.productData.image_name = row.image_name;
    this.productData.featured = row.featured;
  }


  // this code empty the order saved on the local storage once the places his order
  clearOrderData(){
    this.orderData.customer_name = "";
    this.orderData.customer_email = "";
    this.orderData.customer_phone = "";
    this.orderData.product_name = "";
    this.orderData.product_quantity = "",
    this.orderData.product_price = ""
  }

  church = {"me": "you", "we": "us"}


  // this code add products to cart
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
      // alert("product added to cart")
      this.openSnackBar('added to cart!!')
      this.getCartProducts()
  }else{
      

      var cartItem3 = JSON.parse(localStorage.getItem("nagodeCart") as string)
      cartItem3.push(this.productData)

      localStorage.setItem("nagodeCart", JSON.stringify(cartItem3))
      finalData = JSON.parse(localStorage.getItem("nagodeCart") as string)
      console.log(finalData)
      // alert("product added to cart")
      this.openSnackBar('added to cart!!')
      this.reloadPage()
      
  }

}

// this code get products from cart to display to user
getCartProducts(){
  var cartItems = JSON.parse(localStorage.getItem("nagodeCart") as string)
  this.cartProducts = cartItems
  console.log(this.cartProducts)
}



reloadPage(){
  location.reload()
}


}





