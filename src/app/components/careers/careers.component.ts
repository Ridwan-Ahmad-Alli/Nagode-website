import { Component, OnInit } from '@angular/core';
import { ServerReequestService } from 'src/app/services/server-reequest.service';

@Component({
  selector: 'app-careers',
  templateUrl: './careers.component.html',
  styleUrls: ['./careers.component.css']
})
export class CareersComponent implements OnInit {

  careers:any;
  show: any;
  constructor(public api: ServerReequestService) { }

  ngOnInit(): void {
    this.getCareer()
  }

  getCareer(){
    this.api.get("career/all-career").subscribe(
      res=>{this.careers = res; 
        console.log(this.careers),
        this.show = this.careers.length;
        console.log(this.show)
      },
      err=> console.log(err)
    )
  }




}
