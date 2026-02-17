import { Component } from '@angular/core';
import { SkillCard } from './skill-card';

@Component({
  selector: 'app-skills',
  standalone: true,
  imports: [SkillCard],
  template: `
    <section id="skills" class="text-center py-20">

      <h3 class="text-4xl font-bold mb-12">Skills</h3>

      <div class="grid md:grid-cols-3 gap-8">
        <app-skill-card
          title="Angular"
          description="Building scalable and maintainable SPA applications.">
        </app-skill-card>

        <app-skill-card
          title="Tailwind CSS"
          description="Modern utility-first styling for fast UI development.">
        </app-skill-card>

        <app-skill-card
          title="Node.js"
          description="Developing REST APIs and backend services.">
        </app-skill-card>
      </div>

    </section>
  `
})
export class Skills {}
