import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { ServerReequestService } from 'src/app/services/server-reequest.service';

@Component({
  selector: 'app-post-detail',
  templateUrl: './post-detail.component.html',
  styleUrls: ['./post-detail.component.css']
})
export class PostDetailComponent implements OnInit {

  constructor(private route: ActivatedRoute, private api: ServerReequestService) { }

  ngOnInit(): void {
    this.loadPost()
  }

  public loadPost(){
    const postId = this.route.snapshot.paramMap.get('id')
    this.api.getById(postId)
  }

}
