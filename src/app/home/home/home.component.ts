import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css']
})
export class HomeComponent implements OnInit {

  dots:boolean=false;
  constructor(public router: Router, public activatedroute: ActivatedRoute) { }

  ngOnInit(): void {
    let currentRoute = this.router.url
    let url = this.activatedroute.snapshot.paramMap
    console.log(currentRoute)
  }

  viewFullDetails(){
    this.dots = !this.dots;
  }

  route(page:string){

    if(page=='social')
    {
      this.router.navigateByUrl('who-we-are/cooperate-social-responsibilities')
    }
    if(page=='award'){
      this.router.navigateByUrl('who-we-are/recognition-awards')
    }
    if(page=='certificate'){
      this.router.navigateByUrl('who-we-are/certificates')
    }
    if(page=='contact'){
      this.router.navigateByUrl('contact')
    }
    if(page=='about'){
      this.router.navigateByUrl('who-we-are/overview')
    }
    if(page=='product'){
      this.router.navigateByUrl('products')
    }
    
  }

  

}
