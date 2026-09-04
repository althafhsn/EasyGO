import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { Search } from './search';
import { Product } from '../models/products/product.model';
import { PagedResult } from '../models/products/paged-result.model';
import { environment } from '../../environments/environment';

@Injectable({
    providedIn: 'root'
})
export class ProductService {
    constructor(
        private http: HttpClient, 
        private search: Search
    ) { }

    // productFilter() {
    //     return this.search.setSearchTerm("")
    // }

    getProducts(): Observable<any> {
        return this.http.get<any>('https://unicomtic.runasp.net/api/products'
        ).pipe(
            map((result) => result.items)
        );
    }

    getProductById(id: number): Observable<Product> {
        return this.http.get<Product>(`${environment.apiUrl}/products/${id}`
        );
    }

    addProduct(product: Omit<Product, 'id'>): Observable<Product> {
        return this.http.post<Product>(`${environment.apiUrl}/products`, product);
    }

    updateProduct(id: number, product: Omit<Product, 'id'>): Observable<Product> {
        return this.http.put<Product>(`${environment.apiUrl}/products/${id}`, product);
    }

    patchProduct(id: number, changes: Partial<Omit<Product, 'id'>>): Observable<Product> {
        return this.http.patch<Product>(`${environment.apiUrl}/products/${id}`, changes);
    }

     deleteProductById(id: number): Observable<Product> {
        return this.http.delete<Product>(`${environment.apiUrl}/products/${id}`
        );
    }
}
