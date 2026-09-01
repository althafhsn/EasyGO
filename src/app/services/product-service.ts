import { HttpClient, HttpErrorResponse, HttpHeaders, HttpParams } from '@angular/common/http';
import { Injectable, signal } from '@angular/core';
import { Observable, catchError, map, of, throwError } from 'rxjs';
import { environment } from '../../environments/environment';
import { ApiProduct, PagedResult, Product, ProductRequest } from '../models/product';
import { AuthService } from './auth-service';

@Injectable({
  providedIn: 'root'
})
export class ProductService {

  private readonly url = `${environment.apiUrl}/products`;

  // The navbar writes here, the product list reads it
  private searchTerm = signal('');

  // One entry per unit added - the cart is still ours, the API has no cart
  private cart = signal<string[]>([]);

  constructor(
    private http: HttpClient,
    private auth: AuthService,
  ) {}

  // Every product endpoint needs the token from the login response
  private get headers(): HttpHeaders {
    return new HttpHeaders({
      Authorization: `Bearer ${this.auth.getToken() ?? ''}`,
    });
  }

  // The API's shape is not our screens' shape, so translate it here
  private toProduct(dto: ApiProduct): Product {
    return {
      id: dto.id,
      name: dto.name,
      description: dto.description ?? '',
      price: dto.price,
      imageUrl: dto.imageUrl ?? '',
      // the API has no stock flag, so everything it sends is treated as available
      inStock: true,
      // every seeded name starts with its brand: "Apple iPhone 11" -> "Apple"
      category: dto.name.split(' ')[0],
    };
  }

  // GET /api/products?page=1&pageSize=50
  getProducts(page: number = 1, pageSize: number = 50, search: string = ''): Observable<PagedResult<Product>> {
    let params = new HttpParams()
      .set('page', page)
      .set('pageSize', pageSize);

    if (search.trim()) {
      params = params.set('search', search.trim());
    }

    return this.http
      .get<PagedResult<ApiProduct>>(this.url, { headers: this.headers, params })
      .pipe(
        map((result) => ({ ...result, items: result.items.map((dto) => this.toProduct(dto)) })),
        catchError((error: HttpErrorResponse) => {
          console.error('Loading products failed:', error.status, error.message);
          return throwError(() => error);
        }),
      );
  }

  // GET /api/products/5
  getProductById(id: number): Observable<Product | undefined> {
    return this.http
      .get<ApiProduct>(`${this.url}/${id}`, { headers: this.headers })
      .pipe(
        map((dto) => this.toProduct(dto)),
        catchError((error: HttpErrorResponse) => {
          console.error('Product', id, 'could not be loaded:', error.status);
          return of(undefined);
        }),
      );
  }

  // POST /api/products - the server creates it and hands back the saved product
  createProduct(product: ProductRequest): Observable<Product> {
    return this.http
      .post<ApiProduct>(this.url, product, { headers: this.headers })
      .pipe(map((dto) => this.toProduct(dto)));
  }

  // PUT /api/products/5 - a full replace, so send every field
  updateProduct(id: number, product: ProductRequest): Observable<Product> {
    return this.http
      .put<ApiProduct>(`${this.url}/${id}`, product, { headers: this.headers })
      .pipe(map((dto) => this.toProduct(dto)));
  }

  // DELETE /api/products/5
  deleteProduct(id: number): Observable<{ message: string }> {
    return this.http.delete<{ message: string }>(`${this.url}/${id}`, { headers: this.headers });
  }

  setSearchTerm(term: string) {
    this.searchTerm.set(term);
  }

  getSearchTerm(): string {
    return this.searchTerm();
  }

  addToCart(productName: string, qty: number = 1) {
    const added = Array(qty).fill(productName);
    this.cart.update((items) => [...items, ...added]);
  }

  getCart(): string[] {
    return this.cart();
  }

  getCartItems(): { name: string; qty: number }[] {
    const counts = new Map<string, number>();

    for (const name of this.cart()) {
      counts.set(name, (counts.get(name) ?? 0) + 1);
    }

    return [...counts].map(([name, qty]) => ({ name, qty }));
  }

  clearCart() {
    this.cart.set([]);
  }
}
