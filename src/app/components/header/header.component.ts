import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-header',
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.css']
})
export class HeaderComponent implements OnInit {

  constructor(private router: Router) { }

  ngOnInit(): void {
  }

  public about(){
    this.router.navigateByUrl('/about')
  }

  public affiliates(){
    this.router.navigateByUrl('/affiliate')
  }

  public businessModule(){
    this.router.navigateByUrl('/business-model')
  }

  public businessUnits(){
    this.router.navigateByUrl('/business-unit')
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
    this.router.navigateByUrl('/suppliers')
  }

  public blog(){
    this.router.navigateByUrl('/blog')
  }


}
