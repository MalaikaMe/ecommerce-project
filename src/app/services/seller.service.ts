import { EventEmitter, Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';
import { BehaviorSubject} from 'rxjs';
import { Login, Signup } from '../data-type';
import { Product } from '../data-type';

@Injectable({
  providedIn: 'root'
})
export class SellerService {
  IsSellerLoggedIn = new BehaviorSubject<boolean>(false);
  IsLogInError= new EventEmitter<boolean>();
  constructor(private http: HttpClient, private router: Router) { }

  sellersignup(object: Signup) {
    this.http.post('http://localhost:3000/sellers'
       ,object,
      { observe: 'response' })
    .subscribe((result: any) => {
      console.log(result);
      localStorage.setItem('seller', 
        JSON.stringify(result.body));
      this.IsSellerLoggedIn.next(true);
      if (result) {
        this.router.navigate(['/seller-home']);
      }
    });
  }
  reloadSeller() {
  const sellerData = localStorage.getItem('seller');

  if (sellerData) {
    this.IsSellerLoggedIn.next(true);
  } else {
    this.IsSellerLoggedIn.next(false);
  }
}
  sellerLogin(data: Login) {

  console.log('LOGIN DATA:', data);

  this.http.get(
    `http://localhost:3000/sellers?email=${data.email}`
  )
  .subscribe((result: any) => {

    console.log('LOGIN API RESULT:', result);

    if (result && result.length > 0 
      && result[0].password === data.password) {

      localStorage.setItem('seller', 
        JSON.stringify(result[0]));

      this.IsSellerLoggedIn.next(true);

      this.router.navigate(['/seller-home']);

    } else {

      this.IsLogInError.emit(true);
 
    }

  });

}
}