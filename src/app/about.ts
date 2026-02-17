import { Component } from '@angular/core';

@Component({
  selector: 'app-about',
  standalone: true,
  template: `
    <section id="about" class="max-w-4xl mx-auto text-center py-6">

      <h3 class="text-4xl font-bold mb-6">About Me</h3>

      <p class="text-lg text-gray-600 dark:text-gray-400 leading-relaxed">
        I am a passionate IT student specializing in frontend development.
        I focus on building clean, responsive, and accessible applications
        with modern technologies like Angular, Tailwind CSS, and Node.js.
      </p>

    </section>
  `
})
export class About {}
