import { Component, EventEmitter, Output } from '@angular/core';
import { NgIf } from '@angular/common';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [NgIf],
  template: `
    <nav class="fixed w-full z-50 backdrop-blur-lg 
                bg-white/70 dark:bg-gray-900/70
                border-b border-gray-200 dark:border-gray-800">

      <div class="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">

        <!-- Logo -->
        <h1 class="text-xl font-bold tracking-wide">
          <span class="text-blue-600">My</span>Portfolio
        </h1>

        <!-- Desktop Menu -->
        <div class="hidden md:flex space-x-8 font-medium">
          <a href="#about" class="hover:text-blue-600 transition">About</a>
          <a href="#skills" class="hover:text-blue-600 transition">Skills</a>
          <a href="#projects" class="hover:text-blue-600 transition">Projects</a>
          <a href="#contact" class="hover:text-blue-600 transition">Contact</a>
        </div>

        <!-- Right Side -->
        <div class="flex items-center gap-4">

          <!-- Dark Mode Button -->
          <button 
            (click)="toggleDark.emit()"
            class="px-3 py-2 rounded-lg bg-gray-200 dark:bg-gray-800 hover:scale-110 transition">
            🌙
          </button>

          <!-- Mobile Menu Button -->
          <button 
            (click)="isOpen = !isOpen"
            class="md:hidden text-2xl">
            ☰
          </button>

        </div>
      </div>

      <!-- Mobile Menu -->
      <div *ngIf="isOpen" 
           class="md:hidden px-6 pb-4 space-y-4 font-medium 
                  bg-white dark:bg-gray-900 border-t 
                  border-gray-200 dark:border-gray-800">

        <a href="#about" (click)="isOpen=false" class="block hover:text-blue-600">About</a>
        <a href="#skills" (click)="isOpen=false" class="block hover:text-blue-600">Skills</a>
        <a href="#projects" (click)="isOpen=false" class="block hover:text-blue-600">Projects</a>
        <a href="#contact" (click)="isOpen=false" class="block hover:text-blue-600">Contact</a>
      </div>

    </nav>
  `
})
export class Navbar {
  @Output() toggleDark = new EventEmitter<void>();
  isOpen = false;
}
