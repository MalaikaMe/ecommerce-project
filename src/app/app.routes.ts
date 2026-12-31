import { Routes } from '@angular/router';
import { HomeComponent } from './home/home.component'; 
import{SellerAuthComponent} from './seller-auth/seller-auth.component';
import { SellerHomeComponent } from './seller-home/seller-home.component';
import { authGuard } from './auth.guard';
import { SellerUpdateProductComponent } from './seller-update-product/seller-update-product.component';
import { SellerAddProductComponent } from './seller-add-product/seller-add-product.component';
import { SearchComponent } from './search/search.component';
import { ProductDetailComponent } from './product-detail/product-detail.component';
import { UserAuthComponent } from './user-auth/user-auth.component';
import { CartPageComponent } from './cart-page/cart-page.component';
import { CheckoutComponent } from './checkout/checkout.component';
export const routes: Routes = [
  { path: '', component: HomeComponent },
  { path: 'seller-auth', component: SellerAuthComponent },
  { path: 'seller-home', component: SellerHomeComponent ,canActivate:[authGuard] },
  { path: 'update-product/:id', component: SellerUpdateProductComponent, canActivate:[authGuard] }, 
  {path: 'seller-add-product', component: SellerAddProductComponent, canActivate:[authGuard] },
  { path: 'search/:query', component: SearchComponent },
  {path:'product-detail/:id',component:ProductDetailComponent},
  {path:'user-auth',component:UserAuthComponent},
  {path:'cart-page',component:CartPageComponent},
  {path:'checkout',component:CheckoutComponent}
  
];
