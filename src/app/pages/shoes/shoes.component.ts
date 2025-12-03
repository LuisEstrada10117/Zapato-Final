import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { Component, computed, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { MenuComponent } from '../../commons/menu/menu.component';

type Marca = {
  idMarca: number;
  nombre: string;
  paisOrigen?: string;
  anioFundacion?: number;
  descripcion?: string;
};

type Zapato = {
  idZapato: number;
  modelo: string;
  precio: number;
  talla: number;
  marca?: Marca | null;
};

@Component({
  selector: 'app-shoes',
  standalone: true,
  imports: [CommonModule, MenuComponent, ReactiveFormsModule],
  templateUrl: './shoes.component.html',
  styleUrl: './shoes.component.css'
})
export class ShoesComponent {
  private readonly http = inject(HttpClient);
  private readonly fb = inject(FormBuilder);
  private readonly baseUrl = 'http://localhost:8080/zapatos';
  private readonly brandsUrl = 'http://localhost:8080/marcas';

  readonly isLoading = signal(false);
  readonly isSubmitting = signal(false);
  readonly feedback = signal('');
  readonly shoes = signal<Zapato[]>([]);
  readonly brands = signal<Marca[]>([]);
  readonly editingId = signal<number | null>(null);

  readonly heading = computed(() =>
    this.editingId() ? 'Editar zapato' : 'Registrar zapato'
  );

  readonly shoeForm = this.fb.nonNullable.group({
    modelo: ['', [Validators.required]],
    precio: [100, [Validators.required, Validators.min(0)]],
    talla: [38, [Validators.required, Validators.min(20), Validators.max(50)]],
    marcaId: this.fb.control<number | null>(null)
  });

  constructor() {
    this.loadShoes();
    this.loadBrands();
  }

  loadShoes(): void {
    this.isLoading.set(true);
    this.feedback.set('');
    this.http.get<Zapato[]>(this.baseUrl).subscribe({
      next: (data) => {
        this.shoes.set(data ?? []);
      },
      error: () => this.feedback.set('No se pudo obtener el listado de zapatos. Inténtalo nuevamente.'),
      complete: () => this.isLoading.set(false)
    });
  }

  loadBrands(): void {
    this.http.get<Marca[]>(this.brandsUrl).subscribe({
      next: (data) => {
        this.brands.set(data ?? []);
      },
      error: () => console.warn('No se pudo cargar el listado de marcas para la asociación.')
    });
  }

  submitShoe(): void {
    if (this.shoeForm.invalid) {
      this.shoeForm.markAllAsTouched();
      return;
    }

    const marcaId = this.shoeForm.controls.marcaId.value;
    const payload = {
      modelo: this.shoeForm.controls.modelo.value,
      precio: Number(this.shoeForm.controls.precio.value),
      talla: Number(this.shoeForm.controls.talla.value),
      marca: marcaId ? { idMarca: marcaId } : null
    };

    this.isSubmitting.set(true);
    this.feedback.set('');

    const request = this.editingId()
      ? this.http.put<Zapato>(`${this.baseUrl}/${this.editingId()}`, payload)
      : this.http.post<Zapato>(this.baseUrl, payload);

    request.subscribe({
      next: () => {
        this.feedback.set(this.editingId() ? 'Zapato actualizado correctamente.' : 'Zapato agregado.');
        this.resetForm();
        this.loadShoes();
      },
      error: () => this.feedback.set('No se pudo guardar el zapato. Revisa los datos e inténtalo de nuevo.'),
      complete: () => this.isSubmitting.set(false)
    });
  }

  editShoe(shoe: Zapato): void {
    this.editingId.set(shoe.idZapato);
    this.shoeForm.patchValue({
      modelo: shoe.modelo,
      precio: shoe.precio,
      talla: shoe.talla,
      marcaId: shoe.marca?.idMarca ?? null
    });
  }

  deleteShoe(idZapato: number): void {
    if (!confirm('¿Eliminar este zapato?')) {
      return;
    }
    this.isSubmitting.set(true);
    this.feedback.set('');
    this.http.delete(`${this.baseUrl}/${idZapato}`).subscribe({
      next: () => {
        this.feedback.set('Zapato eliminado.');
        this.loadShoes();
      },
      error: () => this.feedback.set('No se pudo eliminar. Revisa la API.'),
      complete: () => this.isSubmitting.set(false)
    });
  }

  cancelEdit(): void {
    this.resetForm();
  }

  trackByShoe = (_: number, shoe: Zapato) => shoe.idZapato;

  private resetForm(): void {
    this.editingId.set(null);
    this.shoeForm.reset({
      modelo: '',
      precio: 100,
      talla: 38,
      marcaId: null
    });
  }
}

