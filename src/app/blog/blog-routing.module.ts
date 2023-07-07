import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { BlogComponent } from './blog/blog.component';
import { BlogDetailComponent } from './blog-detail/blog-detail.component';
import { PostDetailComponent } from './post-detail/post-detail.component';

const routes: Routes = [
  {path:'blog', component: BlogComponent},
  {path:'blog-detail', component: BlogDetailComponent},
  {path: 'post-detail/:id', component: PostDetailComponent}
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class BlogRoutingModule { }
