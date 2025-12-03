import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { MenuComponent } from '../../commons/menu/menu.component';

type Highlight = {
  title: string;
  description: string;
};

type Step = {
  title: string;
  detail: string;
};

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, RouterLink, MenuComponent],
  templateUrl: './home.component.html',
  styleUrl: './home.component.css'
})
export class HomeComponent {
  readonly highlights: Highlight[] = [
    {
      title: 'Inventario completo',
      description: 'Administra tu catálogo de zapatos con información detallada de modelos, tallas y precios actualizados.'
    },
    {
      title: 'Gestión de marcas',
      description: 'Organiza y mantén un registro de todas las marcas disponibles, vinculándolas con sus productos correspondientes.'
    },
    {
      title: 'Integración en tiempo real',
      description: 'Todos los cambios realizados se sincronizan automáticamente con la base de datos del servidor.'
    }
  ];

  readonly steps: Step[] = [
    {
      title: 'Explora el catálogo',
      detail: 'Revisa, añade o modifica zapatos desde la sección Zapatos con toda su información relevante.'
    },
    {
      title: 'Administra las marcas',
      detail: 'Crea y edita marcas de zapatos para mantener tu inventario organizado y estructurado.'
    },
    {
      title: 'Comunícate con nosotros',
      detail: 'Utiliza la sección de Contacto para enviar tus sugerencias, reportar problemas o solicitar nuevas funcionalidades.'
    }
  ];
}

