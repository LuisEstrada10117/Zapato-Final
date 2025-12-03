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
  zapatos?: any[];
};

@Component({
  selector: 'app-brands',
  standalone: true,
  imports: [CommonModule, MenuComponent, ReactiveFormsModule],
  templateUrl: './brands.component.html',
  styleUrl: './brands.component.css'
})
export class BrandsComponent {
  private readonly http = inject(HttpClient);
  private readonly fb = inject(FormBuilder);
  private readonly baseUrl = 'http://localhost:8080/marcas';

  readonly isLoading = signal(false);
  readonly isSubmitting = signal(false);
  readonly feedback = signal('');
  readonly brands = signal<Marca[]>([]);
  readonly editingId = signal<number | null>(null);

  readonly heading = computed(() =>
    this.editingId() ? 'Editar marca' : 'Agregar marca'
  );

  readonly brandForm = this.fb.nonNullable.group({
    nombre: ['', Validators.required],
    paisOrigen: [''],
    anioFundacion: [null as number | null],
    descripcion: ['']
  });

  constructor() {
    this.loadBrands();
  }

  loadBrands(): void {
    this.isLoading.set(true);
    this.feedback.set('');
    this.http.get<Marca[]>(this.baseUrl).subscribe({
      next: (data) => {
        this.brands.set(data ?? []);
      },
      error: () => this.feedback.set('No se pudo obtener la lista de marcas.'),
      complete: () => this.isLoading.set(false)
    });
  }

  submitBrand(): void {
    if (this.brandForm.invalid) {
      this.brandForm.markAllAsTouched();
      return;
    }

    const payload = {
      nombre: this.brandForm.controls.nombre.value,
      paisOrigen: this.brandForm.controls.paisOrigen.value || null,
      anioFundacion: this.brandForm.controls.anioFundacion.value || null,
      descripcion: this.brandForm.controls.descripcion.value || null
    };

    this.isSubmitting.set(true);
    this.feedback.set('');

    const request = this.editingId()
      ? this.http.put<Marca>(`${this.baseUrl}/${this.editingId()}`, payload)
      : this.http.post<Marca>(this.baseUrl, payload);

    request.subscribe({
      next: () => {
        this.feedback.set(this.editingId() ? 'Marca actualizada correctamente.' : 'Marca agregada.');
        this.resetForm();
        this.loadBrands();
      },
      error: () => this.feedback.set('No se pudo guardar la marca.'),
      complete: () => this.isSubmitting.set(false)
    });
  }

  editBrand(brand: Marca): void {
    this.editingId.set(brand.idMarca);
    this.brandForm.patchValue({
      nombre: brand.nombre,
      paisOrigen: brand.paisOrigen || '',
      anioFundacion: brand.anioFundacion || null,
      descripcion: brand.descripcion || ''
    });
  }

  deleteBrand(idMarca: number): void {
    if (!confirm('¿Eliminar esta marca?')) {
      return;
    }
    this.isSubmitting.set(true);
    this.feedback.set('');
    this.http.delete(`${this.baseUrl}/${idMarca}`).subscribe({
      next: () => {
        this.feedback.set('Marca eliminada.');
        this.loadBrands();
      },
      error: () => this.feedback.set('No se pudo eliminar la marca.'),
      complete: () => this.isSubmitting.set(false)
    });
  }

  cancelEdit(): void {
    this.resetForm();
  }

  trackByBrand = (_: number, brand: Marca) => brand.idMarca;

  private resetForm(): void {
    this.editingId.set(null);
    this.brandForm.reset({
      nombre: '',
      paisOrigen: '',
      anioFundacion: null,
      descripcion: ''
    });
  }
}

