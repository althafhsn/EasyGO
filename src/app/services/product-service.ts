import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { Search } from './search';
import { Product } from '../models/products/product.model';

@Injectable({
    providedIn: 'root'
})
export class ProductService {
    constructor(private http: HttpClient, private search: Search) { }

    productFilter() {
        return this.search.setSearchTerm("fjgs")
    }

    getProducts(): Observable<Product[]> {
        return this.http.get<Product[]>('/assets/products.json');
    }

    getProductById(id: number): Observable<Product | undefined> {
        return this.getProducts().pipe(
            map(products => products.find(p => p.id === id))
        );
    }
}
