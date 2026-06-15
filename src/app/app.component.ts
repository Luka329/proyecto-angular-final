import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Api, Products, Usuarios } from './services/api';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div style="text-align: center; font-family: sans-serif; padding: 20px;">
      <h1>Mi Sistema de Gestión</h1>
      
      <nav style="margin-bottom: 30px;">
        <button (click)="vista = 'productos'" [style.background]="vista === 'productos' ? '#1071e5' : '#ccc'" style="padding: 10px 20px; border: none; cursor: pointer; color: white;">Productos</button>
        <button (click)="vista = 'usuarios'" [style.background]="vista === 'usuarios' ? '#1071e5' : '#ccc'" style="padding: 10px 20px; border: none; cursor: pointer; color: white; margin-left: 10px;">Usuarios</button>
      </nav>

      <div *ngIf="vista === 'productos'">
        <h2>Gestión de Productos</h2>
        <div style="background: #f4f4f4; padding: 20px; border-radius: 8px; max-width: 400px; margin: 20px auto; border: 1px solid #ddd;">
          <h3>Agregar Nuevo Producto</h3>
          <input [(ngModel)]="nuevoNombre" placeholder="Nombre" style="padding: 8px; width: 80%; margin-bottom: 10px;">
          <input type="number" [(ngModel)]="nuevoPrecio" placeholder="Precio" style="padding: 8px; width: 80%; margin-bottom: 15px;">
          <button (click)="agregarProducto()" [disabled]="!nuevoNombre" style="background: #28a745; color: white; border: none; padding: 10px 20px; cursor: pointer;">Guardar</button>
          <br><br>
          <button (click)="mostrarProductos = !mostrarProductos" style="padding: 5px 10px;">
            {{ mostrarProductos ? 'Ocultar Productos' : 'Mostrar Productos' }}
          </button>
        </div>

        <div *ngIf="mostrarProductos" style="display: flex; flex-wrap: wrap; justify-content: center; gap: 20px;">
          <div *ngFor="let prod of listaProductos" style="border: 1px solid #1071e5; padding: 15px; width: 200px; border-radius: 5px;">
            <h3>{{ prod.nombre }}</h3>
            <p>\${{ prod.precio }}</p>
            <button (click)="eliminarProducto(prod.id)" style="padding: 5px 10px; cursor: pointer;">Eliminar</button>
          </div>
        </div>
      </div>

      <div *ngIf="vista === 'usuarios'">
        <h2>Gestión de Usuarios</h2>
        <div style="background: #f4f4f4; padding: 20px; border-radius: 8px; max-width: 400px; margin: 20px auto; border: 1px solid #ddd;">
          <h3>Agregar Nuevo Usuario</h3>
          <input [(ngModel)]="nuevoUsuario.nombre" placeholder="Nombre" style="display:block; width: 80%; margin: 5px auto; padding: 5px;">
          <input [(ngModel)]="nuevoUsuario.apellido_paterno" placeholder="Ap. Paterno" style="display:block; width: 80%; margin: 5px auto; padding: 5px;">
          <input [(ngModel)]="nuevoUsuario.apellido_materno" placeholder="Ap. Materno" style="display:block; width: 80%; margin: 5px auto; padding: 5px;">
          <input [(ngModel)]="nuevoUsuario.telefono" placeholder="Teléfono" style="display:block; width: 80%; margin: 5px auto; padding: 5px;">
          <input [(ngModel)]="nuevoUsuario.correo" placeholder="Correo" style="display:block; width: 80%; margin: 5px auto; padding: 5px;">
          <input type="number" [(ngModel)]="nuevoUsuario.edad" placeholder="Edad" style="display:block; width: 80%; margin: 5px auto; padding: 5px;">
          <button (click)="agregarUsuario()" [disabled]="!nuevoUsuario.nombre || !nuevoUsuario.correo" style="background: #28a745; color: white; padding: 10px 20px; border: none; cursor: pointer; margin-top: 10px;">Guardar Usuario</button>
          <br><br>
          <button (click)="mostrarUsuarios = !mostrarUsuarios" style="padding: 5px 10px;">
            {{ mostrarUsuarios ? 'Ocultar Usuarios' : 'Mostrar Usuarios' }}
          </button>
        </div>

        <div *ngIf="mostrarUsuarios" style="display: flex; flex-wrap: wrap; justify-content: center; gap: 20px; margin-top: 20px;">
          <ng-container *ngFor="let u of listaUsuarios">
            <div *ngIf="u.nombre" style="border: 1px solid #333; padding: 15px; width: 250px; border-radius: 8px; text-align: left; background: white;">
              <div style="margin-bottom: 8px;"><strong>Nombre:</strong> {{ u.nombre }} {{ u.apellido_paterno }} {{ u.apellido_materno }}</div>
              <div style="margin-bottom: 8px;"><strong>Correo:</strong> {{ u.correo }}</div>
              <div style="margin-bottom: 8px;"><strong>Teléfono:</strong> {{ u.telefono }}</div>
              <div style="margin-bottom: 12px;"><strong>Edad:</strong> {{ u.edad }} años</div>
              
              <button (click)="eliminarUsuario(u.id)" style="width: 100%; padding: 8px; cursor: pointer; background: #dc3545; color: white; border: none; border-radius: 4px;">
                Eliminar
              </button>
            </div>
          </ng-container>
        </div>
      </div>
    </div>
  `
})
export class AppComponent implements OnInit {
  private api = inject(Api);
  vista: 'productos' | 'usuarios' = 'productos';

  listaProductos: Products[] = [];
  nuevoNombre = '';
  nuevoPrecio = 0;
  mostrarProductos = true;

  listaUsuarios: Usuarios[] = [];
  nuevoUsuario: Usuarios = { nombre: '', apellido_paterno: '', apellido_materno: '', telefono: '', correo: '', edad: 0 as any };
  mostrarUsuarios = true;

  ngOnInit() { 
    this.cargarProductos();
    this.cargarUsuarios();
  }

  cargarProductos() { this.api.getProducts().subscribe(data => this.listaProductos = data); }
  
  agregarProducto() {
  if (!this.nuevoNombre || this.nuevoPrecio <= 0) return;

  // Creamos un objeto temporal para la petición
  const producto = { nombre: this.nuevoNombre, precio: this.nuevoPrecio };

  this.api.createProduct(producto).subscribe({
    next: () => {
      // 1. Limpiamos los campos INMEDIATAMENTE
      this.nuevoNombre = '';
      this.nuevoPrecio = 0;
      // 2. Recargamos la lista
      this.cargarProductos();
    },
    error: (err) => console.log(err)
  });
}
  
  eliminarProducto(id: number | undefined) {
    if (id) this.api.deleteProduct(id).subscribe(() => this.cargarProductos());
  }

  cargarUsuarios() { this.api.getUsuarios().subscribe(data => this.listaUsuarios = data); }
  
  agregarUsuario() {
  if (!this.nuevoUsuario.nombre) return;

  this.api.createUsuario(this.nuevoUsuario).subscribe({
    next: () => {
      // 1. Limpiamos el objeto TOTALMENTE
      this.nuevoUsuario = { 
        nombre: '', apellido_paterno: '', apellido_materno: '', 
        telefono: '', correo: '', edad: 0 as any 
      };
      // 2. Recargamos la lista
      this.cargarUsuarios();
    },
    error: (err) => console.log(err)
  });
}

  eliminarUsuario(id: number | undefined) {
    if (id) {
      this.api.deleteUsuario(id).subscribe({
        next: () => {
          this.cargarUsuarios(); 
        },
        error: (err) => {
          console.log("Error al borrar:", err);
        }
      });
    }
  }
}