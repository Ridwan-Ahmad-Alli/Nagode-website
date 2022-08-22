import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { ServerReequestService } from 'src/app/services/server-reequest.service';

@Component({
  selector: 'app-header',
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.css']
})
export class HeaderComponent implements OnInit {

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

  contactData = {
    "contact_name": "",
    "contact_email": "",
    "contact_phone": "",
    "message": ""
  }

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

  constructor(private router: Router, private api: ServerReequestService) { }

  ngOnInit(): void {
    this.getCartProducts()
  }

  public about(){
    this.router.navigateByUrl('/who-we-are/overview')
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
  }


  public home(){
    this.router.navigateByUrl('/home')
  }

  public affiliates(){
    this.router.navigateByUrl('/affiliates')
  }

  public businessModel(){
    this.router.navigateByUrl('/business-model')
  }

  public businessUnits(){
    this.router.navigateByUrl('/business-units')
  }

  public careers(){
    this.router.navigateByUrl('/careers')
  }

  public contacts(){
    this.router.navigateByUrl('/contact')
  }

  public products(){
    this.router.navigateByUrl('/products')
  }

  public suppliers(){
    this.router.navigateByUrl('/supliers')
  }

  public blog(){
    this.router.navigateByUrl('/blog')
  }

  public twiter(url: string){
    window.open(url, "_blank");
}

getCartProducts(){
  var cartItems = JSON.parse(localStorage.getItem("nagodeCart") as string)
  this.cartProducts = cartItems
  console.log(this.cartProducts)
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

 

}
