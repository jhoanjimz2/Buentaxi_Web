// ============================================
// policies.component.ts
// ============================================
import { Component }                      from '@angular/core';
import { CommonModule }                   from '@angular/common';
import { RouterLink }                     from '@angular/router';
import { LucideAngularModule, ArrowLeft } from 'lucide-angular';

@Component({
  selector: 'app-policies',
  standalone: true,
  imports: [CommonModule, RouterLink, LucideAngularModule],
  templateUrl: './policies.component.html',
  styleUrl: './policies.component.scss'
})
export class PoliciesComponent {
  readonly ArrowLeft = ArrowLeft;

  lastUpdate: string = '24 de octubre de 2025';
  currentYear: number = new Date().getFullYear();
  emailLink: string = 'mailto:buentaxicol@gmail.com';
}
