import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

// 4.- Interfaz de los productos
export interface Products {
  id: number;
  nombre: string;
  precio: number;
}

@Injectable({
  providedIn: 'root',
})
export class Api {
  // Cliente http para realizar las consultas (GET, POST, PUT, PATCH y DELETE)
  private http = inject(HttpClient);
  
  // URL de tu API
  private apiUrl = 'https://myapi.tesvg.com.mx/productos';

  /**
   * MÉTODO GET: Obtener datos
   * Retorna un Observable con un arreglo de elementos de tipo Productos.
   **/
  getProducts(): Observable<Products[]> {
    return this.http.get<Products[]>(this.apiUrl);
  }

  //______________________________________________________________________________________
  /**
   * MÉTODO POST: Crear un nuevo producto
   * Envía un objeto en el cuerpo (body) de la petición.
   **/
  createProduct(product: Products): Observable<Products> {
    return this.http.post<Products>(this.apiUrl, product);
  }

  //______________________________________________________________________________________
  /**
   * MÉTODO PUT: Reemplazar un recurso existente por completo
   * Requiere el ID del elemento en la URL y el objeto completo modificado.
   */
  updateProductComplete(id: number, producto: Products): Observable<Products> {
    return this.http.put<Products>(`${this.apiUrl}/${id}`, producto);
  }

  //______________________________________________________________________________________
  /**
   * MÉTODO PATCH: Actualizar parcialmente un recurso
   * Solo envía los campos específicos que deseas modificar.
   */
  updatePproductPartial(id: number, cambios: Partial<Products>): Observable<Products> {
    return this.http.patch<Products>(`${this.apiUrl}/${id}`, cambios);
  }

  //______________________________________________________________________________________
  /**
   * MÉTODO DELETE: Eliminar un recurso
   */
  deleteProduct(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }
}