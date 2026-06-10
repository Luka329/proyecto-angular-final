import { Component, signal, inject, OnInit } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { CommonModule } from '@angular/common'; // ⬅️ Añadido para dar soporte general
// Aquí importamos nuestro servicio y nuestra interfaz
import { Api, Products } from './services/api';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, CommonModule], // ⬅️ Asegúrate de que incluya CommonModule
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App implements OnInit {
  
  /**
   * Este método se ejecuta cuando se inicia la aplicación
   */
  ngOnInit(): void {
    // Se invoca al evento llamado getProducts al arrancar
    this.getProducts();
  }

  protected readonly title = signal('proyecto1-angular');
  
  // Aquí se agrega el servicio a nuestro componente
  private readonly apiService = inject(Api);  
  
  /**
   * Aquí se crea una variable de tipo Productos en una señal.
   */
  productList = signal<Products[]>([]);

  /**
   * Se define un método llamado getProducts el cual va a nuestra API
   */
  getProducts(): void {
    this.apiService.getProducts().subscribe({
      next: (data) => {
        this.productList.set(data);        
        console.log(data);
      },
      error: (err) => console.error('Error en GET:', err)
    });
  }

  //_____________________________________________________________________
  /**
   * Método para eliminar un producto mediante su ID
   */
  deleteProduct(id: number): void {
    this.apiService.deleteProduct(id).subscribe({
      next: (data) => {
        // Volvemos a cargar la lista para ver el cambio de inmediato
        this.getProducts();
      },
      error: (err) => console.error('Error en DELETE:', err)
    });
  }
}