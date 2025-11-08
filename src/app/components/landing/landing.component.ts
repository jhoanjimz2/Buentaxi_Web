// ============================================
// landing.component.ts
// ============================================
import { Component, OnInit, OnDestroy, HostListener }                                                  from '@angular/core';
import { CommonModule }                                                                                from '@angular/common';
import { LucideAngularModule, Shield, Users, Star, Menu, X, ChevronRight, MapPin, Phone, Mail, Clock } from 'lucide-angular';

@Component({
  selector: 'app-landing',
  standalone: true,
  imports: [CommonModule, LucideAngularModule],
  templateUrl: './landing.component.html',
  styleUrl: './landing.component.scss'
})
export class LandingComponent implements OnInit, OnDestroy {
  // Iconos
  readonly Shield = Shield;
  readonly Users = Users;
  readonly Star = Star;
  readonly Menu = Menu;
  readonly X = X;
  readonly ChevronRight = ChevronRight;
  readonly MapPin = MapPin;
  readonly Phone = Phone;
  readonly Mail = Mail;
  readonly Clock = Clock;

  scrollY = 0;
  menuOpen = false;
  activeFeature = 0;
  private featureInterval: any;

  features = [
    {
      icon: 'MapPin',
      title: 'Conoce tu conductor',
      description: 'Consulta en tiempo real quién maneja el taxi, la placa, empresa y calificación antes de abordar'
    },
    {
      icon: 'Shield',
      title: 'Viaja seguro nene',
      description: 'Comparte tu viaje con familiares en tiempo real y viaja con total tranquilidad'
    },
    {
      icon: 'Phone',
      title: 'Cotiza y solicita',
      description: 'Cotiza tu carrera y solicita el servicio fácilmente a través de WhatsApp'
    },
    {
      icon: 'Star',
      title: 'Califica el servicio',
      description: 'Ayuda a mejorar el servicio calificando tu experiencia y eligiendo los mejores conductores'
    }
  ];

  stats = [
    { value: '1000+', label: 'Taxis registrados' },
    { value: '24/7', label: 'Disponibilidad' },
    { value: '4.8★', label: 'Calificación promedio' }
  ];

  team = [
    {
      name: 'Tony Narvaez',
      role: 'Director General',
      image: 'https://ui-avatars.com/api/?name=Tony+Narvaez&background=FFF25C&color=015A98&size=200'
    },
    {
      name: 'Johan Giraldo',
      role: 'Developer',
      image: 'https://ui-avatars.com/api/?name=Johan+Giraldo&background=A0EDD9&color=015A98&size=200'
    },
    {
      name: 'Rafael Maldonado',
      role: 'Developer',
      image: 'https://ui-avatars.com/api/?name=Rafael+Maldonado&background=8DD7F7&color=000000&size=200'
    },
    {
      name: 'Jhoan Jimenez',
      role: 'Developer',
      image: 'https://ui-avatars.com/api/?name=Jhoan+Jimenez&background=FFF25C&color=000000&size=200'
    }
  ];

  navItems = ['Inicio', 'Características', 'Equipo', 'Contacto'];

  @HostListener('window:scroll')
  onScroll() {
    this.scrollY = window.scrollY;
  }

  ngOnInit() {
    this.featureInterval = setInterval(() => {
      this.activeFeature = (this.activeFeature + 1) % this.features.length;
    }, 3000);
  }

  ngOnDestroy() {
    if (this.featureInterval) {
      clearInterval(this.featureInterval);
    }
  }

  toggleMenu() {
    this.menuOpen = !this.menuOpen;
  }

  setActiveFeature(index: number) {
    this.activeFeature = index;
  }

  getParallaxStyle() {
    return {
      transform: `translateY(${this.scrollY * 0.3}px)`
    };
  }

  getIconComponent(iconName: string) {
    switch(iconName) {
      case 'MapPin': return this.MapPin;
      case 'Shield': return this.Shield;
      case 'Phone': return this.Phone;
      case 'Star': return this.Star;
      default: return this.Shield;
    }
  }

  downloadApp() {
    const userAgent = navigator.userAgent || navigator.vendor;

    // Detectar iOS (iPhone, iPad, iPod)
    if (/iPad|iPhone|iPod/.test(userAgent)) {
      // Redirigir a App Store (reemplaza con tu URL cuando esté disponible)
      window.location.href = 'https://apps.apple.com/app/buentaxi';
      return;
    }

    // Detectar Android
    if (/android/i.test(userAgent)) {
      // Redirigir a Google Play Store
      window.location.href = 'https://play.google.com/store/apps/details?id=gov.co.santamarta.buentaxiapp&hl=es_CO';
      return;
    }

    // Para desktop o dispositivos no reconocidos, redirigir a Play Store por defecto
    window.location.href = 'https://play.google.com/store/apps/details?id=gov.co.santamarta.buentaxiapp&hl=es_CO';
  }
}
