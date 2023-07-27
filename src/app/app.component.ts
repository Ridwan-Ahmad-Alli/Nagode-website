import { Component } from '@angular/core';
import { ServerReequestService } from './services/server-reequest.service';
import { ActivatedRoute, Router } from '@angular/router';
import {MatSnackBar} from '@angular/material/snack-bar';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {
  title = 'nagode-website';
  page:any = true
  style:any = "show"

  constructor(private api: ServerReequestService, public router: Router, private _snackBar: MatSnackBar ) {  }

  ngOnInit(){
    this.page=false
    this.getCurrentRoute()
    this.getCartProducts()
  }

  getCurrentRoute(){
    let currentRoute = this.router.url
    this.page = currentRoute;

    console.log(this.page)
  }

  contactData = {
    "contact_name": "",
    "contact_email": "",
    "contact_phone": "",
    "contact_message": "",
    "status": "pending"
  }

  clearContactData(){
    this.contactData.contact_name = "";
    this.contactData.contact_email = "";
    this.contactData.contact_phone = "";
    this.contactData.contact_message = "";
  }

  public contact(){
    console.log(this.contactData)
    this.api.post("contact/create-message", this.contactData).subscribe(
      res=>{console.log(res)},
      err=>console.log(err)
    )
    
    alert("qoute successful")
    this.clearContactData()
    location.reload()
  }





  // header logic

  cartProducts:any;
  overviewLink: any = "active";
  afriglobalLink: any;
  businessApproachLink: any;
  certificatesLink: any;
  responsibiliesLink: any;
  footprintLink: any;
  recognitionLink: any;
  vision: any;
  qualiityLink: any;

  // contactData = {
  //   "contact_name": "",
  //   "contact_email": "",
  //   "contact_phone": "",
  //   "message": ""
  // }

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



  public about(){
    this.router.navigateByUrl('/who-we-are/overview')
    this.page=false;
    this.style='hide'
  }
  public overview(){
    this.overviewLink= "active"
    this.afriglobalLink= "non-active"
    this.businessApproachLink= "non-active"
    this.certificatesLink="non-active"
    this.responsibiliesLink="non-active"
    this.footprintLink="non-active"
    this.recognitionLink="non-active"
    this.vision="non-active"
    this.qualiityLink="non-active"
    this.router.navigateByUrl('/who-we-are/overview')
    this.style='hide'
  }

  public afriglobal(){
    this.overviewLink= "non-active"
    this.afriglobalLink= "active"
    this.businessApproachLink= "non-active"
    this.certificatesLink="non-active"
    this.responsibiliesLink="non-active"
    this.footprintLink="non-active"
    this.recognitionLink="non-active"
    this.vision="non-active"
    this.qualiityLink="non-active"
    this.router.navigateByUrl('/who-we-are/afriglobal-group')
    this.style='hide'
  }

  businessApproach(){
    this.overviewLink= "non-active"
    this.afriglobalLink= "non-active"
    this.businessApproachLink= "active"
    this.certificatesLink="non-active"
    this.responsibiliesLink="non-active"
    this.footprintLink="non-active"
    this.recognitionLink="non-active"
    this.vision="non-active"
    this.qualiityLink="non-active"
    this.router.navigateByUrl('/who-we-are/business-approach')
    this.style='hide'
  }
  certificates(){
    this.overviewLink= "non-active"
    this.afriglobalLink= "non-active"
    this.businessApproachLink= "non-active"
    this.certificatesLink="active"
    this.responsibiliesLink="non-active"
    this.footprintLink="non-active"
    this.recognitionLink="non-active"
    this.vision="non-active"
    this.qualiityLink="non-active"
    this.router.navigateByUrl('/who-we-are/certificates')
    this.style='hide'
  }

  responsibilities(){
    this.overviewLink= "non-active"
    this.afriglobalLink= "non-active"
    this.businessApproachLink= "non-active"
    this.certificatesLink="non-active"
    this.responsibiliesLink="active"
    this.footprintLink="non-active"
    this.recognitionLink="non-active"
    this.vision="non-active"
    this.qualiityLink="non-active"
    this.router.navigateByUrl('/who-we-are/cooperate-social-responsibilities')
    this.style='hide'
  }

  nationalFootprint(){
    this.overviewLink= "non-active"
    this.afriglobalLink= "non-active"
    this.businessApproachLink= "non-active"
    this.certificatesLink="non-active"
    this.responsibiliesLink="non-active"
    this.footprintLink="active"
    this.recognitionLink="non-active"
    this.vision="non-active"
    this.qualiityLink="non-active"
    this.router.navigateByUrl('/who-we-are/national-footprint')
    this.style='hide'
  }

  recognitionAwards(){
    this.overviewLink= "non-active"
    this.afriglobalLink= "non-active"
    this.businessApproachLink= "non-active"
    this.certificatesLink="non-active"
    this.responsibiliesLink="non-active"
    this.footprintLink="non-active"
    this.recognitionLink="active"
    this.vision="non-active"
    this.qualiityLink="non-active"
    this.router.navigateByUrl('/who-we-are/recognition-awards')
    this.style='hide'
  }
  visionValues(){
    this.overviewLink= "non-active"
    this.afriglobalLink= "non-active"
    this.businessApproachLink= "non-active"
    this.certificatesLink="non-active"
    this.responsibiliesLink="non-active"
    this.footprintLink="non-active"
    this.recognitionLink="non-active"
    this.vision="active"
    this.qualiityLink="non-active"
    this.router.navigateByUrl('/who-we-are/vision-values')
    this.style='hide'
  }

  qualityAssurance(){
    this.overviewLink= "non-active"
    this.afriglobalLink= "non-active"
    this.businessApproachLink= "non-active"
    this.certificatesLink="non-active"
    this.responsibiliesLink="non-active"
    this.footprintLink="non-active"
    this.recognitionLink="non-active"
    this.vision="non-active"
    this.qualiityLink="active"
    this.router.navigateByUrl('/who-we-are/quality-assurance')
    this.style='hide'
  }


  public home(){
    this.router.navigateByUrl('/home')
    this.page = false;
    this.style='show'
  }

  public affiliates(){
    this.router.navigateByUrl('/affiliates')
    this.style='hide'
  }

  public businessModel(){
    this.router.navigateByUrl('/business-model')
    this.style='hide'
  }

  public businessUnits(){
    this.router.navigateByUrl('/business-units')
    this.style='hide'
  }

  public careers(){
    this.router.navigateByUrl('/careers')
    this.style='hide'
  }

  public contacts(){
    this.router.navigateByUrl('/contact')
    this.style='hide'
  }

  public products(){
    this.router.navigateByUrl('/products')
    this.style='hide'
  }

  public suppliers(){
    this.router.navigateByUrl('/supliers')
    this.style='hide'
  }

  public blog(){
    this.router.navigateByUrl('/blog')
    this.style='hide'
  }

  public twiter(url: string){
    window.open(url, "_blank");
}

getCartProducts(){
  var cartItems = JSON.parse(localStorage.getItem("nagodeCart") as string)
  this.cartProducts = cartItems
  console.log(this.cartProducts)
}

openSnackBar() {
  this._snackBar.open('Order successfull!!!', 'dismiss', {
    horizontalPosition: 'start',
    verticalPosition: 'bottom',
    duration: 3000
  });
}

order(){
  for(let product of this.cartProducts){
    this.orderData.product = product.product_id
    this.orderData.quantity = product.quantity
    this.orderData.measure = product.measure
    console.log(this.orderData)
    this.api.post("orders/create-order", this.orderData).subscribe(
      res=>{console.log(res)
          
      },
      err=>console.log()
    )
    
  }
    this.openSnackBar()
    localStorage.removeItem("nagodeCart")
    this.getCartProducts()
  
}



  


}


