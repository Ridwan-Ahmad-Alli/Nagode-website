import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { BlogRoutingModule } from './blog-routing.module';
import { BlogComponent } from './blog/blog.component';
import { BlogDetailComponent } from './blog-detail/blog-detail.component';
import { ShearedModule } from "../sheared/sheared.module";
import { PostDetailComponent } from './post-detail/post-detail.component';


@NgModule({
    declarations: [
        BlogComponent,
        BlogDetailComponent,
        PostDetailComponent
    ],
    imports: [
        CommonModule,
        BlogRoutingModule,
        ShearedModule
    ]
})
export class BlogModule { }
