import { Injectable } from '@angular/core';
import {HttpClient, HttpClientModule} from '@angular/common/http'

@Injectable({
  providedIn: 'root'
})
export class ServerReequestService {

  // baseUrl = "https://api.nagode.com/mypythonapp/"
  baseUrl = "https://nagode-backend.onrender.com/"
  // baseUrl = "http://127.0.0.1:5000/"
  constructor(private http: HttpClient) { }

  public get(url:any){
    return this.http.get(this.baseUrl + url)
  }

  public post(url:any, data:any){
    return this.http.post(this.baseUrl + url, data)
  }

  public getById(id:any){
    return this.http.get(this.baseUrl+ "/post-detail/" + id)
  }
}
