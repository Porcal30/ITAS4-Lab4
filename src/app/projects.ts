import { Component } from '@angular/core';

@Component({
  selector: 'app-projects',
  standalone: true,
  template: `
    <section id="projects" class="text-center py-6">

      <h3 class="text-4xl font-bold mb-12">Projects</h3>

      <div class="grid md:grid-cols-2 gap-8">

        <div class="p-8 rounded-2xl shadow-lg 
                    bg-white dark:bg-gray-900
                    border border-gray-200 dark:border-gray-800
                    hover:-translate-y-2 transition">

          <h4 class="text-2xl font-bold mb-3 text-blue-600">
            Secure LAN Chat
          </h4>

          <p class="text-gray-600 dark:text-gray-400">
            Real-time WebSocket chat application with RSA encryption and SSL security.
          </p>

        </div>

        <div class="p-8 rounded-2xl shadow-lg 
                    bg-white dark:bg-gray-900
                    border border-gray-200 dark:border-gray-800
                    hover:-translate-y-2 transition">

          <h4 class="text-2xl font-bold mb-3 text-blue-600">
            Attendance Monitoring System
          </h4>

          <p class="text-gray-600 dark:text-gray-400">
            Database-driven student attendance system with reporting features.
          </p>

        </div>

      </div>

    </section>
  `
})
export class Projects {}
