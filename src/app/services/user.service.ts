import { EventEmitter, Injectable, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Signup,Login } from '../data-type';
import { Router } from '@angular/router';
import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class UserService {
IsUserLoggedIn=new BehaviorSubject<boolean>(false);
IsLogInError=new EventEmitter<boolean>();
  constructor(private http:HttpClient,private router:Router) {}
    Usersignup(User:Signup){
      console.warn(User)
      this.http.post('http://localhost:3000/user',
        User,{observe:'response'}).subscribe((result)=>{
          console.warn(result)
          localStorage.setItem('user',JSON.stringify
            (result.body))
            if(result){
              this.router.navigate(['/'])
            }
        
      });
    }
 UserReload(){
  if(localStorage.getItem('user')) {
    this.router.navigate(['/']);
  }
}

   userLogin(data: Login) {

  console.log('LOGIN DATA:', data);
  

  this.http.get(
    `http://localhost:3000/user?email=${data.email}`
  )
  .subscribe((result: any) => {

    console.log('LOGIN API RESULT:', result);
    

    console.log('EMAIL MATCH:', result[0]?.email === data.email);
    console.log('PASSWORD MATCH:', result[0]?.password === data.password);
    
    if (result && result.length > 0 
      && result.some((user: any) => user.password === data.password))
       {

      localStorage.setItem('user', 
        JSON.stringify(result[0]));
       this.IsLogInError.emit(false);
      this.router.navigate(['/']);

    } else {
     
      this.IsLogInError.emit(true);
 
    }

  });

}
}