import { Component, Input, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonicModule } from '@ionic/angular';
import {
  IonCard,
  IonCardContent,
  IonCardTitle,
  IonCardSubtitle,
  IonBadge,
  IonLabel,
  IonProgressBar,
  IonIcon
} from '@ionic/angular/standalone';

@Component({
  selector: 'app-card-category',
  templateUrl: './card-category.component.html',
  styleUrls: ['./card-category.component.scss'],
  standalone: true,
  imports: [
    CommonModule,
    IonicModule,
  ]
})
export class CardCategoryComponent implements OnInit {

  @Input() title: string = 'Nombre de la categoría';
  @Input() subtitle: string = 'Descripción breve';
  @Input() level: number = 1;
  @Input() progress: number = 50; // 0 a 100
  @Input() color:
    | 'primary'
    | 'realm-design'
    | 'realm-dev'
    | 'realm-marketing'
    | 'realm-circle'
    | 'realm-innovation'
    | 'realm-heal'
    | 'realm-study'
    | 'realm-funny' = 'primary';
  @Input() icon: string = 'star';

  constructor() { }

  ngOnInit() { }

  // Color del badge según colorClass
  getBadgeColor(): string {
    switch (this.color) {
      case 'primary': return 'success';
      case 'realm-design': return 'primary';
      case 'realm-dev': return 'secondary';
      case 'realm-marketing': return 'warning';
      case 'realm-circle': return 'tertiary';
      case 'realm-innovation': return 'success';
      case 'realm-heal': return 'medium';
      case 'realm-study': return 'tertiary';
      case 'realm-funny': return 'warning';
      default: return 'success';
    }
  }

  // Color de la barra de progreso
  getProgressColor(): string {
    switch (this.color) {
      case 'primary': return 'success';
      case 'realm-design': return 'primary';
      case 'realm-dev': return 'secondary';
      case 'realm-marketing': return 'warning';
      case 'realm-circle': return 'tertiary';
      case 'realm-innovation': return 'success';
      case 'realm-heal': return 'medium';
      case 'realm-study': return 'tertiary';
      case 'realm-funny': return 'warning';
      default: return 'success';
    }
  }

  // Método para convertir iconos Material Icons a Ionic Icons
  getIconName(): string {
    // Mapeo de iconos personalizados a iconos Ionic
    const iconMap: { [key: string]: string } = {
      'star': 'star',
      'school': 'school',
      'happy': 'happy',
      'rocket': 'rocket',
      'code': 'code',
      'heart': 'heart',
      'terminal': 'terminal',
      'brush': 'brush',
      'palette': 'palette',
      'design_services': 'color-palette',
      'web': 'globe',
      'smartphone': 'phone-portrait',
      'devices': 'devices',
      'storage': 'server',
      'cloud': 'cloud',
      'sync': 'sync',
      'shield': 'shield-checkmark',
      'security': 'shield-checkmark',
      'bug_report': 'bug',
      'psychology': 'psychology',
      'smart_toy': 'cube',
      'analytics': 'analytics',
      'bar_chart': 'bar-chart',
      'groups': 'people',
      'record_voice_over': 'mic',
      'add': 'add',
      'settings': 'settings',
      'person': 'person',
      'trophy': 'trophy',
      'flame': 'flame'
    };

    return iconMap[this.icon] || 'star';
  }

  // Método para obtener la clase CSS de color
  get colorClass(): string {
    switch (this.color) {
      case 'primary':
        return 'realm-green';
      case 'realm-design':
        return 'realm-blue';
      case 'realm-dev':
        return 'realm-purple';
      case 'realm-marketing':
        return 'realm-orange';
      case 'realm-circle':
        return 'realm-circle';
      case 'realm-innovation':
        return 'realm-innovation';
      case 'realm-heal':
        return 'realm-heal';
      case 'realm-study':
        return 'realm-study';
      case 'realm-funny':
        return 'realm-funny';
      default:
        return 'realm-green';
    }
  }


  // Método para obtener el color hexadecimal (útil para estilos personalizados)
  getColorHex(): string {
    switch (this.color) {
      case 'primary': return '#58ee2b';
      case 'realm-design': return '#3b82f6';
      case 'realm-dev': return '#a855f7';
      case 'realm-marketing': return '#f97316';
      default: return '#58ee2b';
    }
  }

  // Método para obtener información adicional sobre el progreso
  getProgressStatus(): string {
    if (this.progress >= 90) return 'experto';
    if (this.progress >= 70) return 'avanzado';
    if (this.progress >= 50) return 'intermedio';
    if (this.progress >= 30) return 'principiante';
    return 'novato';
  }

  // Método para obtener el siguiente nivel
  getNextLevel(): number {
    return this.level + 1;
  }

  // Método para calcular el progreso restante
  getProgressRemaining(): number {
    return 100 - this.progress;
  }

  // Método para determinar si la card está completada
  isCompleted(): boolean {
    return this.progress >= 100;
  }
}