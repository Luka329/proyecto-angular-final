import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';

// Interfaces para que Angular sepa qué datos llegan
export interface Products { id?: number; nombre: string; precio: number; }
export interface Usuarios { 
  id?: number; 
  nombre: string; 
  apellido_paterno: string; 
  apellido_materno: string; 
  telefono: string; 
  correo: string; 
  edad: number; 
}

@Injectable({ providedIn: 'root' })
export class Api {
  private http = inject(HttpClient);
  
  // URLs base separadas para que cada una vaya a su puerto
  private urlProductos = 'http://localhost:3000/productos';
  private urlUsuarios = 'http://localhost:3001/usuarios';

  // --- MÉTODOS DE PRODUCTOS ---
  getProducts() { return this.http.get<Products[]>(this.urlProductos); }
  createProduct(prod: Products) { return this.http.post(this.urlProductos, prod); }
  deleteProduct(id: number) { return this.http.delete(`${this.urlProductos}/${id}`); }

  // --- MÉTODOS DE USUARIOS ---
  getUsuarios() { return this.http.get<Usuarios[]>(this.urlUsuarios); }
  createUsuario(user: Usuarios) { return this.http.post(this.urlUsuarios, user); }
  // Asegúrate de tener el método deleteUsuario tal cual:
  deleteUsuario(id: number) {
  return this.http.delete(`http://localhost:3001/usuarios/${id}`);
}
}