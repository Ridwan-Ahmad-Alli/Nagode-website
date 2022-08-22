import { Component } from '@angular/core';
import { ServerReequestService } from './services/server-reequest.service';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {
  title = 'nagode-website';

  constructor(private api: ServerReequestService) {  }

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


}


